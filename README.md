# Super Markdown

Turn plain Markdown into charts. Write your data as a normal table or list inside a `[!chart]` callout, and Obsidian draws cards, a roadmap, a Gantt chart, a pie chart or a progress bar.

Your notes contain **no code**. Outside Obsidian (GitHub, a text editor, an AI assistant) they still read as ordinary tables and lists.

![Super Markdown example](./docs/screenshot.jpg)

🇪🇸 [Leer en español](./README.es.md)

## Example

```markdown
> [!chart] pie · Weekly focus
> | Area   | %  |
> |--------|----|
> | Code   | 60 |
> | Design | 40 |
```

With Super Markdown enabled, that block is shown as a donut chart with its legend. Without it, it is a normal table.

## Usage

Every chart is a callout. The first line is:

```
> [!chart] TYPE · Optional title
```

Every line of the block starts with `> `. Two types can share one table: `roadmap + gantt`.

| Type | What you write | What you get |
|---|---|---|
| `cards` | A list: `- Label: Value — detail` | Colored summary cards |
| `roadmap` | A table: `Stage \| Start \| End \| Area \| Description` | Bars on a timeline |
| `gantt` | The same table as `roadmap` | A Gantt chart (Mermaid) |
| `pie` | A table: `Name \| %` (or `Name \| Value`) plus an optional paragraph | Donut chart with legend and note |
| `progress` | The callout alone, with `- [ ]` tasks below it (outside the callout) | Live "% complete" bar |

### cards

```markdown
> [!chart] cards
> - Goal: Launch the website — high priority
> - Deadline: 6 weeks — January to February
```

### roadmap + gantt

Dates use `YYYY-MM-DD` (or `DD/MM/YYYY`). The end date is included. Each area gets its own color, and in the Gantt chart its own section.

```markdown
> [!chart] roadmap + gantt · Launch plan
> | Stage   | Start      | End        | Area   | Description   |
> |---------|------------|------------|--------|---------------|
> | Design  | 2027-01-04 | 2027-01-15 | Design | Mockups       |
> | Build   | 2027-01-11 | 2027-02-05 | Code   | Pages + logic |
```

### pie

If the value column is named `%`, values are shown with `%`. Any paragraph after the table is shown as a note.

```markdown
> [!chart] pie · Hours by area
> | Area   | Hours |
> |--------|-------|
> | Code   | 60    |
> | Design | 25    |
>
> Most of the time goes into development.
```

### progress

Counts the tasks between the callout and the next heading, and updates as you tick them.

```markdown
> [!chart] progress · tasks done

- [x] Pick a domain
- [ ] Publish
```

### Spanish keywords

Spanish works as well, and labels are then shown in Spanish: `> [!grafico] tarjetas`, `ruta`, `gantt`, `torta`, `progreso`. Spanish column names are also recognised (`Etapa | Inicio | Fin | Área`).

## Column names

Columns are matched by the start of the header (case and accents are ignored). If no header matches, the column position is used.

| Chart | Column | Accepted headers | Default position |
|---|---|---|---|
| roadmap / gantt | name | stage, task, name, phase, step, etapa, tarea, nombre, fase | 1 |
| | start | start, from, begin, inicio, desde | 2 |
| | end | end, until, fin, hasta | 3 |
| | area | area, section, category, group, type, sección, categoría, tipo | 4 |
| | description | description, detail, note, descripción, detalle, nota | 5 |
| pie | label | name, category, label, item, area, nombre, categoría, concepto | 1 |
| | value | %, value, percent, amount, hours, count, valor, horas, cantidad | 2 |

## Customising colors

The palette is defined with CSS variables. To change it, redefine them in a CSS snippet:

```css
body {
  --sm-color-0: #22a06b;
  --sm-color-1: #0ea5e9;
  /* … up to --sm-color-7 */
}
```

## Ask an AI to write in this format

Paste [`docs/PROMPT.md`](./docs/PROMPT.md) at the end of your request, and the AI will answer using these blocks.

## Installation

- **From Obsidian:** Settings → Community plugins → Browse → search for "Super Markdown" → Install → Enable.
- **Manually:** download `main.js`, `manifest.json` and `styles.css` from the [latest release](https://github.com/marcomarca/super-markdown/releases/latest) into `<vault>/.obsidian/plugins/super-markdown/`, reload Obsidian and enable the plugin.
- **Script:** from a clone of this repository, run `powershell -ExecutionPolicy Bypass -File .\install.ps1 -Vault "C:\path\to\vault"` (Windows) or `bash install.sh "/path/to/vault"` (macOS / Linux).

## Privacy

Super Markdown works entirely offline. It makes no network requests, collects no telemetry and never modifies your files. It only reads the note being displayed in order to draw the charts.

## If something doesn't render

| What you see | Fix |
|---|---|
| The table instead of the chart | Make sure the plugin is enabled, then reload Obsidian |
| A red "unknown chart type" warning | Use `cards`, `roadmap`, `gantt`, `pie` or `progress` |
| A roadmap error | Write dates as `YYYY-MM-DD` |
| Progress shows 0 of N | Put the tasks right below the callout, outside it and before the next heading |

When something goes wrong, the original table stays visible, so no data is ever hidden.

## License

[MIT](./LICENSE)
