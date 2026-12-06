// Refuse agent doc edits that could run code at build time or in readers' browsers.
// Strips frontmatter with Fumadocs' own function, parses the body with remark-mdx + gfm like the
// build (no regexes over Markdown), and fails on any NEW
// ESM, {expression}, expression prop, or risky element/attribute compared with HEAD.
// Usage (from docs-site/, after `git add docs-site/content`): node scripts/check-agent-mdx.mjs
//        node scripts/check-agent-mdx.mjs --self-test
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkMdx from 'remark-mdx';
import remarkGfm from 'remark-gfm';
import { frontmatter } from 'fumadocs-core/content/md/frontmatter';

const BAD_TAGS = new Set(['script', 'iframe', 'object', 'embed', 'form', 'style', 'link', 'meta', 'base']);
const parser = unified().use(remarkParse).use(remarkGfm).use(remarkMdx);
const ALLOWED_FILE = /(\.mdx?|(^|\/)meta\.json)$/i;
// browsers ignore control and whitespace characters inside a URL scheme
const scriptUrl = (u) => /^(javascript|data|vbscript):/i.test(String(u ?? '').replace(/[\u0000-\u0020\u007f-\u009f]/g, ''));

// Returns the risky constructs in a document as strings, so old and new can be compared.
export function findings(input) {
  const out = [];
  const text = frontmatter(input).content; // exactly what the build compiles
  const src = (n) => text.slice(n.position.start.offset, n.position.end.offset);
  const walk = (n) => {
    switch (n.type) {
      case 'mdxjsEsm':
        out.push(`esm: ${src(n)}`);
        break;
      case 'mdxFlowExpression':
      case 'mdxTextExpression':
        out.push(`expression: ${src(n)}`);
        break;
      case 'mdxJsxFlowElement':
      case 'mdxJsxTextElement': {
        if (n.name && BAD_TAGS.has(n.name.toLowerCase())) out.push(`tag: <${n.name}>`);
        for (const a of n.attributes ?? []) {
          if (a.type === 'mdxJsxExpressionAttribute') out.push(`spread prop on <${n.name}>: ${a.value}`);
          else if (a.value && typeof a.value === 'object') out.push(`expression prop ${a.name} on <${n.name}>: ${a.value.value}`);
          else if (/^on/i.test(a.name) || /^dangerouslySetInnerHTML$/i.test(a.name)) out.push(`prop ${a.name} on <${n.name}>`);
          else if (typeof a.value === 'string' && scriptUrl(a.value)) out.push(`script URL in ${a.name} on <${n.name}>`);
        }
        break;
      }
      case 'link':
      case 'image':
      case 'definition':
        if (scriptUrl(n.url)) out.push(`script URL: ${n.url}`);
        break;
    }
    for (const c of n.children ?? []) walk(c);
  };
  walk(parser.parse(text));
  return out;
}

function changedFiles() {
  const z = execFileSync('git', ['diff', '--cached', '--name-only', '--no-renames', '--diff-filter=d', '-z', '--', 'content'], { encoding: 'utf8' });
  return z.split('\0').filter(Boolean);
}

// Sidebar entries like "[Text](url)" become links: allow only site-relative paths and http(s).
export function metaFindings(json) {
  const out = [];
  const walk = (v) => {
    if (typeof v === 'string') {
      // any "...](url)" string, including Fumadocs' "external:[x](url)" and "[icon][x](url)" forms
      if (!v.includes('](')) return;
      if (v.split('](').length > 2) return void out.push(`sidebar entry with several links: ${v.slice(0, 80)}`);
      const m = /\]\((.*)\)\s*$/s.exec(v);
      const url = m ? m[1].replace(/[\u0000-\u0020\u007f-\u009f]/g, '') : '';
      if (!m || /[[\]()]/.test(url) || !/^(\/(?![\/\\])|#|https?:\/\/)/i.test(url)) out.push(`sidebar link not site-relative or http(s): ${v.slice(0, 80)}`);
    } else if (v && typeof v === 'object') for (const x of Object.values(v)) walk(x);
  };
  walk(JSON.parse(json));
  return out;
}

const git = (args) => execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });

