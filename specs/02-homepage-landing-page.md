# SPEC 02 — Homepage como Landing Page

> **Status:** Approved
> **Depends on:** SPEC 01
> **Date:** 2026-07-15
> **Objective:** Implementar el homepage de Arcade Vault como landing page completo con secciones visuales, datos ficticios y navegación funcional hacia /games y /auth.

## Scope

**In:**

- Implementar `app/page.tsx` como landing page completo con todas las secciones del template: hero con silhuetas flotantes, características, preview de juegos, estadísticas, actividad en vivo, leaderboard, precios y FAQs.
- Todas las secciones como placeholders visuales (estructura HTML + UI, sin contenido funcional real).
- Datos ficticios hardcodeados en archivos separados: `app/data/leaderboard.ts`, `app/data/pricing.ts`, `app/data/activity.ts`.
- Navegación funcional: botones CTA navegan a `/games` (EXPLORAR JUEGOS, VER TODOS) y `/auth` (CREAR CUENTA, EMPEZAR GRATIS).
- Estilos con Tailwind CSS v4 + custom colors neon (cyan, magenta, yellow, green) definidas en `tailwind.config.ts`.
- Animaciones simplificadas: fade-in, reveal al scroll (sin IntersectionObserver complejo), blink en cursor, transiciones básicas.
- CSS custom mínimo en `app/globals.css` solo para efectos que Tailwind no cubre (animaciones de reveal y ticker).
- TypeScript estricto en todos los componentes.
- Reemplaza el contenido actual de `app/page.tsx` (home anterior pasa a `/games`).

**Out of scope (para futuras specs):**

- Página About (va en otra spec).
- Responsiveness mobile (diseño desktop-first, sin media queries mobile).
- Animaciones avanzadas (parallax, scroll triggers complejos, etc.).
- Datos dinámicos desde API o base de datos.
- Autenticación real en `/auth` (página solo UI placeholder).
- Persistencia de puntuaciones o datos de usuario.
- Dark mode o temas visuales múltiples.

## Data model

Este spec introduce tres nuevas estructuras de datos en archivos separados de `app/data/`:

### `app/data/leaderboard.ts`

```typescript
// Puntuación reciente
interface RecentScore {
  player: string;
  game: string;
  score: number;
  time: string; // e.g., "hace 2 min"
  color: "magenta" | "yellow" | "green" | "cyan";
}

// Top jugador (leaderboard)
interface TopPlayer {
  rank: number;
  player: string;
  score: number;
}

export const recentScores: RecentScore[] = [...];
export const topPlayers: TopPlayer[] = [...];
```

### `app/data/pricing.ts`

```typescript
interface PricingPlan {
  label: string;
  name: string;
  price: number;
  period: string; // e.g., "SIEMPRE"
  tagline: string;
  features: string[];
  cta: string;
}

interface FAQ {
  question: string;
  answer: string;
}

export const pricingPlan: PricingPlan = {...};
export const faqs: FAQ[] = [...];
```

### `app/data/activity.ts`

```typescript
interface StatBlock {
  number: string; // e.g., "12+"
  label: string;
  sublabel: string;
}

export const stats: StatBlock[] = [...];
```

**Reuso de datos existentes:**
- El carrusel de "Juegos disponibles" reutiliza `games` de `app/data/` (SPEC 01).
- El componente `MiniCard` renderiza 6 primeros juegos del array existente.

## Implementation plan

1. **Crear archivos de datos ficticios.** Implementar `app/data/leaderboard.ts`, `app/data/pricing.ts` y `app/data/activity.ts` con arrays de datos hardcodeados según el data model. Manual test: `npm run build` sin errores.

2. **Crear componente `HeroSection`.** Implementar sección hero con título, descripción y dos botones CTA que navegan a `/games` y `/auth`. Incluir SVGs pixelados como decoración (sin animación de silhuetas flotantes, solo estáticos). Manual test: renderiza y navega correctamente.

3. **Crear componente `FeaturesSection`.** Implementar grid de 4 características (Juegos Clásicos, 100% Gratis, Ladder Boards, Siempre Creciendo) con iconos pixelados y descripción. Manual test: cards se renderizan con estilos correctos.

4. **Crear componente `GamesPreviewSection`.** Carrusel horizontal de 6 primeros juegos usando datos de `app/data/` (SPEC 01). Botón "VER TODOS LOS JUEGOS" que navega a `/games`. Manual test: juegos renderizados, botón navega.

5. **Crear componente `StatsSection`.** Grid de 3 bloques con estadísticas (12+ Juegos, Miles de Partidas, Global Ranking). Estilos visuales destacados. Manual test: números y labels visibles.

6. **Crear componente `ActivitySection`.** Grid con dos tarjetas: "Últimas Puntuaciones" (ticker simulado) y "Top Jugadores Hoy" (tabla con rankings). Datos de `app/data/leaderboard.ts`. Manual test: datos renderizan correctamente.

