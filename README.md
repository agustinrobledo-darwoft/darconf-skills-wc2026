# DARCONF World Cup 2026 - Fixture de Predicciones

Una aplicación web para predecir resultados del Mundial FIFA 2026 (USA, México y Canadá), construida como **proyecto de ejemplo para explorar el uso de skills en desarrollo asistido por IA con Claude Code**.

## Propósito del proyecto

Este repositorio no es solo una app de fixture — es un caso de estudio práctico sobre cómo usar **skills de Claude Code** para acelerar y estructurar el desarrollo de software. La app fue construida end-to-end aplicando un flujo de skills encadenadas:

1. **`/grill-me`** — interroga al desarrollador sobre cada aspecto del plan hasta alcanzar una comprensión compartida, haciendo una pregunta a la vez
2. **`/write-a-prd`** — genera un PRD (Product Requirements Document: documento que describe el problema, la solución, las user stories y las decisiones técnicas) entrevistando al usuario y explorando el repo
3. **`/prd-to-plan`** — convierte el PRD en fases de implementación usando vertical slices (tracer bullets), guardando el plan en `./plans/`
4. **`frontend-design` (Anthropic)** — skill de diseño frontend que guía las decisiones de UI/UX durante la implementación

La idea es aprender haciendo: construir algo concreto mientras se experimenta con las capacidades del asistente.

## Qué hace la aplicación

Permite ingresar predicciones de resultados para los 104 partidos de la fase de grupos del Mundial 2026 y calcula la tabla de posiciones en tiempo real según las reglas FIFA:

- 3 puntos por victoria, 1 por empate, 0 por derrota
- Desempate por diferencia de goles y goles a favor
- 12 grupos de 4 equipos (48 selecciones en total)
- Persistencia automática en `localStorage`
- Interfaz completamente en español

## Stack tecnológico

- **Next.js 16** con App Router
- **React 19**
- **TypeScript 5**
- **Tailwind CSS 4**
- **flag-icons** para banderas de países

## Estructura principal

```
app/
  page.tsx                  # Entry point
components/
  WorldCupApp.tsx           # Contenedor principal con navegación por tabs
  GroupCard.tsx             # Tarjeta de grupo con partidos y tabla de posiciones
data/
  groups.ts                 # 12 grupos, 48 equipos y 104 partidos
  teams.ts                  # Metadata de equipos (nombre, bandera, código)
lib/
  predictions-store.ts      # Hook de estado con sincronización a localStorage
  group-calculator.ts       # Lógica de cálculo de posiciones
```

## Demo

**[darconf-skills-wc2026.vercel.app](https://darconf-skills-wc2026.vercel.app/)**

## Correr en desarrollo

```bash
npm install
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000) en el navegador.
