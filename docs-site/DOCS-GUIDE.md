# Guía del sitio de documentación

Contrato para quien actualice `docs-site/` (persona o agente de CI). Léelo entero antes de editar.

## Para quién es

- Asistentes a la charla *Fast & Vectorious* (AWS Student Community Day Chile 2026) que quieren revisar los números con calma.
- Desarrolladores que quieren reproducir el laboratorio en su propia cuenta de AWS, completo o en su versión de capa gratuita (`free-tier/`).

## Idioma y tono

- Todo en español neutro (Chile). Términos técnicos de AWS en su forma original (`SearchVectors`, recall@10, p50).
- Mismo tono que el `README.md`: directo, concreto, sin adornos. Frases cortas.
- Sin palabras de marketing: nada de "potente", "increíble", "revolucionario", "sin esfuerzo", "de última generación", "robusto".
- Números en formato chileno en el texto (`8.851`, `USD 0,31`). En tablas copiadas de un archivo del repo se puede conservar el formato de la fuente.

## Mapa de páginas

Todo vive en `docs-site/content/docs/`. El orden lo dan los `meta.json` (`{"title": "...", "pages": [...]}`) de cada carpeta.

| Página | Contenido | Fuente principal |
|---|---|---|
| `index.mdx` | Qué es, la pregunta, tabla corta de resultados, enlaces | `README.md`, `article/tables.md` |
| `charla.mdx` | Evento, slides, artículo | `README.md`, `slides/`, `article/article.md` |
| `arquitectura.mdx` | Los 4 almacenes, red (endpoints), runner | `infra/*.tf`, `article/article.md` |
| `resultados/latencia-recall.mdx` | Búsqueda sin filtro, barrido de `ef_search` | `article/tables.md` |
| `resultados/filtros.mdx` | Filtros por ancho, dos tags, arreglos (segunda corrida) | `article/tables.md`, `article/article.md`, `results/2026-11-24/` |
| `resultados/costo.mdx` | Costo por mil consultas, en reposo, piso mensual | `results/2026-10-09/costs.json`, `results/prices.md`, `results/2026-10-08/capacity.md` |
| `resultados/arranque-en-frio.mdx` | Primera consulta tras ~16 min sin tráfico | `results/2026-10-09/cold-start.json`, `article/article.md` |
| `reproducir/requisitos.mdx` | Cuenta, herramientas, versiones | `README.md`, `runner/pyproject.toml`, `runner/uv.lock`, `infra/versions.tf` |
| `reproducir/infraestructura.mdx` | Bootstrap, workflow `infra.yml`, Terraform | `infra/`, `.github/workflows/infra.yml` |
| `reproducir/cargar-y-medir.mdx` | CLI `fv`: embed, truth, load, bench | `runner/fv/cli.py`, `article/article.md` |
| `reproducir/free-tier.mdx` | Proyecto de ejemplo en DynamoDB | `free-tier/README.md`, `free-tier/deploy.sh` |
| `reproducir/limpieza.mdx` | Borrar tablas y destruir el stack | `article/article.md`, `free-tier/destroy.sh` |
| `referencia/datos-y-atribucion.mdx` | Corpus, licencias (CC BY-SA, Ley Chile) | `README.md`, `docs/api-notes.md` §7 |
| `referencia/notas-api.mdx` | Resumen de `docs/api-notes.md` | `docs/api-notes.md` |

Agrega una página nueva solo si el cambio abre un área que no cabe en ninguna de estas. Si la agregas, súmala al `meta.json` de su carpeta.

## Reglas de contenido

1. **Cada número sale del repo.** Junto a cada tabla o cifra va un enlace al archivo que la respalda: `https://github.com/andrezc98/fast-and-vectorious/blob/main/<ruta>`. Si no encuentras la fuente en el repo, no escribas el número.
2. Las afirmaciones sobre los servicios de AWS (fechas de lanzamiento, límites, latencias anunciadas) salen de `docs/claims.md` o `docs/api-notes.md`, con su enlace.
3. Las imágenes se enlazan con URL raw: `https://raw.githubusercontent.com/andrezc98/fast-and-vectorious/main/<ruta>`. No copies imágenes a `docs-site/`.
4. Nunca publiques secretos, IDs de cuenta de AWS, ARNs que contengan un ID de cuenta, direcciones IP, correos ni datos personales. Usa marcadores como `<aurora_secret_arn output>`. El nombre del autor de la charla y su perfil público del evento sí pueden aparecer.
5. No inventes resultados ni interpretes más allá de lo que dice el artículo. Si el artículo dice "no lo investigué", la documentación dice lo mismo.
6. Comandos: copia los del repo tal cual (`uv run fv ...`, `./deploy.sh`). No inventes flags.

## MDX

- Frontmatter obligatorio: `title`, `description` e `icon`. `icon` es el nombre PascalCase de un ícono de Lucide (lucide.dev/icons), por ejemplo `Timer`, `Server`, `Database`. Las carpetas lo llevan en su `meta.json` (`"icon": "FlaskConical"`). Elige uno que nombre el tema de la página, no uno decorativo, y no repitas íconos entre páginas hermanas. Este sitio tiene íconos propios en `components/fv-icons.tsx` (Benchmark, Talk, Architecture, Results, LatencyRecall, Filters, Cost, ColdStart, Reproduce, Requirements, Infrastructure, LoadAndMeasure, FreeTier, Cleanup, Reference, DataAttribution, ApiNotes): úsalos para esas páginas y no los edites. Para una página nueva usa un nombre de Lucide.
- `<` y `{` literales en el texto van entre comillas invertidas o se escriben con palabras ("menos de 0,1 %").
- Componentes disponibles sin import: `<Callout type="warn">`, `<Cards>`/`<Card title href>`, `<Steps>`/`<Step>`, `<Tabs items={[...]}>`/`<Tab value>`, `<Accordions>`/`<Accordion title>`.
- La línea de fuente bajo una tabla o cifra va en una sola línea: `<SourceNote>Fuente: [...](...)</SourceNote>`.
- Una conclusión de una frase que ya esté respaldada por la tabla de arriba puede ir en `<Finding>...</Finding>` (una por sección como máximo).
- Tablas: columnas numéricas alineadas a la derecha con `---:`. Una celda, una cifra: no mezcles dos métricas (`0.299 / 9.7 ms`); usa una tabla por métrica con la unidad en el encabezado o en una línea en negrita encima.
- El texto `alt` de cada imagen se muestra como leyenda: escríbelo como la frase que el gráfico demuestra.
- Antes de terminar: `cd docs-site && pnpm build` debe pasar.

## Cómo actualizar en cada push

- Lee el diff (fuera de `docs-site/`) y el log del rango.
- **Actualiza solo lo que el cambio deja incorrecto o incompleto.** No reescribas páginas por estilo ni reordenes secciones que siguen siendo ciertas.
- Ejemplos: una corrida nueva en `results/` con números distintos cambia las tablas de `resultados/`; un cambio en `infra/*.tf` puede cambiar `arquitectura.mdx` o `reproducir/infraestructura.mdx`; una versión nueva en `runner/uv.lock` o `infra/.terraform.lock.hcl` cambia `reproducir/requisitos.mdx`.
- Si nada visible para el lector cambió (refactor, tests, CI), no cambies nada.
- Solo edita archivos dentro de `docs-site/content/`.
