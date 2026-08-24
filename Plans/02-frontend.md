# Plan · Fase 2: Frontend

> Deriva de `Plans/00-plan-maestro.md` (sección 5, fase 2). Lo escribe la skill `crear-plan`; lo aprueba el humano antes de implementar con la skill `implementar`.

## Objetivo

Construir la interfaz del CRM — Dashboard, Leads (lista + ficha), Oportunidades (pipeline) y Etiquetas — siguiendo el sistema de diseño de `design.md` (estética editorial de ElevenLabs: canvas off-white, tipografía Waldenburg Light / Inter, pastillas, orbes de gradiente atmosféricos). El proyecto Next.js **todavía no existe** (no hay `package.json`, `app/` solo tiene el `README.md`): esta fase también monta el andamiaje. Como el modelo de datos (fase 1) ya tiene RLS pública para `anon`, el frontend lee y escribe directamente contra Supabase, sin esperar al backend (fase 3).

## Qué piezas toca

- [ ] Base de datos (Supabase / Postgres) — ya hecha en fase 1, solo se consulta
- [x] Frontend
- [ ] Backend
- [ ] Producción

## Decisiones de partida (para que el plan sea concreto)

- **Next.js con TypeScript, App Router y Tailwind CSS** (vía `create-next-app`), que es el patrón que sigue la skill `nextjs-app-router-patterns`. Tailwind se configura con los tokens de `design.md` (colores, radios, tipografía) en vez de valores sueltos.
- **Tipografía:** Inter vía `next/font/google` (como indica `design.md`, directamente la misma familia). Para el display (Waldenburg, con licencia) se usa el sustituto abierto **EB Garamond** a peso 300, también vía `next/font/google`.
- **Lectura de datos:** Server Components que consultan Supabase directamente (rápido, sin esperar al backend).
- **Escritura de datos** (crear lead, añadir nota, mover fase, crear etiqueta...): Server Actions de Next.js que escriben contra Supabase con la clave `anon` — la misma que ya autoriza lectura/escritura pública por RLS (fase 1). No hace falta `service_role` en esta fase.
- **Mover una oportunidad de fase:** un selector de fase en la tarjeta (no arrastrar-y-soltar) para mantener esta fase simple; el drag-and-drop se puede añadir más adelante como mejora visual.

## Pasos (pequeños y verificables)

1. **Andamiaje del proyecto Next.js** — crear la app (TypeScript, App Router, Tailwind, ESLint) en la raíz del repo sin tocar `Plans/`, `docs/`, `design.md` ni los `README.md` existentes. Configurar Tailwind con los tokens de `design.md`: colores (`canvas`, `ink`, `body`, `hairline`, gradientes...), radios (`pill`, `xl`, `xxl`...), espaciados (base 4px, sección 96px). Cargar Inter y EB Garamond con `next/font`. — **se comprueba:** `npm run dev` levanta la app en local y se ve una página en blanco con el canvas `#f5f5f5` y las fuentes correctas aplicadas.

2. **Conexión a Supabase** — crear `lib/supabase.ts`: cliente de Supabase leyendo `SUPABASE_URL` y `SUPABASE_ANON_KEY` desde `.env` (nunca `service_role` en esta pieza). — **se comprueba:** una consulta de prueba (`select` sobre `leads`) desde una página del servidor devuelve los 3 leads sembrados en la fase 1.

3. **Layout raíz + navegación** — `app/layout.tsx` con la fuente aplicada globalmente y `top-nav` (siguiendo `design.md`): logo/nombre del CRM a la izquierda, enlaces a Dashboard / Leads / Oportunidades / Etiquetas. — **se comprueba:** al abrir la web se ve la barra de navegación y se puede navegar entre las 4 secciones (aunque estén vacías todavía).

4. **Etiquetas** (`app/etiquetas/page.tsx` + `components/GestionEtiquetas.tsx`) — listar el catálogo, crear etiqueta (nombre + color) y borrarla. Se hace primero porque Leads y Oportunidades la necesitan para probarse bien. — **se comprueba:** las 4 etiquetas sembradas aparecen; crear una nueva la añade a la lista; borrar una la quita también de los leads que la tenían (cascade de fase 1).

