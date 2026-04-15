# PRD: Fixture Mundial de Fútbol 2026

## Problem Statement

Quiero tener una app personal donde pueda hacer mis predicciones del Mundial de Fútbol 2026 antes y durante el torneo. Hoy no existe una herramienta simple, sin registro, sin fricciones, donde yo ingrese los marcadores que creo que van a pasar, vea cómo quedan las tablas de posiciones de cada grupo, y arme mi propio bracket de eliminatorias — y que todo eso quede guardado entre sesiones.

## Solution

Una single-page app construida con Next.js y Tailwind CSS, sin backend ni autenticación, que persiste todas las predicciones del usuario en localStorage. El fixture real del Mundial 2026 (48 equipos, 12 grupos de 4 equipos) está hardcodeado en el proyecto como JSON estático. La app tiene tres tabs principales: Fase de Grupos, Eliminatorias, y Final. El usuario puede ingresar marcadores para cada partido de grupos, ver las tablas de posiciones calculadas automáticamente, y armar su bracket de eliminatorias eligiendo manualmente quién avanza en cada cruce.

## User Stories

1. Como usuario, quiero ver todos los grupos del Mundial 2026 con sus equipos reales, para tener el fixture completo disponible.
2. Como usuario, quiero ver la bandera de cada país junto a su nombre, para identificar rápidamente los equipos.
3. Como usuario, quiero ingresar el marcador que predigo para cada partido de la fase de grupos, para registrar mis predicciones.
4. Como usuario, quiero que mis predicciones se guarden automáticamente al ingresarlas, para no perderlas al cerrar el navegador.
5. Como usuario, quiero que mis predicciones sigan disponibles la próxima vez que abra la app, para continuar donde lo dejé.
6. Como usuario, quiero ver la tabla de posiciones de cada grupo calculada en base a mis predicciones, para saber qué equipos clasificarían según mi pronóstico.
7. Como usuario, quiero que la tabla de posiciones muestre puntos, partidos jugados, ganados, empatados, perdidos, goles a favor, goles en contra y diferencia de goles, para tener la información completa.
8. Como usuario, quiero que la tabla de posiciones se actualice en tiempo real al modificar un marcador, para ver el impacto inmediato de mis cambios.
9. Como usuario, quiero navegar entre la fase de grupos y el bracket de eliminatorias mediante tabs, para tener una experiencia fluida sin recargar la página.
10. Como usuario, quiero ver el bracket completo de eliminatorias del Mundial 2026 (Round of 32, Round of 16, Cuartos, Semis, Final), para visualizar el camino al título.
11. Como usuario, quiero seleccionar manualmente qué equipo avanza en cada cruce de la eliminatoria, para construir mi propio bracket de campeón.
12. Como usuario, quiero que mis picks de eliminatorias también se guarden automáticamente en localStorage, para no perder mi bracket.
13. Como usuario, quiero poder cambiar un pick de eliminatorias en cualquier momento, para corregir o actualizar mis predicciones.
14. Como usuario, quiero ver qué equipos están en cada cruce del bracket de eliminatorias con su bandera y nombre, para identificarlos fácilmente.
15. Como usuario, quiero ver el campeón que predigo destacado visualmente al final del bracket, para disfrutar del resultado de mis predicciones.
16. Como usuario, quiero poder reiniciar todas mis predicciones de fase de grupos, para empezar de cero si cambio de opinión.
17. Como usuario, quiero poder reiniciar mi bracket de eliminatorias, para rearmarlo sin afectar las predicciones de grupos.
18. Como usuario, quiero que la app sea responsive y funcione bien en mi celular, para poder usarla desde cualquier dispositivo.
19. Como usuario, quiero que la app sea deployable en Vercel y accesible desde cualquier dispositivo con mi URL, para no depender de tener mi computadora prendida.
20. Como usuario, quiero una interfaz visualmente agradable con los colores del Mundial, para que sea una experiencia entretenida.

## Implementation Decisions

### Stack

- **Framework:** Next.js con App Router
- **Estilos:** Tailwind CSS
- **Persistencia:** localStorage (sin backend, sin base de datos, sin autenticación)
- **Deploy:** Vercel

### Módulos

**`fixtures-data` (datos estáticos)**

