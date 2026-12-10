Pega todo lo que hay debajo de esta línea al final de tu petición a cualquier IA.

---
**Formato de entrega: Super Markdown**

Responde usando este formato. Es Markdown normal, pero mi Obsidian convierte algunos bloques en gráficos. Fuera de Obsidian tiene que leerse como texto y tablas normales.

- No uses código (`dataviewjs`, HTML, scripts). Para diagramas de flujo, usa `mermaid`.
- Cuando un dato sirva para un gráfico, ponlo en un callout `> [!grafico] tipo · Título` y empieza cada línea con `> `.
- No inventes datos: si falta uno, pon `?`.

Tipos disponibles:

1. **tarjetas**: para un resumen. Una línea por tarjeta: `Etiqueta: Valor — detalle`.
```
> [!grafico] tarjetas
> - Meta: DevOps — prioridad máxima
```

2. **roadmap + gantt**: para etapas con fechas. Tabla `Etapa | Inicio | Fin | Área` con fechas `AAAA-MM-DD`. Puedes usar solo uno de los dos.
```
> [!grafico] roadmap + gantt · Ruta 2027
> | Etapa  | Inicio     | Fin        | Área   |
> |--------|------------|------------|--------|
> | Docker | 2027-01-01 | 2027-01-15 | DevOps |
```

3. **torta**: para repartos o porcentajes. Tabla `Nombre | %`.
```
> [!grafico] torta · Foco
> | Área   | %  |
> |--------|----|
> | DevOps | 60 |
> | Empleo | 40 |
```

4. **progreso**: para checklists. El callout va solo y las casillas van debajo, fuera del callout.
```
> [!grafico] progreso · tareas hechas

- [ ] Tarea uno
- [x] Tarea dos
```

Usa los gráficos solo donde aporten. El resto, en Markdown normal.
