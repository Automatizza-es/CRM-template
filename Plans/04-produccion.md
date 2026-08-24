# Plan · Fase 4: Producción

> Deriva de `Plans/00-plan-maestro.md` (sección 5, fase 4). Lo escribe la skill `crear-plan`; lo aprueba el humano antes de implementar con la skill `implementar`.

## Objetivo

Publicar el CRM en internet: subir el código a tu repositorio de GitHub (**https://github.com/evamartin1240/CRM-WP**, ya creado) y conectarlo a Vercel para que quede accesible por un enlace público, usando la base de datos real de Supabase.

## Qué piezas toca

- [ ] Base de datos (Supabase / Postgres) — no se toca, solo se conecta en remoto
- [ ] Frontend — no se toca
- [ ] Backend — no se toca
- [x] Producción

## Cómo está el terreno ahora mismo

- El proyecto **todavía no es un repositorio git local** (no hay carpeta `.git`).
- Tu repo de GitHub ya existe (vacío): `https://github.com/evamartin1240/CRM-WP`.
- No hay CLI ni conector (MCP) de GitHub ni de Vercel conectados en este entorno — solo `git` a pelo. Eso significa que **subir el código** y **crear el proyecto en Vercel** son los dos puntos donde necesito tu intervención directa (tu sesión de GitHub / tu cuenta de Vercel), no los puedo hacer yo solo de principio a fin.
- `.env` (tus claves reales) nunca se sube — ya está en `.gitignore`. Vercel necesita esas mismas claves, pero puestas a mano en su propio panel (paso 3).

## Pasos (pequeños y verificables)

1. **Preparar el repositorio local** — `git init`, revisar que `.gitignore` excluye `node_modules/`, `.next/`, `.env`; primer commit con todo el código (fases 1-3). — **se comprueba:** `git status` no lista `.env` ni `node_modules/`; `git log` muestra el primer commit.

2. **Conectar con tu GitHub y subir el código** — añadir `https://github.com/evamartin1240/CRM-WP` como remoto (`origin`) y hacer `git push`. **Aquí es probable que tengas que autenticarte tú** (Git te pedirá usuario/contraseña o abrirá el navegador para iniciar sesión en GitHub — te aviso en el momento y te guío). — **se comprueba:** el código aparece en `github.com/evamartin1240/CRM-WP` (lo compruebo y te enseño el enlace).

3. **Crear el proyecto en Vercel y configurar las variables de entorno** — esta parte la haces tú en [vercel.com](https://vercel.com) (Import Git Repository → eliges `CRM-WP`) porque requiere tu cuenta; yo te doy el paso a paso exacto y los dos valores a pegar como variables de entorno: `SUPABASE_URL` y `SUPABASE_ANON_KEY` (los mismos de tu `.env`, te los recuerdo en el momento). — **se comprueba:** el proyecto aparece en tu panel de Vercel con esas dos variables configuradas.

4. **Desplegar y verificar** — Vercel construye y publica automáticamente al importar el repo. Abro la URL pública que te da Vercel y compruebo que las 4 secciones cargan datos reales de Supabase (igual que en local). — **se comprueba:** la URL pública muestra el Dashboard con los leads/oportunidades reales, y crear un lead de prueba ahí lo guarda en la misma base de datos de Supabase.

## Skills que usaremos

- Ninguna skill de dominio específica; se sigue `docs/conectores.md` para la parte de GitHub y las guías propias de Vercel para la importación del proyecto.

## Riesgos / dudas para el humano

- **Vas a tener que iniciar sesión tú** en GitHub (paso 2, si git lo pide) y en Vercel (paso 3) — son tus cuentas, no puedo hacerlo por ti. Te aviso exactamente cuándo y qué pulsar.
- **Las claves de Supabase se van a pegar en el panel de Vercel** (paso 3): es el sitio correcto (nunca en el código ni en el chat), pero es importante que seas tú quien las pegue, para no tener que compartirlas por el chat. Te digo el nombre exacto de cada variable; el valor lo copias de tu `.env`.
- **RLS pública sigue activa** (decisión de la fase 1): en cuanto el CRM esté en internet, cualquiera con el enlace podrá leer y escribir en las 5 tablas, igual que en local. Sigue siendo una decisión razonable sin login (v2), pero ahora ya no es "solo en tu ordenador" — es un dato a tener en cuenta.

## Hecho cuando

El código está en `github.com/evamartin1240/CRM-WP`, el proyecto está desplegado en Vercel con las variables de entorno correctas, y la URL pública funciona igual que en local: las 4 secciones cargan y guardan datos reales en Supabase.
