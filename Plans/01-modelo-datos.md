# Plan · Fase 1: Modelo de datos en Supabase

> Deriva de `Plans/00-plan-maestro.md` (sección 4 y 5, fase 1). Lo escribe la skill `crear-plan`; lo aprueba el humano antes de implementar con la skill `implementar`.

## Objetivo

Crear en Supabase las 5 tablas del CRM (`leads`, `etiquetas`, `lead_etiquetas`, `oportunidades`, `notas`) con sus tipos, relaciones, restricciones y seguridad (RLS), para que el frontend y el backend tengan una base de datos real sobre la que trabajar. El proyecto Supabase está vacío ahora mismo (0 tablas, comprobado con `list_tables`).

## Qué piezas toca

- [x] Base de datos (Supabase / Postgres)
- [ ] Frontend
- [ ] Backend
- [ ] Producción

## Pasos (pequeños y verificables)

1. **Tipos enumerados** — crear los tipos `estado_lead` (`nuevo`, `cualificado`, `descartado`) y `fase_oportunidad` (`contactado`, `propuesta`, `negociacion`, `ganada`, `perdida`), para que esos campos solo acepten valores válidos. — **se comprueba:** consulta a `pg_type` o intento de insertar un valor inválido y que falle.

2. **Tabla `etiquetas`** — `id` (uuid, PK), `nombre` (texto, obligatorio, único), `color` (texto). Es el catálogo, sin dependencias de otras tablas. — **se comprueba:** `list_tables` la muestra; insertar una etiqueta de prueba funciona.

3. **Tabla `leads`** — `id` (uuid, PK), `nombre` (obligatorio), `email`, `telefono`, `empresa`, `estado` (tipo `estado_lead`, por defecto `nuevo`), `origen`, `created_at` (por defecto ahora). — **se comprueba:** insertar un lead de prueba y leerlo.

4. **Tabla puente `lead_etiquetas`** — `lead_id` (FK a `leads`, borrado en cascada), `etiqueta_id` (FK a `etiquetas`, borrado en cascada), clave primaria compuesta por ambos. Con índice en cada FK (evita lecturas lentas al buscar por lead o por etiqueta). — **se comprueba:** asociar el lead y la etiqueta de prueba; borrar el lead y confirmar que la fila puente desaparece sola.

5. **Tabla `oportunidades`** — `id` (uuid, PK), `lead_id` (FK a `leads`, borrado en cascada, con índice), `titulo` (obligatorio), `valor` (numérico, ≥ 0), `fase` (tipo `fase_oportunidad`, por defecto `contactado`), `cierre_estimado` (fecha), `created_at`. — **se comprueba:** crear una oportunidad para el lead de prueba y cambiarla de fase.

6. **Tabla `notas`** — `id` (uuid, PK), `lead_id` (FK a `leads`, borrado en cascada, con índice), `texto` (obligatorio), `created_at`. — **se comprueba:** añadir una nota al lead de prueba y leerla.

7. **Seguridad (RLS)** — activar Row Level Security en las 5 tablas, con políticas públicas de lectura y escritura para la clave `anon`: cualquier petición con esa clave puede leer, insertar, actualizar y borrar en las 5 tablas. Así el frontend de la fase 2 (`02-frontend.md`) podrá leer y escribir datos reales desde el principio, sin depender de que el backend (fase 3) esté construido. — **se comprueba:** `get_advisors` (tipo `security`) no marca ninguna tabla sin RLS; una consulta con la clave pública (`anon`) puede leer e insertar en las 5 tablas.

8. **Datos de ejemplo (seed)** — insertar unos pocos registros de prueba que cubran las 5 tablas y sus relaciones, para poder ver que todo funciona al construir el frontend: 2-3 leads (con distintos `estado`), 3-4 etiquetas, algunas relaciones `lead_etiquetas`, 2-3 oportunidades (con distinta `fase`) y un par de notas. Se insertan con `service_role` (paso 7 impide usar `anon`). — **se comprueba:** `list_tables` muestra las 5 tablas con filas; una consulta de un lead trae sus etiquetas, oportunidades y notas correctamente relacionadas.

## Skills que usaremos

- `supabase-postgres-best-practices` — tipos de dato, claves primarias, constraints, índices en claves foráneas, RLS.
- MCP `supabase` (ya conectado) — para ejecutar el SQL y verificar con `list_tables` / `get_advisors`.

## Riesgos / dudas para el humano

- **Decidido — riesgo aceptado:** RLS activado pero con políticas públicas de lectura/escritura para `anon` (ver paso 7). Como la clave `anon` va en el código del navegador (es pública por diseño), en la práctica cualquiera que conozca la URL del proyecto Supabase podría leer, modificar o borrar datos de las 5 tablas — no hay protección por usuario porque todavía no hay login. Es una decisión razonable para esta v1 sin usuarios y sin datos sensibles reales; cuando llegue el login (v2, `00-plan-maestro.md` sección 7) habrá que sustituir estas políticas por otras restringidas por usuario/rol.
- Las fases del pipeline y los estados del lead se dejan tal cual figuran en el plan maestro (aún abiertos ahí); si cambian antes de implementar, este plan hay que ajustarlo.

## Hecho cuando

Las 5 tablas existen en Supabase con sus columnas, tipos, relaciones (FK) y RLS activo, comprobado con `list_tables` (verbose) y `get_advisors`, y con unos pocos datos de ejemplo (seed) que demuestran las relaciones entre tablas.
