# Plan: Fixture Mundial de Fútbol 2026

> Source PRD: `plans/fixture-mundial-2026.md`

## Architectural decisions

- **Ruta única:** `/` — single-page app con tabs, sin routing adicional
- **Tabs:** "Fase de Grupos" | "Eliminatorias" | "Final/Campeón"
- **Persistencia:** localStorage con dos claves
  - `wc2026-group-predictions` — objeto con marcadores por match ID `{ [matchId]: { home: number, away: number } }`
  - `wc2026-bracket-picks` — objeto con el equipo elegido por cruce `{ [matchId]: teamId }`
- **Datos estáticos:** JSON hardcodeado en el proyecto (nunca cambian en runtime)
  - 48 equipos con nombre, código ISO y código de bandera (flag-icons)
  - 12 grupos (A–L), cada uno con 4 equipos y 6 partidos con IDs únicos
  - Estructura del bracket de eliminatorias (Round of 32 → Round of 16 → Cuartos → Semis → Final)
- **Stack:** Next.js (App Router) + Tailwind CSS
- **Deploy:** Vercel
- **Sin backend, sin auth, sin tests**

---

## Phase 1: Scaffolding + datos del fixture

**User stories:** 1, 2, 9, 19

### What to build

Inicializar el proyecto Next.js con Tailwind CSS. Crear el JSON estático con todos los datos del Mundial 2026: 48 equipos (nombre + bandera vía flag-icons), 12 grupos con sus equipos y partidos (IDs únicos), y la estructura del bracket de eliminatorias.

La página principal muestra los tres tabs ("Fase de Grupos", "Eliminatorias", "Final") con navegación funcional entre ellos. El tab de Fase de Grupos lista los 12 grupos con los nombres y banderas de sus equipos. Sin inputs todavía — solo visualización de datos.

El proyecto debe deployar en Vercel sin configuración adicional.

### Acceptance criteria

- [ ] Proyecto Next.js con Tailwind corriendo en localhost
- [ ] JSON con los 48 equipos reales del Mundial 2026 con banderas (flag-icons)
- [ ] JSON con los 12 grupos y sus 6 partidos cada uno
- [ ] JSON con la estructura del bracket de eliminatorias
- [ ] Página principal con tabs funcionales (Fase de Grupos / Eliminatorias / Final)
- [ ] Tab de Fase de Grupos muestra los 12 grupos con los nombres y banderas de los equipos
- [ ] Deploy exitoso en Vercel

---

## Phase 2: Fase de grupos — inputs de predicciones

**User stories:** 3, 4, 5

### What to build

Agregar los inputs de marcador para cada partido de cada grupo. Cada partido muestra los dos equipos con su bandera y dos campos numéricos (local y visitante) para ingresar el score predicho.

Al cambiar cualquier valor, se guarda automáticamente en localStorage sin ninguna acción explícita del usuario. Al recargar la página, los scores ingresados están presentes. La capa `predictions-store` encapsula toda la lógica de lectura/escritura en localStorage.

### Acceptance criteria

- [ ] Cada grupo muestra sus 6 partidos con inputs de score
- [ ] Los inputs aceptan solo valores numéricos (0 en adelante)
- [ ] Al ingresar un score se guarda automáticamente en localStorage
- [ ] Al recargar la página los scores persisten correctamente
- [ ] Si localStorage está vacío, los inputs aparecen vacíos (sin score por defecto)

---

## Phase 3: Tablas de posiciones

**User stories:** 6, 7, 8

### What to build

Agregar la tabla de posiciones debajo de los partidos de cada grupo. La tabla se calcula con una función pura (`group-calculator`) a partir de los scores ingresados y muestra: posición, equipo (con bandera), puntos, PJ, PG, PE, PP, GF, GC, DG.

La tabla se recalcula y re-renderiza en tiempo real cada vez que el usuario modifica un score. El orden sigue los criterios FIFA: puntos → diferencia de goles → goles a favor. Si no hay scores ingresados, la tabla muestra los equipos en orden sin stats.

### Acceptance criteria

- [ ] Cada grupo muestra una tabla de posiciones con todas las columnas (PTS, PJ, PG, PE, PP, GF, GC, DG)
- [ ] La tabla se actualiza en tiempo real al modificar cualquier score del grupo
- [ ] El orden sigue: puntos → diferencia de goles → goles a favor
- [ ] Equipos sin predicciones muestran ceros en todas las columnas
- [ ] Los dos primeros de la tabla están visualmente destacados (clasificados)

---

## Phase 4: Bracket de eliminatorias

**User stories:** 10, 11, 12, 13, 14

### What to build

Implementar el tab de Eliminatorias con la visualización completa del bracket: Round of 32 (16 cruces), Round of 16 (8 cruces), Cuartos de Final (4 cruces), Semifinales (2 cruces) y Final (1 cruce).

Cada cruce muestra dos equipos con bandera y nombre. El usuario hace click en un equipo para elegirlo como ganador; ese equipo aparece en el siguiente cruce del bracket. Los picks se guardan automáticamente en localStorage. Si el usuario cambia un pick intermedio, los picks dependientes de ese cruce se borran (el bracket se invalida hacia adelante).

Los 32 participantes del Round of 32 se ingresan manualmente al bracket (no se autogeneran desde los grupos).

### Acceptance criteria

- [ ] El tab Eliminatorias muestra el bracket completo con 5 rondas
- [ ] Cada cruce muestra los dos equipos con bandera y nombre
- [ ] Hacer click en un equipo lo marca como ganador y lo propaga al siguiente cruce
- [ ] Los picks se persisten automáticamente en localStorage
- [ ] Al recargar, el bracket refleja los picks guardados
- [ ] Cambiar un pick intermedio limpia los picks dependientes hacia adelante
- [ ] Los 32 equipos del Round of 32 son configurables desde los datos estáticos

---

## Phase 5: Campeón, reset y polish

**User stories:** 15, 16, 17, 18, 20

### What to build

Completar la experiencia visual y funcional. El tab "Final/Campeón" muestra el equipo elegido como campeón del mundo con una presentación destacada (nombre, bandera grande, estilo celebratorio).

Agregar botones de reset: uno para borrar todas las predicciones de fase de grupos y otro para borrar el bracket de eliminatorias, cada uno con confirmación. Asegurar que toda la app sea responsive y funcione bien en mobile. Aplicar el estilo visual final: colores del Mundial (rojos, azules, dorados), tipografía, espaciado y detalles de diseño que den carácter a la app.

### Acceptance criteria

- [ ] El tab Final/Campeón muestra el campeón predicho con diseño destacado
- [ ] Si no hay campeón elegido aún, el tab muestra un estado vacío con mensaje
- [ ] Botón "Reiniciar grupos" borra todas las predicciones de fase de grupos (con confirmación)
- [ ] Botón "Reiniciar bracket" borra todos los picks de eliminatorias (con confirmación)
- [ ] La app es completamente usable en viewport mobile (375px+)
- [ ] El diseño tiene coherencia visual con la estética del Mundial 2026