function main() {
  const prefix = git(['rev-parse', '--show-prefix']).trim();
  if (git(['diff', '--name-only', '--', 'content']).trim() || git(['ls-files', '--others', '--exclude-standard', '--', 'content']).trim()) {
    console.error('Refusing: unstaged or untracked files in content/ (the check reads what gets committed)');
    process.exit(1);
  }
  const links = git(['ls-files', '-s', '--', 'content']).split('\n').filter((l) => l.startsWith('120000 '));
  if (links.length) {
    console.error(`Refusing: symlinks in content/:\n${links.join('\n')}`);
    process.exit(1);
  }
  const problems = [];
  for (const f of changedFiles()) {
    const repoPath = f.startsWith(prefix) ? f : prefix + f;
    if (!ALLOWED_FILE.test(f)) {
      problems.push(`${f}: only .md, .mdx and meta.json may change`);
      continue;
    }
    try {
      const staged = git(['show', `:${repoPath}`]); // exactly what will be committed
      if (/meta\.json$/i.test(f)) {
        for (const x of metaFindings(staged)) problems.push(`${f}: ${x}`);
        continue;
      }
      let old = '';
      try {
        old = git(['show', `HEAD:${repoPath}`]);
      } catch {}
      const left = old ? findings(old) : [];
      for (const x of findings(staged)) {
        const i = left.indexOf(x);
        if (i >= 0) left.splice(i, 1); // unchanged construct a human already shipped
        else problems.push(`${f}: ${x.slice(0, 160)}`);
      }
    } catch (e) {
      problems.push(`${f}: does not parse (${String(e.message).split('\n')[0]})`);
    }
  }
  if (problems.length) {
    console.error(`Refusing agent edits:\n${problems.join('\n')}`);
    process.exit(1);
  }
}

if (process.argv[2] === '--self-test') {
  const bad = [
    "import x from 'y'",
    '{globalThis.process.env.X}',
    'Hola ``{process.env.X}` mundo',
    '```x`y\n{process.env.X}\n```',
    '<div dangerouslySetInnerHTML={{__html: ""}} />',
    '<script>alert(1)</script>',
    '<a onerror="x">y</a>',
    '<a href="javascript:alert(1)">y</a>',
    '[y](javascript:alert(1))',
    '<Tabs {...p} />',
    '---\ntitle: x\ndescription: |\n  ```\n---\n{process.env.X}',
    '<a href="java\tscript:alert(1)">y</a>',
  ];
  for (const b of bad) {
    let hit;
    try { hit = findings(b).length > 0; } catch { hit = true; } // unparseable also fails the real check
    if (!hit) throw new Error(`missed: ${b}`);
  }
  const ok = 'Texto con `onclick` y `{x}` en código.\n\n```js\nconst a = {b: 1}\n```\n\n<Callout type="warn">Ojo</Callout>';
  if (findings(ok).length) throw new Error(`false positive: ${findings(ok)}`);
  const metaBad = ['{"pages":["[x](\\u006aavascript:alert(1))"]}', '{"pages":["[x](data:text/html,1)"]}', '{"a":{"b":["[x](java\\tscript:1)"]}}', '{"pages":["external:[x](javascript:alert(1))"]}', '{"pages":["[i][x](javascript:1)"]}', '{"pages":["[x](//evil.com)"]}', '{"pages":["[x](/\\\\evil.com)"]}', '{"pages":["[a](/ok)](javascript:1)"]}', '{"pages":["[x](\\t//evil.com)"]}', '{"pages":["[x](/a(b))"]}'];
  for (const j of metaBad) if (!metaFindings(j).length) throw new Error(`missed meta: ${j}`);
  if (metaFindings('{"title":"x","pages":["index","[GitHub](https://github.com/x)","[Doc](/docs/a)"]}').length) throw new Error('meta false positive');
  console.log('self-test ok');
} else if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