7. **Crear componente `PricingSection`.** Card única de plan "PLAN ÚNICO" ($0) con lista de features y botón CTA a `/auth`. Sección FAQ con 3 preguntas/respuestas. Manual test: estructura y datos visibles.

8. **Crear componente `FinalCTASection`.** Sección final con título "¿LISTO PARA JUGAR?" y botón grande que navega a `/games`. Manual test: renderiza y navega.

9. **Crear componente `HomePage`.** Componente wrapper que ensambla todas las secciones en orden. Agregar fade-in class al root. Manual test: todas las secciones visibles en orden.

10. **Actualizar `app/page.tsx`.** Reemplazar contenido actual e importar componente `HomePage`. Manual test: página carga sin errores.

11. **Definir custom colors neon en `tailwind.config.ts`.** Agregar colores personalizados: `neon-cyan`, `neon-magenta`, `neon-yellow`, `neon-green` en la config de Tailwind. Manual test: `npm run build` sin errores.

12. **Agregar CSS simplificado en `app/globals.css`.** Agregar animaciones mínimas: `@keyframes fade-in`, `@keyframes blink`, `@keyframes reveal`. Clases `.fade-in`, `.blink`, `.reveal` básicas sin IntersectionObserver. Manual test: animaciones aplican correctamente.

13. **Test final completo.** Verificar navegación sin errores 404, todos los links funcionales, estilos aplican correctamente, no hay errores en consola, `npm run lint` y `npm run build` exitosos.

## Acceptance criteria

- [ ] La aplicación compila sin errores: `npm run build` exitoso.
- [ ] `app/page.tsx` renderiza como landing page (no errores de compilación).
- [ ] Hero section es visible con título "EL ARCADE CLÁSICO ESTÁ DE VUELTA", descripción y 2 botones (Explorar Juegos, Crear Cuenta).
- [ ] Features section muestra 4 cards con iconos, títulos y descripciones (Juegos Clásicos, 100% Gratis, Ladder Boards, Siempre Creciendo).
- [ ] Games preview section muestra 6 juegos del carrusel con cards clicables y botón "VER TODOS LOS JUEGOS".
- [ ] Stats section muestra 3 bloques de estadísticas (12+, MILES, GLOBAL).
- [ ] Activity section muestra dos tarjetas: "Últimas Puntuaciones" con datos de ticker y "Top Jugadores Hoy" con ranking.
- [ ] Pricing section muestra plan único ($0), lista de features y botón "EMPEZAR GRATIS" con FAQ.
- [ ] Final CTA section visible con título y botón "INSERTAR MONEDA".
- [ ] Botón "EXPLORAR JUEGOS" navega a `/games` sin error 404.
- [ ] Botón "CREAR CUENTA" navega a `/auth` sin error 404.
- [ ] Botón "VER TODOS LOS JUEGOS" navega a `/games` sin error 404.
- [ ] Botón "EMPEZAR GRATIS" navega a `/auth` sin error 404.
- [ ] No hay errores en la consola del navegador (F12 → Console).
- [ ] Custom colors neon (`neon-cyan`, `neon-magenta`, `neon-yellow`, `neon-green`) aplicados correctamente en elementos.
- [ ] Animación fade-in aplica al contenedor principal.
- [ ] Animación blink aplica al cursor de "INSERTA UNA MONEDA".
- [ ] ESLint pasa: `npm run lint` sin errores.
- [ ] TypeScript strict mode pasa: `npm run build` sin warnings de tipo.

## Decisions

- **Yes:** Todas las secciones como placeholders visuales (estructura + UI, sin funcionalidad real). Acelera el MVP y deja preparado para expander después.
- **No:** Implementar contenido funcional completo. Sería prematura sin requerimientos claros.

- **Yes:** Animaciones simplificadas (fade-in, blink, reveal básicos). Suficiente para el MVP sin complejidad innecesaria.
- **No:** Animaciones avanzadas (parallax, scroll triggers complejos, IntersectionObserver con lógica custom).

- **Yes:** Datos hardcodeados en archivos separados (`leaderboard.ts`, `pricing.ts`, `activity.ts`). Deja claros los contratos de datos y facilita migración a APIs después.
- **No:** Integración con API o base de datos. Va en specs futuras.

- **Yes:** Tailwind CSS + CSS custom mínimo en `globals.css` (solo animaciones). Mantiene filosofía utility-based del proyecto y centraliza estilos.
- **No:** CSS externo separado o framework CSS alternativo. Inconsistente con SPEC 01.

- **Yes:** Custom colors neon en `tailwind.config.ts` (cyan, magenta, yellow, green). Respeta la identidad visual del template y es mantenible.
- **No:** Usar colores Tailwind estándar. Perderíamos el aesthetic neon del arcade.

- **Yes:** Desktop-first sin responsiveness mobile. Mantiene consistencia con SPEC 01.
- **No:** Implementar media queries mobile. Requiere otro spec.

