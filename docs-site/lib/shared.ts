import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'Fast & Vectorious';
export const docsRoute = '/docs';
export const lang: 'es' | 'en' = 'es';

export const ui = {
  es: { readDocs: 'Leer la documentación', source: 'Código en GitHub', contents: 'Contenido', search: 'Buscar en la documentación', start: 'Empieza por', pages: (n: number) => `${n} páginas` },
  en: { readDocs: 'Read the docs', source: 'Source on GitHub', contents: 'Contents', search: 'Search the docs', start: 'Start with', pages: (n: number) => `${n} pages` },
}[lang];
export const docsImageRoute = '/og/docs';

// author's LinkedIn profile; empty hides the icon
export const linkedinUrl = 'https://www.linkedin.com/in/andreszc';

export const gitConfig = {
  user: 'andrezc98',
  repo: 'fast-and-vectorious',
  branch: 'main',
};

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
