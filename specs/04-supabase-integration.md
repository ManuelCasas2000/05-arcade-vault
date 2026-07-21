# SPEC 04 — Instalación de Dependencias de Supabase

> **Status:** Implementado
> **Depends on:** Ninguno
> **Date:** 2026-07-21
> **Objective:** Instalar las dependencias `@supabase/supabase-js` y `@supabase/ssr` en el proyecto, documentar las variables de entorno `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, y crear los clientes browser y server-side de Supabase, como paso previo a la integración completa de Supabase.

## Scope

**In:**

- Agregar `@supabase/supabase-js` y `@supabase/ssr` como dependencias en `package.json` vía `npm install`.
- Agregar `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` a `.env.template`, documentadas con comentarios (qué son, dónde obtenerlas en el dashboard de Supabase: Settings > API).
- Agregar esas mismas variables a `.env.local` (no versionado) con los valores reales del proyecto Supabase ya conectado (`project_ref=jwxkldviokofbczxtqtl` en `.mcp.json`).
- Crear `lib/supabase/client.ts` con el cliente browser de Supabase, usando `createBrowserClient` de `@supabase/ssr`, inicializado con `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
- Crear `lib/supabase/server.ts` con el cliente server-side de Supabase, usando `createServerClient` de `@supabase/ssr` y manejo de cookies vía `next/headers` (`cookies()`), inicializado con las mismas variables de entorno.

**Out (para specs futuros):**

- Middleware de refresco de sesión (`middleware.ts`).
- Cualquier uso real de los clientes (login/registro, queries) — solo se crean, no se conectan a ninguna UI todavía.
- Autenticación real en `/auth` (login/registro).
- Cambios en `Nav.tsx` o cualquier otro componente.
- Esquema de base de datos, Realtime, Edge Functions.
- `SUPABASE_DB_PASSWORD` (ya existe en `.env.template` de un commit anterior) — no se toca en este spec.

## Data model

Este spec no introduce entidades ni estructuras de datos persistentes. Solo documenta las variables de entorno nuevas (siguiendo la misma convención de SPEC 03):

**Variables de entorno** (`.env.local`, no versionado; documentadas en `.env.template`):

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

