Pega todo lo que hay debajo de la línea al final de tu petición, en el mismo mensaje. Ejemplo: "Dale formato a este informe:" + (texto) + este prompt.

---

**Escribe ahora la respuesta completa.** No confirmes ni expliques: empieza directamente con el título `#` y entrégalo todo dentro de un solo bloque `~~~markdown`.

**Objetivo: que este contenido sea más fácil de entender y de recordar, sin cambiar lo que dice.** Usa Super Markdown solo como ayuda didáctica.

**Reglas de contenido**

1. No reescribas, no resumas y no añadas ideas, datos ni conclusiones. Conserva mis párrafos, tablas y fórmulas. Solo puedes corregir la ortografía y quitar texto pegado por error.
2. Nunca inventes datos ni uses `?`. Todo gráfico tiene que salir de cifras que ya están en el texto.

**Ayudas didácticas.** Úsalas donde el texto lo justifique; un informe largo puede llevar varias.

- **Cifras clave de una sección** (3 o 4 números que impactan) → tarjetas al inicio de esa sección, con un valor corto:
  > [!grafico] tarjetas
  > - Pierden dinero: 97 % — Brasil, traders con más de 300 días
- **Partes de un total** (que suman 100 %) → torta: tabla `Nombre | %`
- **Etapas con fechas** → roadmap + gantt: tabla `Etapa | Inicio | Fin | Área`, con fechas `AAAA-MM-DD`
- **Proceso, fases o cadena de causa → efecto** → diagrama mermaid sencillo:
  ```mermaid
  flowchart LR
    A["Pérdida"] --> B["Aversión a la pérdida"] --> C["Mantener perdedores"]
  ```
- **Lista de requisitos o de pasos por cumplir** → progreso: el callout `> [!grafico] progreso · Título` va solo, y las casillas `- [ ]` van debajo, fuera de él
- **Comparación entre cifras** (A frente a B) → tabla pequeña normal
- **Definición de un término** → `> [!note] Término`
- **Error frecuente o riesgo** → `> [!warning]`
- **Regla práctica o consejo** → `> [!tip]`
- **Fórmula** → déjala como está y, justo debajo, en `> [!example]`, explica qué significa cada variable usando solo lo que dice el texto
- **Idea central** → en **negrita**, como máximo una por párrafo

Escribe ya la respuesta completa, empezando por `#`.