- JSON con los 48 equipos reales del Mundial 2026, incluyendo nombre, código ISO y código de bandera (flag-icons)
- JSON con los 12 grupos (A–L), cada uno con 4 equipos y los 6 partidos correspondientes con IDs únicos
- JSON con la estructura del bracket de eliminatorias (Round of 32 → Round of 16 → Cuartos → Semis → Final)
- Estos datos son inmutables y no cambian en runtime

**`predictions-store` (capa de acceso a localStorage)**

- Encapsula toda la lógica de lectura y escritura en localStorage
- Expone funciones para: obtener predicción de un partido, guardar predicción (home score, away score), obtener pick de eliminatoria, guardar pick de eliminatoria, resetear predicciones de grupos, resetear bracket
- Maneja serialización/deserialización de JSON
- Interfaz estable que el resto de la app consume sin saber cómo se persiste

**`group-calculator` (calculadora de tabla de posiciones)**

- Función pura que recibe los partidos de un grupo y sus predicciones de marcador
- Devuelve la tabla ordenada con: puntos, PJ, PG, PE, PP, GF, GC, DG
- Criterios de desempate: puntos → diferencia de goles → goles a favor
- Sin efectos secundarios, sin acceso a storage

**`bracket-store` (estado del bracket de eliminatorias)**

- Gestiona qué equipo el usuario eligió para avanzar en cada cruce
- Separado del store de grupos para mantener responsabilidades claras
- Expone el estado del bracket completo para que el componente de UI lo renderice

### Arquitectura UI

- **Una sola página** con tres tabs: "Fase de Grupos" | "Eliminatorias" | "Final/Campeón"
- `TabNavigation` — componente de tabs con estado local para tab activo
- `GroupStageTab` — renderiza los 12 grupos; cada grupo contiene su tabla y sus partidos
- `GroupCard` — muestra un grupo: los 6 partidos con inputs de score + la tabla de posiciones
- `GroupTable` — tabla de posiciones calculada, se actualiza reactivamente
- `MatchInput` — input de marcador para un partido (dos campos numéricos: local vs visitante)
- `TeamBadge` — nombre del equipo + bandera (flag-icons)
- `KnockoutTab` — visualización del bracket completo en formato árbol horizontal
- `BracketMatch` — un cruce del bracket con dos equipos seleccionables; el usuario hace click en el equipo ganador
- `ChampionDisplay` — pantalla final mostrando el campeón predicho

### Decisiones de arquitectura

- Todo el estado de predicciones se persiste en localStorage como JSON
- Los componentes leen de localStorage al montarse y escriben en cada cambio de input
- No hay estado global (sin Redux, sin Context complejo); cada componente lee/escribe directamente via `predictions-store`
- El bracket de eliminatorias es completamente manual: el usuario elige quién avanza en cada cruce sin relación con las predicciones de grupos
- El formato del Mundial 2026 (12 grupos de 4 equipos, clasifican los 2 primeros de cada grupo más los 8 mejores terceros = 32 al Round of 32) está modelado en los datos estáticos

## Testing Decisions

Sin tests para este proyecto. La simplicidad del stack y el alcance acotado de un solo usuario no justifican la inversión.

## Out of Scope

- Autenticación y múltiples usuarios
- Base de datos o backend de ningún tipo
- Integración con APIs externas de resultados reales
- Actualización automática del bracket según predicciones de grupos (el bracket es 100% manual)
- Notificaciones o recordatorios de partidos
- Compartir predicciones con otros usuarios
- Sistema de puntuación o ranking
- Soporte para editar el fixture (agregar/quitar equipos o partidos)
- Internacionalización (la app será en español)
- Modo oscuro

## Further Notes

- El Mundial 2026 se juega del 11 de junio al 19 de julio de 2026, con sedes en Estados Unidos, México y Canadá.
- El formato es nuevo: 12 grupos de 4 equipos cada uno. Clasifican los 2 primeros de cada grupo (24 equipos) más los 8 mejores terceros (total 32 clasificados al Round of 32).
- Los datos del fixture pueden hardcodearse como JSON estático ya que los grupos están confirmados.
- Las banderas se renderizan con la librería `flag-icons` (códigos ISO 3166-1 alpha-2, ej: `ar`, `gb-eng`) para garantizar compatibilidad cross-platform, incluyendo Windows donde los emojis de bandera no se muestran.
- localStorage tiene un límite de ~5MB por dominio, más que suficiente para este volumen de datos.