- `NEXT_PUBLIC_SUPABASE_URL`: URL del proyecto Supabase (dashboard → Settings → API → Project URL). Prefijo `NEXT_PUBLIC_` porque se usará desde el cliente en specs futuros.
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`: clave pública/publishable del proyecto (dashboard → Settings → API → Publishable key). Segura para exponer en el cliente.

## Implementation plan

1. **Instalar las dependencias.** Ejecutar `npm install @supabase/supabase-js @supabase/ssr`. Test manual: `package.json` incluye ambas dependencias bajo `dependencies`, y `npm install` corre sin errores.

2. **Agregar variables a `.env.template`.** Documentar `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` con comentarios explicando qué son y dónde obtenerlas (dashboard de Supabase → Settings → API). Test manual: `.env.template` legible, valores vacíos (sin datos reales).

3. **Agregar variables a `.env.local`.** Completar `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` con los valores reales del proyecto Supabase ya conectado (`project_ref=jwxkldviokofbczxtqtl`). Test manual: `.env.local` existe localmente, no aparece en `git status` (verificar que sigue ignorado).

4. **Crear `lib/supabase/client.ts`.** Exportar una función `createClient()` que llama a `createBrowserClient` de `@supabase/ssr`, pasando `process.env.NEXT_PUBLIC_SUPABASE_URL!` y `process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!`. Sin uso en ninguna página todavía. Test manual: el archivo compila sin errores de tipo (`npx tsc --noEmit` o `npm run build`).

5. **Crear `lib/supabase/server.ts`.** Exportar una función async `createClient()` que obtiene el cookie store con `cookies()` de `next/headers` y llama a `createServerClient` de `@supabase/ssr`, pasando las mismas variables de entorno y un objeto `cookies` con `getAll`/`setAll` delegando al cookie store. Sin uso en ninguna página todavía. Test manual: el archivo compila sin errores de tipo.

6. **Test final.** Confirmar que `npm run lint` y `npm run build` pasan sin errores.

## Acceptance criteria

- [x] `package.json` incluye `@supabase/supabase-js` y `@supabase/ssr` en `dependencies`.
- [x] `npm install` corre sin errores.
- [x] `.env.template` documenta `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` con comentarios explicativos, sin valores reales.
- [x] `.env.local` contiene los valores reales de ambas variables y sigue ignorado por git (no aparece en `git status`).
- [x] `lib/supabase/client.ts` existe y exporta una función `createClient()` que usa `createBrowserClient` de `@supabase/ssr`.
- [x] `lib/supabase/server.ts` existe y exporta una función `createClient()` que usa `createServerClient` de `@supabase/ssr` con manejo de cookies vía `next/headers`.
- [x] `lib/supabase/client.ts` y `lib/supabase/server.ts` compilan sin errores de tipo.
- [x] Ninguno de los dos clientes se importa ni se usa en ninguna página o componente todavía.
- [x] `npm run lint` pasa sin errores.
- [x] `npm run build` pasa sin errores.

## Decisions

- **Yes:** Dividir la integración de Supabase en varios specs secuenciales, empezando por este (instalación + cliente browser). **No:** un solo spec cubriendo Database + Auth + Realtime + Edge Functions — no había casos de uso concretos definidos para esas áreas, hubiera resultado en un plan vago.

- **Yes:** Este spec se acota únicamente a instalar dependencias, documentar variables de entorno y crear el cliente browser. **No:** incluir autenticación real (login/registro) en `/auth` — decisión explícita del usuario, queda para spec futuro.

- **Yes:** Crear `lib/supabase/client.ts` con `createBrowserClient` de `@supabase/ssr` en este spec. **No:** crear también el cliente server-side en el mismo paso original — decisión inicial, luego revertida (ver siguiente punto).

- **Yes (actualizado tras la implementación inicial):** Ampliar el spec para incluir también `lib/supabase/server.ts` con `createServerClient` de `@supabase/ssr` y manejo de cookies vía `next/headers`. **No:** dejarlo para un spec separado — el usuario pidió explícitamente agregarlo ahora, en la misma rama `spec-04-supabase-integration`. El middleware de refresco de sesión sigue fuera de alcance (spec futuro de Auth).

- **Yes:** Nombres de variables `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (prefijo `NEXT_PUBLIC_` porque se consumen desde el cliente). **No:** otros nombres o sin prefijo — especificado explícitamente por el usuario.

- **Yes:** Reutilizar el proyecto Supabase ya conectado en `.mcp.json` (`project_ref=jwxkldviokofbczxtqtl`), partiendo de base de datos vacía. **No:** crear un proyecto Supabase nuevo.

- **Yes:** Ubicar el cliente en `lib/supabase/client.ts` (raíz del proyecto, usando el alias `@/*` ya configurado en `tsconfig.json`). **No:** `app/lib/supabase/client.ts` — el usuario especificó la ruta `lib/supabase/client.ts` explícitamente, y es la convención estándar de la documentación de Supabase para Next.js App Router.

## Risks

| Risk                                                                                                                                             | Mitigation                                                                                                                                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Los valores reales de `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` podrían no estar disponibles al momento de implementar | El código queda listo y funcional (`.env.template` documentado), pero el paso 3 del plan (completar `.env.local`) no se puede cerrar hasta que el usuario obtenga los valores del dashboard de Supabase del proyecto `jwxkldviokofbczxtqtl`. |
| El cliente browser (`lib/supabase/client.ts`) no se prueba funcionalmente en este spec, solo se verifica que compila                             | Al no conectarse a ninguna UI todavía, un error de configuración (ej. URL/key incorrectas) no se detectará hasta el spec de Auth. Verificar manualmente los valores copiados del dashboard antes de darlos por buenos.                       |
| `NEXT_PUBLIC_*` expone estas variables en el bundle del cliente (visibles en el navegador)                                                       | Es el comportamiento esperado: son claves publishable, diseñadas por Supabase para exposición pública (a diferencia de `SUPABASE_DB_PASSWORD`, que nunca debe llevar prefijo `NEXT_PUBLIC_`).                                                |
