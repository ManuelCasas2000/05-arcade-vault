# SPEC 01 — UI screens MVP de Arcade Vault

> **Status:** Implementado
> **Depends on:** —
> **Date:** 2026-07-13
> **Objective:** Implementar todas las pantallas visuales del MVP de Arcade Vault como componentes Next.js con navegación entre ellas, usando datos ficticios y Tailwind CSS para los estilos.

## Scope

**In:**

- Implementar 7 pantallas visuales como componentes React: app (home), sala, detalles, reproductor, biblioteca, nav, y un placeholder para auth.
- Convertir todos los templates JSX a componentes Next.js 16 usando App Router.
- Navegación funcional entre pantallas usando Next.js routing (links y navegación programática).
- Barra de navegación (nav) reutilizable que aparece en todas las pantallas.
- Datos ficticios en `app/data/` (estructura preparada para ser expandida a múltiples archivos).
- Migrar estilos globales a `app/globals.css` y replicar los demás estilos con Tailwind CSS.
- TypeScript stricto con tipos claros para componentes y datos.

**Out of scope (para futuras specs):**

- Autenticación y login real.
- Persistencia de estado entre sesiones (localStorage, base de datos, etc.).
- Funcionalidad real de juegos (ejecución de lógica de juego).
- Integración con API o base de datos backend.
- Lógica de puntuación, ranking o competencia.
- Soporte mobile responsive (diseño desktop-first por ahora).
- Temas visuales múltiples o dark mode.

## Data model

Este spec introduce tres estructuras de datos ficticias en `app/data/`:

```typescript
// Juego individual
interface Game {
  id: string;
  name: string;
  description: string;
  category: string;
  image: string;
  rating: number;
}

// Sala (colección de juegos)
interface Room {
  id: string;
  name: string;
  description: string;
  games: Game[];
}

// Usuario (para la biblioteca)
interface User {
  id: string;
  name: string;
  avatar: string;
  library: Game[];
}
```

Estos datos se exportarán desde `app/data/` como arrays/objetos estáticos. No hay persistencia ni conexión a base de datos en este MVP. La estructura está preparada para ser expandida a múltiples archivos (ej: `app/data/games.ts`, `app/data/rooms.ts`) más adelante.

## Implementation plan

1. Crear estructura base: carpeta `app/data/` con archivo `index.ts` que exporte interfaces (Game, Room, User) y arrays de datos ficticios.

2. Crear componente `app/components/Nav.tsx` con navegación entre pantallas (links a home, sala, biblioteca, etc.) usando Next.js Link.

3. Actualizar `app/layout.tsx` para importar y renderizar Nav como componente global que aparece en todas las pantallas.

4. Crear `app/page.tsx` (pantalla home) con título, descripción y botón que enlaza a la sala.

5. Crear ruta `app/(screens)/sala/page.tsx` que lista los juegos disponibles con cards clicables que navegan a detalles.

6. Crear ruta `app/(screens)/detalle/[id]/page.tsx` que muestra información detallada de un juego seleccionado con botón "Jugar" que navega a reproductor.

7. Crear ruta `app/(screens)/reproductor/page.tsx` que simula la pantalla de un juego en ejecución (solo UI, sin lógica).

8. Crear ruta `app/(screens)/biblioteca/page.tsx` que lista los juegos en la biblioteca del usuario.

9. Crear ruta `app/(screens)/auth/page.tsx` como estructura placeholder para login (sin funcionalidad real).

10. Migrar estilos de `styles.css` a `app/globals.css` y replicar los demás estilos usando clases de Tailwind CSS.

11. Test final: navegación sin errores en todas las pantallas, verificar que los links funcionan y los datos ficticios se cargan correctamente.

## Acceptance criteria

- [ ] La aplicación inicia sin errores de compilación ni en la consola del navegador.
- [ ] Existe pantalla home (`app/page.tsx`) que muestra acceso a la sala.
- [ ] Existe pantalla de sala (`sala/page.tsx`) que lista los juegos ficticios con cards.
- [ ] Existe pantalla de detalles (`detalle/[id]/page.tsx`) que muestra información del juego seleccionado.
- [ ] Existe pantalla de reproductor (`reproductor/page.tsx`) que simula un juego en ejecución.
- [ ] Existe pantalla de biblioteca (`biblioteca/page.tsx`) que lista los juegos del usuario.
- [ ] Existe pantalla auth (`auth/page.tsx`) como estructura placeholder.
- [ ] La barra de navegación (Nav) aparece en todas las pantallas.
- [ ] Todos los links de navegación funcionan sin errores 404.
- [ ] Los datos ficticios de `app/data/index.ts` se cargan y renderizan correctamente.
- [ ] Los estilos globales están migrados a `app/globals.css`.
- [ ] El resto de estilos usan clases de Tailwind CSS.
- [ ] No hay errores de TypeScript en `npm run build`.
- [ ] No hay errores de ESLint en `npm run lint`.

## Decisions

- **Yes:** Usar Next.js App Router con grupo de rutas `(screens)` para las pantallas. Mantiene la home limpia y agrupa las pantallas de juego.
- **No:** Usar la carpeta `pages/` (deprecada en Next.js 16).

- **Yes:** Incluir Nav en `app/layout.tsx` como componente global. Aparece una sola vez y se reutiliza en todas las rutas.
- **No:** Duplicar Nav en cada pantalla.

- **Yes:** Datos ficticios en `app/data/index.ts` como un archivo único. Preparado para expandirse a múltiples archivos después.
- **No:** Crear múltiples archivos desde el inicio. El MVP comienza simple.

- **Yes:** Usar rutas dinámicas `detalle/[id]/page.tsx` para los detalles del juego. Es la forma nativa de Next.js.
- **No:** Pasar el ID como query parameter.

- **Yes:** Sin persistencia de estado entre navegaciones en este MVP. Cada pantalla es independiente.
- **No:** Implementar localStorage o sessionStorage (va en otra spec).

- **Yes:** Incluir pantalla auth (`/auth`) como estructura placeholder. Reserva el espacio para autenticación futura.
- **No:** Omitirla del MVP.

- **Yes:** Todo va a `app/globals.css` + clases de Tailwind para estilos adicionales. Centraliza los estilos globales.
- **No:** Mantener CSS separado por componente o en `styles.css`.

- **Yes:** TypeScript estricto. Cumple con los requisitos del proyecto.

## Risks

| Risk | Mitigation |
| --- | --- |
| Migración de estilos CSS desconocidos | No sabemos el contenido exacto de `styles.css` hasta leerlo. Se revisa primero antes de migrar a `globals.css`. Si hay estilos complejos, se documentan en la implementación. |
| Templates originales con inconsistencias | Si los templates JSX tienen estructuras muy diferentes, la conversión toma más tiempo. Se desarrollan componentes iterativamente en lugar de todas de una vez. |
| Rutas dinámicas sin validación | Si navegas a `detalle/[id]` con un ID inexistente, no hay error graceful. Esto es aceptable en un MVP — se mejora en specs futuras si es necesario. |
| TypeScript stricto puede retrasar | Types estrictos pueden revelar issues durante la implementación. Se resuelven mientras se construye. |

## What is **not** in this spec

- Autenticación y login real.
- Persistencia de estado entre sesiones.
- Funcionalidad real de juegos.
- Integración con API o base de datos backend.
- Lógica de puntuación, ranking o competencia.
- Soporte mobile responsive.
- Temas visuales múltiples o dark mode.

Cada uno de estos, si llega a ser necesario, irá en su propia especificación.
