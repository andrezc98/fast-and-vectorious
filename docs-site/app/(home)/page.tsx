import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { source } from '@/lib/source';
import { appName, docsRoute, gitConfig, ui } from '@/lib/shared';
import { HeroSearch } from '@/components/hero-search';
import { GitHubMark } from '@/components/github-mark';

type Row = { title: string; href: string; description?: string; icon?: ReactNode; pages: number };

// Top-level sections of the docs, read from the page tree so every repo gets its own list.
function sections(): Row[] {
  const rows: Row[] = [];
  for (const node of source.getPageTree().children) {
    if (node.type === 'page') {
      const page = source.getNodePage(node);
      if (node.url !== docsRoute) rows.push({ title: String(node.name), href: node.url, description: page?.data.description, icon: node.icon, pages: 1 });
    } else if (node.type === 'folder') {
      const pages = node.children.filter((c) => c.type === 'page');
      const first = node.index ?? pages[0];
      if (!first) continue;
      // a folder is described by its meta.json description, its index page, or the pages it holds
      const description = node.description
        ? String(node.description)
        : node.index
          ? source.getNodePage(node.index)?.data.description
          : pages.map((c) => String(c.name)).join(', ');
      rows.push({ title: String(node.name), href: first.url, description, icon: node.icon, pages: pages.length + (node.index ? 1 : 0) });
    }
  }
  return rows;
}

export default function HomePage() {
  const index = source.getPage([]);
  const rows = sections();
  const total = source.getPages().length;
  return (
    <main className="fv-home">
      <section className="fv-hero">
        <div className="fv-hero-main">
          <h1 className="fv-hero-title">{appName}</h1>
          {index?.data.description && <p className="fv-hero-lede">{index.data.description}</p>}
          <div className="fv-hero-actions">
            <Link href={docsRoute} className="fv-btn fv-btn-primary">
              <BookOpen aria-hidden="true" />
              {ui.readDocs}
            </Link>
            <a href={`https://github.com/${gitConfig.user}/${gitConfig.repo}`} className="fv-btn">
              <GitHubMark />
              {ui.source}
            </a>
          </div>
        </div>
        <aside className="fv-hero-panel" aria-label={ui.search}>
          <HeroSearch label={ui.search} />
          <p className="fv-panel-h">{ui.start}</p>
          <ul className="fv-quick">
            {rows.slice(0, 3).map((r) => (
              <li key={r.href}>
                <Link href={r.href}>
                  <span className="fv-icon">{r.icon}</span>
                  {r.title}
                  <ArrowRight className="fv-quick-go" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="fv-panel-foot">{ui.pages(total)}</p>
        </aside>
      </section>
      <section className="fv-toc" aria-labelledby="fv-toc-h">
        <h2 id="fv-toc-h" className="fv-toc-h">{ui.contents}</h2>
        <ul>
          {rows.map((r) => (
            <li key={r.href}>
              <Link href={r.href} className="fv-row">
                <span className="fv-icon fv-icon-lg">{r.icon}</span>
                <span className="fv-row-title">{r.title}</span>
                {r.description && <span className="fv-row-desc">{r.description}</span>}
                <span className="fv-row-count">{r.pages > 1 ? ui.pages(r.pages) : ''}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
