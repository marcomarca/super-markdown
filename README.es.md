# Super Markdown (español)

Convierte Markdown normal en gráficos. Escribe tus datos como una tabla o lista dentro de un callout `[!grafico]` y Obsidian dibuja tarjetas, una hoja de ruta, un diagrama de Gantt, un gráfico de torta o una barra de progreso.

Las notas **no llevan código**. Fuera de Obsidian (GitHub, un editor de texto, una IA) se leen como tablas y listas normales.

![Ejemplo](./docs/screenshot.jpg)

## Ejemplo

```markdown
> [!grafico] torta · Foco
> | Área   | %  |
> |--------|----|
> | DevOps | 60 |
> | Empleo | 40 |
```

## Cómo se usa

La primera línea del callout es `> [!grafico] TIPO · Título opcional`, y todas las líneas del bloque empiezan con `> `. Dos tipos pueden compartir la misma tabla: `roadmap + gantt`.

| Tipo | Qué escribes | Qué se dibuja |
|---|---|---|
| `tarjetas` | Lista `- Etiqueta: Valor — detalle` | Tarjetas de colores |
| `roadmap` (o `ruta`) | Tabla `Etapa \| Inicio \| Fin \| Área \| Descripción` | Barras sobre una línea de tiempo |
| `gantt` | La misma tabla que `roadmap` | Diagrama de Gantt (Mermaid) |
| `torta` | Tabla `Nombre \| %` + un párrafo opcional como nota | Gráfico de dona con su leyenda |
| `progreso` | Callout solo, con las casillas `- [ ]` debajo y fuera de él | Barra con el % completado, en vivo |

- Fechas: `AAAA-MM-DD` o `DD/MM/AAAA`. La fecha de fin está incluida.
- Torta: si la columna se llama `%`, los valores salen con `%`. Si se llama `Horas`, `Valor`, etc., salen como números.
- Progreso: cuenta las casillas que hay entre el callout y el siguiente título.
- Con `[!grafico]`, los textos del gráfico (meses, "completado") salen en español. Con `[!chart]` salen en inglés y los tipos se escriben en inglés: `cards`, `pie`, `progress`.

## Que una IA escriba en este formato

Pega el contenido de [`docs/PROMPT.md`](./docs/PROMPT.md) al final de tu petición.

## Instalación

- **Desde Obsidian** (cuando esté publicado): Settings → Community plugins → Browse → busca "Super Markdown" → Install → Enable.
- **Con el instalador**, desde una copia de este repositorio:
  - Windows: `powershell -ExecutionPolicy Bypass -File .\install.ps1 -Vault "C:\ruta\al\vault"`
  - macOS / Linux: `bash install.sh "/ruta/al/vault"`
  Después: recarga Obsidian (`Ctrl+P` → *Reload app without saving*) y, si está en modo restringido, activa los plugins de la comunidad.
- **A mano**: copia `main.js`, `manifest.json` y `styles.css` en `<vault>/.obsidian/plugins/super-markdown/`, añade `"super-markdown"` al array de `<vault>/.obsidian/community-plugins.json` y recarga Obsidian.

## Datos técnicos (también para una IA que lo despliegue)

| Campo | Valor |
|---|---|
| ID | `super-markdown` |
| Carpeta | `<vault>/.obsidian/plugins/super-markdown/` |
| Archivos | `manifest.json`, `main.js`, `styles.css` (no hace falta compilar nada) |
| Obsidian mínimo | 1.7.0 |
| Dependencias | Ninguna. Usa Mermaid, que ya viene con Obsidian. |
| Red / telemetría | Ninguna. No modifica archivos. |

Rutas de los vaults registrados: `%APPDATA%\obsidian\obsidian.json` (Windows), `~/Library/Application Support/obsidian/obsidian.json` (macOS) y `~/.config/obsidian/obsidian.json` (Linux), en la clave `vaults.*.path`.

Funcionamiento: un `MarkdownPostProcessor` busca `.callout[data-callout="grafico"|"chart"]`, lee la tabla o lista ya renderizada y pone el gráfico debajo, ocultando el callout. Si hay un error, muestra un aviso en rojo y la tabla sigue visible. Los colores son variables CSS (`--sm-color-0` … `--sm-color-7`) que se pueden cambiar con un snippet.

## Desinstalar

Desactívalo en Settings → Community plugins, o borra la carpeta del plugin. Las notas siguen leyéndose como tablas normales.

## Licencia

[MIT](./LICENSE)
