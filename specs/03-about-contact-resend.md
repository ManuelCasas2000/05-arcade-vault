# SPEC 03 — About Page + Envío de Correos con Resend

> **Status:** Implementado
> **Depends on:** SPEC 01, SPEC 02
> **Date:** 2026-07-16
> **Objective:** Implementar la página `/about` (misión + formulario de contacto) que envía correos reales a través de un API Route de Next.js usando Resend.

## Scope

**In:**

- Crear `app/(screens)/about/page.tsx` (ruta `/about`) con la sección "Acerca de" (misión + highlights) y la sección de contacto, reutilizando las clases ya existentes en `app/globals.css` (`.about`, `.about-hero`, `.contact-form`, `.terminal-success`, etc.).
- Componente cliente para el formulario de contacto (nombre, email, mensaje) con:
  - Validación en cliente (campos requeridos + formato de email) reutilizando el efecto "shake" ya definido en CSS.
  - Botón deshabilitado mientras se espera la respuesta del `fetch` a `/api/contact` (sin simulación de terminal falsa).
  - Estado de éxito real: terminal estilo `VAULT-OS` mostrando confirmación, con opción de "enviar otro mensaje".
  - Estado de error real: mismo estilo terminal indicando que el envío falló, con opción de reintentar.
- Crear API Route `app/api/contact/route.ts` (POST) que:
  - Valida en servidor: `name`, `email` (formato válido) y `message` requeridos.
  - Envía el correo usando el SDK de `resend`, con `to`, `subject` y cuerpo (texto plano) leídos de variables de entorno, incluyendo los datos reales del formulario (nombre, email, mensaje).
  - Usa el email del formulario como `replyTo`.
  - Responde JSON con éxito o error (400 para validación, 500 para fallo de envío).
- Variables de entorno nuevas (`.env.local`, no committeado): `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_EMAIL_SUBJECT`, `CONTACT_EMAIL_INTRO` (texto introductorio combinado con los datos reales del formulario).
- Crear `.env.template` documentando esas variables con valores de ejemplo (sin la key real).
- Agregar dependencia `resend` a `package.json`.
- Agregar el link "Acerca de" → `/about` en `Nav.tsx` (desktop `links` y panel mobile), con estado activo igual que los demás links.
- Remitente ("from") usando el sandbox de Resend: `onboarding@resend.dev`.

**Out (para futuras specs):**

- Dominio propio verificado en Resend (mientras tanto, sandbox).
- Persistencia o logging del mensaje enviado (ni DB ni archivo de log).
- Protección anti-spam (honeypot, captcha, rate limiting).
- Responsiveness mobile adicional más allá del CSS ya existente.
- Tests automatizados (unit/e2e); solo test manual.
- i18n.

## Data model

Este spec no introduce entidades persistentes (no hay DB). Solo define el contrato entre el formulario y el API Route:

```typescript
// app/api/contact/route.ts
interface ContactFormPayload {
  name: string;
  email: string;
  message: string;
}

interface ContactApiResponse {
  success: boolean;
  error?: string;
}
```

**Variables de entorno** (`.env.local`, no versionado; documentadas en `.env.template`):

```
RESEND_API_KEY=
CONTACT_TO_EMAIL=manuel_casas@ymail.com
CONTACT_EMAIL_SUBJECT="Nuevo mensaje de contacto — Arcade Vault"
CONTACT_EMAIL_INTRO="Mensaje de prueba: has recibido un nuevo contacto desde Arcade Vault."
```

`CONTACT_EMAIL_INTRO` se concatena en el cuerpo del correo junto con los datos reales (`name`, `email`, `message`) enviados desde el formulario.

## Implementation plan

1. **Instalar dependencia `resend`.** `npm install resend`. Test manual: `package.json` incluye la dependencia y `npm install` corre sin errores.

2. **Crear `.env.template` y `.env.local`.** Documentar `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_EMAIL_SUBJECT`, `CONTACT_EMAIL_INTRO` en `.env.template` con comentarios explicando cada una (qué hace, de dónde sacar la API key de Resend, que `.env.local` no se versiona). Test manual: `.env.template` legible, `.env.local` ignorado por git (verificar `.gitignore`).

