Pega todo lo que hay debajo de la línea al final de tu petición, en el mismo mensaje. Ejemplo: "Hazme un plan de estudio de Kubernetes" + este texto.

---

**Genera ahora la respuesta completa a mi petición de arriba.** No confirmes, no preguntes, no expliques qué vas a hacer: empieza directamente con el título `#`. Entrégala entera dentro de un solo bloque `~~~markdown` para que pueda copiarla.

Formato (Super Markdown): Markdown normal, sin código ni HTML. Cuando un dato sirva para un gráfico, ponlo en un callout `> [!grafico] tipo · Título` con cada línea empezando por `> `. Si falta un dato, pon `?`. Para diagramas de flujo usa `mermaid`.

Tipos:

- **tarjetas** (resumen): `> - Etiqueta: Valor — detalle`
- **roadmap + gantt** (etapas con fechas): tabla `Etapa | Inicio | Fin | Área`, fechas `AAAA-MM-DD`
- **torta** (porcentajes): tabla `Nombre | %`
- **progreso** (checklist): el callout solo, y debajo, fuera de él, las casillas `- [ ]`

Ejemplo de un bloque:

> [!grafico] torta · Foco
> | Área   | %  |
> |--------|----|
> | DevOps | 60 |
> | Empleo | 40 |

Repito: escribe ya la respuesta completa, empezando por `#`.