- **Yes:** Página About para spec futura. Mantiene este spec enfocado.
- **No:** Incluir About en este spec. Suma complejidad innecesaria.

- **Yes:** Navegación funcional: botones CTA navegan a `/games` y `/auth`. Cierra el flujo del usuario.
- **No:** Botones como placeholders sin navegación. Rompe la experiencia.

- **Yes:** Reemplazar `app/page.tsx` actual (homepage pasa a ser landing page, home anterior a `/games`). Estructura más clara de rutas.
- **No:** Crear nueva ruta para landing. Sería confuso tener dos "homes".

- **Yes:** Reutilizar datos de juegos (SPEC 01) para carrusel preview. Evita duplicación.
- **No:** Crear array de juegos separado. Inconsistente.

## Risks

| Risk | Mitigation |
| --- | --- |
| Rutas `/games` y `/auth` no existen aún | Los botones CTA navegan a rutas que deben existir. Si no están creadas, causarán 404. Verificar que SPEC 01 completó `/games` (rebautizado desde `/biblioteca`) y `/auth` existe como placeholder. |
| Custom colors neon no se aplican correctamente | Si `tailwind.config.ts` no se actualiza correctamente, los colores custom no estarán disponibles. Verificar config durante implementación y hacer test manual en navegador (F12 → Inspector de estilos). |
| Datos ficticios inconsistentes con estructura de SPEC 01 | Si `leaderboard.ts` y otros archivos usan interfaces diferentes a las de SPEC 01, habrá confusión. Documentar tipos claramente en archivos de datos. |
| Estilos complejos del template difíciles de replicar con Tailwind | El template original tiene CSS custom complejo. Si durante implementación los estilos no coinciden visualmente, agregar CSS custom mínimo adicional en `globals.css`. |
| Animaciones simplificadas no cumplen expectativas visuales | El usuario podría esperar más interactividad. Se aclarará en la implementación qué es "simplificado" (fade-in, blink, reveal básicos) vs. esperado. |
| Colisiones de nombres entre CSS custom y Tailwind | Si las clases `.fade-in`, `.reveal`, `.blink` existen en Tailwind, habrá conflicto. Usar prefijos únicos si es necesario (`.home-fade-in`, etc.). |

## Visual Design Reference

La estructura y estilos visuales deben coincidir exactamente con el template en:
`references/templates/home-about/arcade-vault-standalone.html`

### Elementos visuales críticos:

**Hero Section:**
- Título en 3 líneas con colores diferenciados:
  - Línea 1: "EL ARCADE" - blanco con drop-shadow
  - Línea 2: "CLÁSICO ESTÁ" - cyan (#00f5ff) con glow neon
  - Línea 3: "DE VUELTA" - magenta (#ff006e) con glow neon
- Subtítulo: "INSERTA UNA MONEDA" en amarillo (#f5ff00)
- Descripción en gris
- Dos botones CTA con borders gruesos:
  - "EXPLORAR JUEGOS" - border cyan con icon play ▶
  - "CREAR CUENTA" - border magenta con icon plus +

**Decoraciones pixeladas flotantes:**
- Silo/stack cyan (arriba izquierda)
- Pirámide purple/magenta (izquierda media)
- Moneda/círculo amarillo (arriba centro)
- Pac-Man like shape amarillo (abajo izquierda)
- Cross/plus shapes cyan y verde (derechas)
- Pirámide/mountain magenta (arriba derecha)
- Animación de flotación suave en los silos

**Fondo:**
- Grid perspectiva animado en el piso
- Noise overlay sutil
- Radial gradients neon suaves

**Tipografía:**
- Headings: "Press Start 2P" (pixelada)
- Body: "JetBrains Mono"
- Font sizes escalables con clamp()

## Implementation Notes (Fase de Rediseño)

**Status**: En revisión visual - Los componentes iniciales no coincidían exactamente con el template visual de referencia. Se requiere reescritura para:

1. Aumentar el tamaño del hero section (min-height 100vh idealmente)
2. Implementar título multicolor con line breaks correctos
3. Agregar silos flotantes con animación
4. Ajustar estilos de botones a borders más gruesos y fuertes
5. Incrementar glow effects en textos neon
6. Asegurar que el fondo grid sea más visible

## What is **not** in this spec

- Página About (va en otra spec).
- Responsiveness mobile o media queries para dispositivos móviles.
- Animaciones avanzadas (parallax, scroll triggers complejos, IntersectionObserver custom).
- Datos dinámicos desde API o base de datos.
- Autenticación real (página `/auth` es solo UI placeholder).
- Persistencia de puntuaciones o datos de usuario entre sesiones.
- Dark mode o temas visuales múltiples.
- Internacionalización (i18n) - contenido es en español solamente.
- SEO optimizado (meta tags, Open Graph, etc.).
- Analytics o tracking de usuario.

Cada uno de estos, si llega a ser necesario, irá en su propia especificación.