3. **Crear API Route `app/api/contact/route.ts`.** Handler `POST` que valida `name`, `email` (regex simple) y `message` requeridos, retorna 400 con mensaje de error si falla. Si pasa, instancia el cliente de Resend con `RESEND_API_KEY`, envía el correo (`from: onboarding@resend.dev`, `to: process.env.CONTACT_TO_EMAIL`, `subject: process.env.CONTACT_EMAIL_SUBJECT`, `replyTo: email`, cuerpo texto plano combinando `CONTACT_EMAIL_INTRO` + name/email/message reales). Retorna 200 `{ success: true }` o 500 `{ success: false, error }` si Resend falla. Test manual: `curl -X POST http://localhost:3000/api/contact` con body válido/inválido y confirmar códigos de respuesta.

4. **Crear componente `AboutPage` (client component).** En `app/components/AboutPage.tsx`, portar la estructura de `references/templates/home-about/about.jsx` (hero + highlights + contact form) a TypeScript/React 19, usando las clases ya existentes en `globals.css`. Mantener el reveal con `IntersectionObserver` como en el template. Test manual: se renderiza hero + highlights sin errores de consola.

5. **Implementar lógica del formulario de contacto.** Estado `form` (name/email/msg), `status` (`idle | loading | success | error`), validación cliente (shake si faltan campos), `onSubmit` que hace `fetch("/api/contact", { method: "POST", body: JSON.stringify(form) })`, deshabilita el botón durante `loading`, y muestra terminal de éxito o error según la respuesta real. Botón "enviar otro mensaje" resetea a `idle`. Test manual: probar los 3 flujos (éxito, error de validación, error de servidor simulando `RESEND_API_KEY` inválida).

6. **Crear `app/(screens)/about/page.tsx`.** Server component simple que importa y renderiza `AboutPage`. Test manual: `/about` carga sin errores 404 ni de compilación.

7. **Actualizar `Nav.tsx`.** Agregar `<Link href="/about">Acerca de</Link>` en la sección `links` (desktop) y en el panel mobile, con `isActive("/about")` para el estado activo. Test manual: el link aparece en desktop y mobile, resalta cuando la ruta activa es `/about`.

8. **Test final completo.** Enviar un mensaje real desde `/about` con una `RESEND_API_KEY` válida y confirmar que llega el correo a `manuel_casas@ymail.com` con nombre/email/mensaje reales. Verificar `npm run lint` y `npm run build` sin errores.

## Acceptance criteria

- [x] `npm install resend` agrega la dependencia sin errores.
- [x] `.env.template` existe con `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_EMAIL_SUBJECT`, `CONTACT_EMAIL_INTRO` documentadas con comentarios.
- [x] `.env.local` existe localmente (no versionado) con los valores reales.
- [x] `app/(screens)/about/page.tsx` renderiza en `/about` sin error 404 ni de compilación.
- [x] La sección hero de About muestra título, misión y los 3 highlights (corazón, browser, planta).
- [x] El formulario de contacto muestra los campos NOMBRE, CORREO ELECTRÓNICO y MENSAJE.
- [x] Si se envía el formulario con campos vacíos, se activa la animación "shake" y no se hace ninguna petición HTTP.
- [x] Al enviar el formulario con datos válidos, el botón se deshabilita mientras espera la respuesta del API.
- [x] `POST /api/contact` valida en servidor: retorna 400 si `name`, `email` o `message` faltan o el email es inválido.
- [x] `POST /api/contact` con datos válidos y `RESEND_API_KEY` correcta envía un correo real a `CONTACT_TO_EMAIL` con nombre, email y mensaje reales del formulario, usando el email del formulario como `replyTo`.
- [x] El asunto del correo recibido coincide con `CONTACT_EMAIL_SUBJECT`.
- [x] El cuerpo del correo incluye `CONTACT_EMAIL_INTRO` junto con nombre, email y mensaje reales.
- [x] Si el envío falla (ej. `RESEND_API_KEY` inválida), la UI muestra el estado de error real en el terminal simulado, con opción de reintentar.
- [x] Si el envío tiene éxito, la UI muestra el terminal de éxito con opción de "enviar otro mensaje".
- [x] El link "Acerca de" aparece en el nav desktop y en el panel mobile, apuntando a `/about`.
- [x] El link "Acerca de" se resalta como activo cuando la ruta actual es `/about`.
- [x] No hay errores en la consola del navegador (F12 → Console) al usar `/about`.
- [x] `npm run lint` pasa sin errores.
- [x] `npm run build` pasa sin errores ni warnings de tipo.

