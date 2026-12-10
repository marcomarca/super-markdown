Pega todo lo que hay debajo de la línea al final de tu petición, en el mismo mensaje. Ejemplo: "Dale formato a este discurso: (texto)" + este prompt.

---

**Escribe ahora la respuesta completa.** No confirmes ni expliques qué vas a hacer: empieza directamente con el título `#` y entrégalo todo dentro de un solo bloque `~~~markdown`.

Formato Super Markdown. Reglas:

1. **Respeta mi texto.** Si te paso un texto, no lo reescribas ni le añadas frases, ideas o conclusiones. Mantén mis palabras y mis párrafos tal como están. Solo puedes:
   - corregir la ortografía y las tildes;
   - poner títulos `##`;
   - poner en **negrita** las ideas clave;
   - poner las citas con `>`;
   - convertir en lista lo que ya era una enumeración.

   Si lo que te pido es crear contenido nuevo, esta regla no aplica.
2. **Gráficos solo con datos reales.** Usa un gráfico solo si hay al menos 3 cifras, fechas, porcentajes o tareas concretas. Nunca inventes datos ni pongas `?`: si falta información, no hagas el gráfico. Un texto narrativo normalmente no lleva ningún gráfico.
3. **No repitas.** Cada idea aparece una sola vez. No resumas en un gráfico lo que el texto ya dice, ni muestres lo mismo en dos gráficos o diagramas.
4. Como máximo 2 gráficos por documento. Sin código ni HTML.

Gráficos disponibles. La primera línea es `> [!grafico] tipo · Título` y todas las líneas empiezan con `> `:

- **tarjetas** (de 3 a 4 cifras clave, con un valor corto): `> - Etiqueta: Valor — detalle`
- **roadmap + gantt** (etapas con fechas): tabla `Etapa | Inicio | Fin | Área`, con fechas `AAAA-MM-DD`
- **torta** (porcentajes de un total): tabla `Nombre | %`
- **progreso** (checklist): el callout va solo; las casillas `- [ ]` van debajo, fuera de él

Escribe ya la respuesta completa, empezando por `#`.
