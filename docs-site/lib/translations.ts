import { lang } from './shared';

// Spanish labels for Fumadocs' built-in UI; English is the library default.
const es: Record<string, string> = {
  'Search(search trigger)': 'Buscar',
  'Search(search dialog)': 'Buscar',
  'Open Search(search trigger)(aria-label)': 'Abrir búsqueda',
  'Close Search(search dialog)(aria-label)': 'Cerrar búsqueda',
  'No results found(search dialog)': 'Sin resultados',
  'Search failed(search dialog)': 'La búsqueda falló',
  'On this page(table of contents)': 'En esta página',
  'No Headings(table of contents)': 'Sin secciones',
  'Table of Contents(inline table of contents)': 'Contenido',
  'Next Page(pagination)': 'Siguiente',
  'Previous Page(pagination)': 'Anterior',
  'Copy Markdown(page actions)': 'Copiar Markdown',
  'Copied Markdown(page actions)': 'Markdown copiado',
  'Open(page actions)': 'Abrir',
  'Open in GitHub(page actions)': 'Abrir en GitHub',
  'View as Markdown(page actions)': 'Ver como Markdown',
  'Edit on GitHub(edit page)': 'Editar en GitHub',
  'Last updated on(page footer)': 'Actualizado el',
  'Copy Text(code block)(aria-label)': 'Copiar',
  'Copied Text(code block)(aria-label)': 'Copiado',
  'Page Not Found(404 not found page)': 'Página no encontrada',
  'Back to Home(404 not found page)': 'Volver al inicio',
  'Skip to Content(skip link)': 'Ir al contenido',
  'Light(theme switcher)(aria-label)': 'Claro',
  'Dark(theme switcher)(aria-label)': 'Oscuro',
  'System(theme switcher)(aria-label)': 'Sistema',
  'Toggle Theme(theme switcher)(aria-label)': 'Cambiar tema',
  'Theme(site menu)': 'Tema',
  'Open Sidebar(aria-label)': 'Abrir menú',
  'Close Sidebar(aria-label)': 'Cerrar menú',
  'Collapse Sidebar(sidebar)(aria-label)': 'Contraer menú',
  'Toggle Menu(home layout header)(aria-label)': 'Menú',
};

export const translations = lang === 'es' ? es : undefined;