## Decisions

- **Yes:** Ruta `/about` en `app/(screens)/about/page.tsx`, siguiendo el patrón de rutas existentes (`/auth`, `/salon`, `/sala`). **No:** otra convención de ruta — rompería la consistencia del proyecto.

- **Yes:** Agregar el link "Acerca de" en `Nav.tsx` (desktop + mobile) como parte de este spec, ya que hoy no existe. **No:** dejarlo para otro spec — dejaría la página inaccesible desde la navegación.

- **Yes:** Envío de correo 100% funcional vía API Route + Resend real. **No:** mantener la simulación falsa del template original (`[OK] Conectando...` hardcodeado) — ya no refleja el comportamiento real del sistema.

- **Yes:** Usar el sandbox de Resend (`onboarding@resend.dev`) como remitente por ahora. **No:** exigir un dominio propio verificado — el usuario no tiene uno configurado todavía; queda para spec futura.

- **Yes:** Usar el email del formulario como `replyTo`. **No:** dejar un `replyTo` fijo del equipo — rompería el flujo de respuesta directa al usuario.

- **Yes:** Validar también en el servidor (API route), no solo en cliente. **No:** confiar solo en validación de cliente — el endpoint quedaría expuesto a solicitudes vacías o maliciosas si se llama directo.

- **Yes:** Loading state simple (botón deshabilitado) mientras se espera la respuesta real. **No:** mantener el terminal de progreso simulado con líneas fijas — decisión explícita del usuario para simplificar.

- **Yes:** El correo incluye los datos reales del formulario (nombre, email, mensaje) combinados con un texto introductorio configurable (`CONTACT_EMAIL_INTRO`). **No:** que la variable de entorno reemplace todo el cuerpo del correo — se descartó tras aclaración porque perdería la información real capturada por el formulario.

- **Yes:** Asunto del correo configurable vía `CONTACT_EMAIL_SUBJECT`. **No:** asunto fijo en código — el usuario pidió poder modificarlo fácilmente.

- **Yes:** Sin persistencia ni logging del mensaje enviado (ni DB ni archivo de log). **No:** loggear cada intento en consola del servidor — el usuario lo dejó a criterio del asistente y no aporta valor sin un sistema de logs ya establecido en el proyecto.

- **Yes:** Nombre de archivo `.env.template` (en vez de `.env.example`). **No:** `.env.example` — convención más común, pero el usuario prefirió `.env.template` explícitamente.

## Risks

| Risk | Mitigation |
| --- | --- |
| El sandbox de Resend (`onboarding@resend.dev`) solo permite enviar a la dirección de correo verificada de la cuenta de Resend del usuario, no a cualquier destinatario | Confirmar que `CONTACT_TO_EMAIL` (`manuel_casas@ymail.com`) coincide con la cuenta de Resend usada. Si Resend rechaza el envío, documentarlo como bloqueante hasta verificar un dominio propio. |
| `RESEND_API_KEY` aún no ha sido proporcionada al momento de escribir el spec | La implementación queda lista y funcional en código, pero el test final de envío real (paso 8 del plan) no se puede completar hasta que el usuario la agregue en `.env.local`. |
| `.env.local` mal configurado o con nombres de variable distintos a `.env.template` | Verificar que las 4 variables coincidan exactamente entre ambos archivos antes del test final. |
| Variables de entorno no configuradas en el entorno de producción (ej. Vercel) | Fuera del alcance de este spec (solo desarrollo local), pero documentar en `.env.template` que deben configurarse también como env vars del hosting al desplegar. |