5. **Dashboard** (`app/page.tsx` + `components/Dashboard.tsx`) — tarjetas de métricas: nº total de leads, nº de oportunidades por fase, valor total del pipeline (suma de `valor` en oportunidades abiertas). — **se comprueba:** las cifras coinciden con los datos de prueba (3 leads; 1 oportunidad en contactado, 1 en propuesta, 1 en negociación; valor total 12.900 €).

6. **Lista de leads + filtros** (`app/leads/page.tsx` + `components/ListaLeads.tsx` + `components/FiltrosLeads.tsx`) — tabla con buscador (nombre/email), filtro por estado y filtro por etiqueta; botón para crear lead nuevo. — **se comprueba:** buscar "Marta" la encuentra; filtrar por estado "cualificado" muestra solo a Carlos; filtrar por etiqueta "newsletter" muestra a Marta y Laura.

7. **Ficha de lead** (`app/leads/[id]/page.tsx` + `components/FichaLead.tsx`) — datos del lead (editar nombre, email, teléfono, empresa, estado), sus etiquetas (añadir/quitar de las existentes), sus notas (listar + añadir) y sus oportunidades (listar). — **se comprueba:** abrir la ficha de Marta muestra su etiqueta "vip", su nota y su oportunidad; añadir una nota nueva aparece sin recargar manualmente la página (revalidación de Next.js).

8. **Pipeline de oportunidades** (`app/oportunidades/page.tsx` + `components/PipelineOportunidades.tsx` + `components/TarjetaOportunidad.tsx`) — tablero con una columna por fase, tarjeta por oportunidad (título, lead, valor, selector de fase), botón para crear oportunidad ligada a un lead. — **se comprueba:** cambiar la fase de "Auditoría anual" de negociación a ganada la mueve de columna y persiste en Supabase al recargar la página.

## Skills que usaremos

- `nextjs-app-router-patterns` — andamiaje, Server Components, Server Actions, estructura de carpetas.
- `vercel-react-best-practices` — rendimiento (evitar renders/fetches innecesarios).
- `frontend-design` — dirección visual siguiendo `design.md`.
- `copywriting` — textos de la interfaz (botones, mensajes vacíos, etiquetas de campo) en español de España.
- `supabase-postgres-best-practices` — consultas eficientes (índices ya creados en fase 1, evitar N+1).
- `find-skills` — si falta alguna capacidad (p. ej. un componente de tablero/kanban) antes de escribirla desde cero.

## Riesgos / dudas para el humano

- **Sin backend todavía:** en esta fase el frontend escribe directamente en Supabase con la clave pública `anon` (protegido solo por las políticas RLS de fase 1, que son deliberadamente abiertas). Cuando se construya el backend (fase 3), estas escrituras podrían migrarse a las rutas de API si se decide centralizar la lógica ahí — no es obligatorio, pero es una opción a valorar entonces.
- **Waldenburg es de pago:** se usa EB Garamond como sustituto, tal como indica `design.md` en "Known Gaps". Si más adelante se consigue la licencia de Waldenburg, es un cambio de una línea (la fuente en `next/font`).
- **Mover fase sin drag-and-drop:** se decide un selector simple en la tarjeta para esta v1 (ver "Decisiones de partida"). Si prefieres arrastrar-y-soltar desde el principio, dímelo y ajusto el paso 8 antes de implementar.
- Los datos de prueba de fase 1 (3 leads, 4 etiquetas, 3 oportunidades, 2 notas) se usan como referencia para comprobar cada paso; no se borran.

## Hecho cuando

Las 4 secciones (Dashboard, Leads con lista+ficha, Oportunidades con pipeline, Etiquetas) funcionan en `http://localhost:3000`, muestran y modifican los datos reales de Supabase (comprobado a mano: crear/editar/borrar en cada sección se refleja en la base de datos y en la interfaz), y toda la interfaz sigue `design.md` (colores, tipografía, pastillas, espaciado) en español de España.
