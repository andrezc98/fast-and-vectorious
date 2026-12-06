import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'Fast & Vectorious';
export const docsRoute = '/docs';
export const lang: 'es' | 'en' = 'es';

export const ui = {
  es: { readDocs: 'Leer la documentación', source: 'Código en GitHub', contents: 'Contenido' },
  en: { readDocs: 'Read the docs', source: 'Source on GitHub', contents: 'Contents' },
}[lang];
export const docsImageRoute = '/og/docs';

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
