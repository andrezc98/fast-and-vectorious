// Refuse agent doc edits that could run code at build time or in readers' browsers.
// Strips frontmatter with Fumadocs' own function, parses the body with remark-mdx + gfm like the
// build (no regexes over Markdown), and fails on any NEW
// ESM, {expression}, expression prop, or risky element/attribute compared with HEAD.
// Usage (from docs-site/, after `git add docs-site/content`): node scripts/check-agent-mdx.mjs
//        node scripts/check-agent-mdx.mjs --self-test
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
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

function main() {
  const prefix = execFileSync('git', ['rev-parse', '--show-prefix'], { encoding: 'utf8' }).trim();
  const problems = [];
  for (const f of changedFiles()) {
    if (!ALLOWED_FILE.test(f)) {
      problems.push(`${f}: only .md, .mdx and meta.json may change`);
      continue;
    }
    if (/meta\.json$/i.test(f)) {
      // entries like "[Text](url)" become sidebar links
      const local = f.startsWith(prefix) ? f.slice(prefix.length) : f;
      for (const m of readFileSync(local, 'utf8').matchAll(/\]\(([^)]*)\)/g)) if (scriptUrl(m[1])) problems.push(`${local}: script URL in sidebar link: ${m[1]}`);
      continue;
    }
    const repoPath = f.startsWith(prefix) ? f : prefix + f;
    let old = '';
    try {
      old = execFileSync('git', ['show', `HEAD:${repoPath}`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
    } catch {}
    const before = old ? findings(old) : [];
    const local = f.startsWith(prefix) ? f.slice(prefix.length) : f;
    let now;
    try {
      now = findings(readFileSync(local, 'utf8'));
    } catch (e) {
      problems.push(`${local}: does not parse as MDX (${e.message.split('\n')[0]})`);
      continue;
    }
    const left = [...before];
    for (const x of now) {
      const i = left.indexOf(x);
      if (i >= 0) left.splice(i, 1); // unchanged construct the human already shipped
      else problems.push(`${local}: ${x.slice(0, 160)}`);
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
  console.log('self-test ok');
} else if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
