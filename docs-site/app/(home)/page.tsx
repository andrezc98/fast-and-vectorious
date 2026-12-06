import Link from 'next/link';
import { source } from '@/lib/source';
import { appName, docsRoute, gitConfig, ui } from '@/lib/shared';

type Row = { title: string; href: string; description?: string };

// Top-level sections of the docs, read from the page tree so every repo gets its own list.
function sections(): Row[] {
  const rows: Row[] = [];
  for (const node of source.getPageTree().children) {
    if (node.type === 'page') {
      const page = source.getNodePage(node);
      if (node.url !== docsRoute) rows.push({ title: String(node.name), href: node.url, description: page?.data.description });
    } else if (node.type === 'folder') {
      const first = node.index ?? node.children.find((c) => c.type === 'page');
      if (first && first.type === 'page') {
        const page = source.getNodePage(first);
        rows.push({ title: String(node.name), href: first.url, description: page?.data.description });
      }
    }
  }
  return rows;
}

export default function HomePage() {
  const index = source.getPage([]);
  const rows = sections();
  return (
    <main className="fv-home">
      <section className="fv-hero">
        <h1 className="fv-hero-title">{appName}</h1>
        {index?.data.description && <p className="fv-hero-lede">{index.data.description}</p>}
        <div className="fv-hero-actions">
          <Link href={docsRoute} className="fv-btn fv-btn-primary">{ui.readDocs}</Link>
          <a href={`https://github.com/${gitConfig.user}/${gitConfig.repo}`} className="fv-btn">{ui.source}</a>
        </div>
      </section>
      <section className="fv-toc" aria-labelledby="fv-toc-h">
        <h2 id="fv-toc-h" className="fv-toc-h">{ui.contents}</h2>
        <ul>
          {rows.map((r) => (
            <li key={r.href}>
              <Link href={r.href} className="fv-row">
                <span className="fv-row-title">{r.title}</span>
                {r.description && <span className="fv-row-desc">{r.description}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
