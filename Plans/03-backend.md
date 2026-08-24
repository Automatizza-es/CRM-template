# Plan · Fase 3: Backend

> Deriva de `Plans/00-plan-maestro.md` (sección 5, fase 3). Lo escribe la skill `crear-plan`; lo aprueba el humano antes de implementar con la skill `implementar`.

## Objetivo

Construir las rutas de API en `app/api/` (leads, etiquetas, oportunidades, notas y métricas), tal como describe `app/api/README.md`. **Decisión ya tomada con el humano:** estas rutas se crean **en paralelo** al frontend existente — no se toca ni se migra ninguna pantalla de la fase 2. Sirven como una capa adicional reutilizable (por ejemplo, para una futura app móvil u otra integración) y como el sitio "correcto" donde vivirá la lógica de negocio cuando en el futuro se centralice ahí.

## Qué piezas toca

- [ ] Base de datos (Supabase / Postgres) — ya hecha, solo se consulta
- [ ] Frontend — no se toca en esta fase
- [x] Backend
- [ ] Producción

## Decisiones de partida

- **Conexión:** las rutas reutilizan `lib/supabase.ts` (la misma clave pública `anon` que ya usa el frontend). No se introduce la clave `service_role` en esta fase: como el RLS de la fase 1 ya es público (lectura/escritura abiertas), no aporta nada todavía y evita manejar un secreto más sensible sin necesidad real. Cuando llegue el login (v2), ahí sí tendrá sentido que el backend use `service_role` con su propia lógica de permisos.
- **Formato:** todas las rutas devuelven JSON. Los errores llevan un código HTTP claro y un mensaje en español (`{ "error": "..." }`).
- **Comprobación:** como estas rutas no tienen pantalla propia (el frontend no las usa todavía), cada paso se comprueba con peticiones `curl` que yo mismo ejecuto y te enseño, no abriendo el navegador. Si quieres, también puedes probarlas tú con curl o Postman.

## Pasos (pequeños y verificables)

1. **Leads** — `app/api/leads/route.ts`: `GET` (listar, con `?q=`, `?estado=`, `?etiqueta=` para buscar/filtrar) y `POST` (crear). `app/api/leads/[id]/route.ts`: `GET` (ver uno), `PATCH` (editar datos o estado). `app/api/leads/[id]/etiquetas/route.ts`: `POST` (añadir etiqueta) y `DELETE` (quitar etiqueta, por `?etiquetaId=`). — **se comprueba:** crear un lead por `POST`, verlo con `GET /api/leads/[id]`, filtrar por estado con `GET /api/leads?estado=cualificado` y comprobar que el resultado coincide con lo que ya se ve en `/leads` del frontend.

2. **Etiquetas** — `app/api/etiquetas/route.ts`: `GET` (listar) y `POST` (crear). — **se comprueba:** crear una etiqueta por `POST` y verla aparecer tanto en `GET /api/etiquetas` como en la pantalla `/etiquetas` del frontend (misma base de datos).

3. **Oportunidades** — `app/api/oportunidades/route.ts`: `GET` (listar) y `POST` (crear, ligada a un lead). `app/api/oportunidades/[id]/route.ts`: `PATCH` (cambiar fase y/o valor). — **se comprueba:** cambiar la fase de una oportunidad por `PATCH` y comprobar que se mueve de columna en el pipeline (`/oportunidades`) al recargar.

4. **Notas** — `app/api/notas/route.ts`: `GET` (listar las notas de un lead, por `?leadId=`) y `POST` (añadir una nota). — **se comprueba:** añadir una nota por `POST` y verla aparecer en la ficha del lead (`/leads/[id]`) del frontend.

5. **Métricas** — `app/api/metricas/route.ts`: `GET` con los mismos números que ya calcula el Dashboard: leads totales, valor del pipeline, y las etapas de los dos embudos (oportunidades por fase y leads por estado). — **se comprueba:** los números que devuelve la API coinciden exactamente con los que muestra `/` (Dashboard).

6. **Validación y errores consistentes** — cada ruta valida los campos obligatorios antes de tocar la base de datos y devuelve códigos HTTP claros: `400` si faltan datos o son inválidos, `404` si el recurso no existe, `500` si falla la base de datos — siempre con un mensaje en español. — **se comprueba:** pedir `GET /api/leads/un-id-que-no-existe` devuelve `404`; crear un lead con `POST` sin `nombre` devuelve `400` con un mensaje claro.

## Skills que usaremos

- `nextjs-app-router-patterns` — cómo se estructuran los Route Handlers (`route.ts`) en `app/api/`.
- `supabase-postgres-best-practices` — consultas eficientes, reutilizando los índices ya creados en fase 1.
- `vercel-react-best-practices` — no aplica de forma directa (no hay UI en esta fase), se revisa igualmente por si hay algo relevante a rutas de servidor.

## Riesgos / dudas para el humano

- **Ninguna pantalla se conecta a esta API todavía.** Es intencional (fase 2 ya funciona hablando directo con Supabase). Si en el futuro quieres centralizar la lógica aquí, sería una fase aparte que sí tocaría el frontend.
- **Clave `anon` vs `service_role`:** de momento la API usa la misma clave pública que el frontend (ver "Decisiones de partida"). Si prefieres que el backend use `service_role` desde ya (por ejemplo, para poder limitar en el futuro lo que el `anon` puede hacer y dejar que solo esta API tenga permisos completos), dímelo y lo ajusto antes de implementar.

## Hecho cuando

Las 5 rutas (`leads`, `etiquetas`, `oportunidades`, `notas`, `metricas`) responden correctamente por `curl` — devuelven y modifican los datos reales de Supabase, con los códigos de error esperados — y los cambios hechos por la API se reflejan en el frontend de la fase 2 al recargar (misma base de datos).
