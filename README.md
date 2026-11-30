![Preview](/docs/assets/project-preview.png)

<div align="center">

# DevHub

### Red social exclusiva para desarrolladores

![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Express](https://img.shields.io/badge/express-%23000000.svg?style=for-the-badge&logo=express&logoColor=white)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![Sequelize](https://img.shields.io/badge/sequelize-%2352B0E7.svg?style=for-the-badge&logo=sequelize&logoColor=white)
![Postgres](https://img.shields.io/badge/postgres-%23316192.svg?style=for-the-badge&logo=postgresql&logoColor=white)
![Docker](https://img.shields.io/badge/docker-%230db7ed.svg?style=for-the-badge&logo=docker&logoColor=white)

[![CI](https://github.com/InakiCarcereny/DevHub/actions/workflows/ci.yml/badge.svg)](https://github.com/InakiCarcereny/DevHub/actions/workflows/ci.yml)

## Integrantes - Grupo N-4

Iñaki Carcereny · Valentín De Pascale · Joaquín Marcilese

[Tablero de Jira](https://inakicarcerenydev.atlassian.net/jira/software/projects/KAN/boards/1?filter=&groupBy=none)

</div>

---

## Descripción

**DevHub** es una red social para desarrolladores. Permite crear publicaciones (incluyendo posts de código con syntax highlighting), comentar, dar like, guardar posts, seguir usuarios y explorar por tags. La integración de perfil con la API de GitHub (repositorios, lenguajes más usados) está contemplada pero todavía no implementada, hoy el botón de "Iniciar con GitHub" es solo UI.

El proyecto es un **monorepo** con dos paquetes independientes:

- **`server`**: API REST en Express + Sequelize + PostgreSQL, escrita en TypeScript.
- **`client`**: aplicación en React + Vite + Tailwind CSS, escrita en TypeScript.

---

## Estructura del proyecto

```
DevHub/
├── .github/
│   └── workflows/
│       └── ci.yml         # Pipeline de CI (lint, typecheck, test, build)
├── .husky/                # Git hooks (pre-commit, commit-msg, etc.)
├── .vscode/               # Configuración del editor para el equipo
├── docs/                  # Documentación técnica (ver docs/README.md para el índice)
│   ├── README.md          # Índice de la documentación
│   ├── architecture.md    # Arquitectura, capas y diagramas de flujo
│   ├── api.md             # Qué endpoints existen y link a la colección de Postman
│   ├── assets/            # Imágenes referenciadas desde la documentación
│   └── testing/           # Convención para documentar casos de test
├── client/                # SPA de React + Vite
│   ├── .storybook/         # Configuración de Storybook
│   ├── public/             # Assets estáticos (favicon, OG image, manifest)
│   └── src/
│       ├── api/            # Cliente de Axios
│       ├── assets/         # Imágenes y estáticos usados por componentes
│       ├── components/     # Componentes de React reutilizables
│       ├── hooks/          # Custom hooks
│       ├── layouts/        # Layouts compartidos (MainLayout, sidebars)
│       ├── lib/            # Reservado (placeholder, sin uso todavía)
│       ├── pages/          # Páginas/vistas
│       ├── router/         # Definición de rutas (react-router-dom)
│       ├── schemas/        # Esquemas de validación (Zod)
│       ├── services/       # Funciones que llaman a la API
│       ├── stores/         # Estado global (Zustand)
│       ├── types/          # Tipos de TypeScript
│       └── utils/          # Funciones utilitarias
├── server/                 # API REST en Express
│   └── src/
│       ├── config/          # Configuración (conexión a DB, etc.)
│       ├── controllers/     # Lógica de cada endpoint
│       ├── data/            # Datos mockeados en memoria (ver docs/architecture.md)
│       ├── errors/          # Errores personalizados
│       ├── middlewares/     # Middlewares de Express
│       ├── models/          # Modelos de Sequelize
│       ├── routes/          # Definición de rutas
│       ├── schemas/         # Esquemas de validación (Zod)
│       ├── services/        # Lógica de negocio por recurso (auth, posts, tags), separada de los controllers
│       ├── tests/           # Tests del server
│       ├── types/           # Tipos de TypeScript
│       └── utils/           # Funciones utilitarias
├── .dockerignore
├── .editorconfig
├── .gitignore
├── .nvmrc
├── .prettierignore
├── .prettierrc.json
├── commitlint.config.cjs  # Reglas para mensajes de commit
├── docker-compose.yml     # Orquestación de contenedores (client + server + DB)
├── eslint.config.js       # Configuración de linting
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
└── README.md
```

---

## Cómo levantar el proyecto

### Requisitos previos

- [Node.js](https://nodejs.org/) v20 o superior
- [pnpm](https://pnpm.io/) v9 o superior (`npm install -g pnpm`)
- [PostgreSQL](https://www.postgresql.org/) corriendo localmente, o [Docker](https://www.docker.com/) y Docker Compose (opcional, para levantar todo containerizado)

### 1. Clonar el repositorio

```bash
git clone https://github.com/InakiCarcereny/DevHub
cd DevHub
```

### 2. Instalar dependencias

```bash
pnpm install
```

Esto instala las dependencias de `server`, `client` y de la raíz (ESLint, Prettier, commitlint, lint-staged) en un solo paso, y configura automáticamente los git hooks de Husky (script `prepare`).

### 3. Configurar variables de entorno

Cada paquete tiene su propio `.env`, a partir de su `.env.example`:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

Variables necesarias:

**`server/.env`**

| Variable                | Para qué sirve                                                                                                                                                                | Valor de ejemplo / cómo obtenerlo               |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `PORT`                  | Puerto en el que escucha el server de Express.                                                                                                                                | `3000`                                          |
| `DB_NAME`               | Nombre de la base de datos Postgres.                                                                                                                                          | `devhub_db`                                     |
| `DB_USER`               | Usuario de Postgres.                                                                                                                                                          | `postgres`                                      |
| `DB_PASSWORD`           | Contraseña del usuario de Postgres.                                                                                                                                           | Vacío si tu instancia local no tiene password.  |
| `DB_HOST`               | Host de Postgres.                                                                                                                                                             | `127.0.0.1`                                     |
| `DB_PORT`               | Puerto de Postgres.                                                                                                                                                           | `5432`                                          |
| `DB_DIALECT`            | Dialecto que usa Sequelize.                                                                                                                                                   | `postgres`                                      |
| `AUTH_SECRET`           | Pensada para Auth.js. **Todavía no está en uso**: el login/registro actual es mock (bcrypt + un "usuario actual" en memoria del lado del server), sin JWT ni sesiones reales. | —                                               |
| `CLOUDINARY_CLOUD_NAME` | Nombre de la cuenta de Cloudinary donde se suben imágenes.                                                                                                                    | Panel de Cloudinary → Dashboard → "Cloud name". |
| `CLOUDINARY_API_KEY`    | Credencial de API de Cloudinary.                                                                                                                                              | Panel de Cloudinary → Dashboard → "API Key".    |
| `CLOUDINARY_API_SECRET` | Secreto de API de Cloudinary. **No commitear nunca el valor real.**                                                                                                           | Panel de Cloudinary → Dashboard → "API Secret". |

**`client/.env`**

| Variable       | Para qué sirve                             | Valor de ejemplo / cómo obtenerlo |
| -------------- | ------------------------------------------ | --------------------------------- |
| `VITE_API_URL` | URL base de la API que consume el cliente. | `http://localhost:3000/api`       |

### 4. Levantar la base de datos

**Opción A — con Docker (recomendado):**

```bash
docker compose up -d db
```

**Opción B — Postgres instalado localmente:**

```bash
createdb devhub_db
```

Asegurate de que `server/.env` apunte correctamente a tu instancia.

### 5. Sincronizar los modelos

No hay migraciones manuales: al levantar el server, Sequelize sincroniza automáticamente todos los modelos definidos en `server/src/models/` contra la base de datos indicada en `.env`.

### 6. Levantar el proyecto en desarrollo

**Opción A — todo junto, en una sola terminal:**

```bash
pnpm dev
```

Levanta `server` (http://localhost:3000) y `client` (http://localhost:5173) en paralelo, con la salida de cada uno prefijada (`server dev:` / `client dev:`).

**Opción B — por separado, en dos terminales:**

```bash
# Terminal 1 - server (http://localhost:3000)
pnpm dev:server

# Terminal 2 - client (http://localhost:5173)
pnpm dev:client
```

Útil si querés reiniciar o filtrar los logs de uno de los dos sin afectar al otro.

### 7. Verificar que todo funciona

Antes de ponerte a cambiar código, corré la misma validación que corre en CI:

```bash
pnpm ci
```

Esto corre lint, typecheck (client y server) y los tests (ver [tabla de scripts](#scripts-disponibles)). Si falla acá, es un problema de entorno (versión de Node, dependencias, `.env`), no de tu código.

### 8. (Opcional) Levantar todo con Docker

Si preferís correr la app completa (server + client + Postgres) en contenedores:

```bash
docker compose up --build
```

- `client` queda expuesto en `http://localhost:5173` (servido con nginx)
- `server` en `http://localhost:3000`
- `db` (Postgres) en el puerto `5432`

---

## Build de producción

```bash
pnpm build:server   # compila TS a server/dist
pnpm build:client   # compila TS + build de Vite a client/dist
```

---

## Scripts disponibles

### Desarrollo

| Script                 | Qué hace                                                                 |
| ---------------------- | ------------------------------------------------------------------------ |
| `pnpm dev`             | Levanta `server` y `client` en paralelo.                                 |
| `pnpm dev:server`      | Levanta solo el `server` (`http://localhost:3000`).                      |
| `pnpm dev:client`      | Levanta solo el `client` (`http://localhost:5173`).                      |
| `pnpm build:server`    | Compila el `server` a `server/dist`.                                     |
| `pnpm build:client`    | Compila y empaqueta el `client` a `client/dist`.                         |
| `pnpm start:server`    | Sirve el build de producción del `server` (correr `build:server` antes). |
| `pnpm storybook`       | Levanta Storybook del `client`.                                          |
| `pnpm build-storybook` | Genera el build estático de Storybook.                                   |

### Calidad de código

| Script                  | Qué hace                                                            |
| ----------------------- | ------------------------------------------------------------------- |
| `pnpm lint`             | Corre ESLint sobre todo el repo.                                    |
| `pnpm lint:fix`         | Igual que `lint`, pero corrigiendo automáticamente lo que se pueda. |
| `pnpm format`           | Formatea el código con Prettier.                                    |
| `pnpm typecheck:client` | Corre el compilador de TypeScript del `client` sin emitir archivos. |
| `pnpm typecheck:server` | Corre el compilador de TypeScript del `server` sin emitir archivos. |

### Testing

| Script             | Qué hace                                     |
| ------------------ | -------------------------------------------- |
| `pnpm test:client` | Corre los tests del `client` (`vitest run`). |
| `pnpm test:server` | Corre los tests del `server` (`vitest run`). |

### Validación completa

| Script    | Qué hace                                                                                                                                                                                                                                              |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm ci` | `lint && typecheck:client && typecheck:server && test:client && test:server` — la misma secuencia que corre el workflow de CI ([`.github/workflows/ci.yml`](./.github/workflows/ci.yml)), pensada para fallar temprano. Correla antes de abrir un PR. |

---

## Flujo y metodología de trabajo

| Rama         | Descripción                                      |
| ------------ | ------------------------------------------------ |
| `main`       | Versión final de producción                      |
| `dev`        | Integración de todas las features                |
| `feature/*`  | Nuevas funcionalidades                           |
| `refactor/*` | Mejoras y reestructuración del código            |
| `docs/*`     | Cambios en documentación                         |
| `fix/*`      | Corrección de errores                            |
| `chore/*`    | Tareas de mantenimiento y configuración          |
| `test/*`     | Pruebas de código                                |
| `ci/*`       | Cambios relacionados con la integración continua |

### Del cambio al merge

1. **Cambio acotado** en una rama `feature/*` (o `fix/*`, `refactor/*`, etc.) desde `dev`.
2. **Validación local**: `pnpm ci` antes de pushear (ver [Scripts disponibles](#scripts-disponibles)).
3. **Pull Request** contra `dev`, con una descripción que se pueda revisar sin pedirle contexto al autor.
4. **CI automática**: el push/PR dispara el mismo chequeo (`lint`, `typecheck`, `test`) vía GitHub Actions ([`.github/workflows/ci.yml`](./.github/workflows/ci.yml)). Reusar los mismos comandos en local y en CI evita que algo pase en una máquina y falle en la otra.
5. **Merge** solo si CI pasa y el PR tiene revisión. `main` se reserva para versiones listas para desplegar.

---

## Convención de commits

El proyecto usa [Conventional Commits](https://www.conventionalcommits.org/), validado automáticamente con **commitlint** en cada commit (hook `commit-msg` de Husky).

| Prefijo     | Uso                                                   |
| ----------- | ----------------------------------------------------- |
| `feat:`     | Nueva funcionalidad                                   |
| `fix:`      | Corrección de bug                                     |
| `docs:`     | Cambios en documentación                              |
| `style:`    | Cambios de formato o estilo de código                 |
| `refactor:` | Reorganización de código                              |
| `chore:`    | Configuración, dependencias o tareas de mantenimiento |
| `test:`     | Agregado o modificación de pruebas                    |
| `ci:`       | Cambios relacionados con la integración continua      |

Además, el hook `pre-commit` corre `eslint --fix` y `prettier --write` sobre los archivos en stage (**lint-staged**).

```bash
pnpm lint        # lint de todo el repo
pnpm lint:fix     # lint con autofix
pnpm format       # formatea todo el repo con Prettier
```

---

## Tecnologías utilizadas

### Framework y lenguaje

- [Express](https://expressjs.com/)
- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [TypeScript](https://www.typescriptlang.org/)

### Estilos

- [Tailwind CSS](https://tailwindcss.com/)
- [class-variance-authority](https://cva.style/)
- [clsx](https://github.com/lukeed/clsx)
- [tailwind-merge](https://github.com/dcastil/tailwind-merge)

### Base de datos

- [PostgreSQL](https://www.postgresql.org/)
- [Sequelize](https://sequelize.org/)
- [pg](https://node-postgres.com/)

### Formularios y validación

- [React Hook Form](https://react-hook-form.com/)
- [Zod](https://zod.dev/)
- [@hookform/resolvers](https://github.com/react-hook-form/resolvers)

### Autenticación

- [Auth.js](https://authjs.dev/)
- [bcrypt](https://github.com/kelektiv/node.bcrypt.js)

### Estado

- [Zustand](https://zustand.docs.pmnd.rs/)

### Almacenamiento de archivos

- [Cloudinary](https://cloudinary.com/)

### Testing

- [Vitest](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/react)
- [jsdom](https://github.com/jsdom/jsdom)

### UI / Documentación de componentes

- [Storybook](https://storybook.js.org/)

### Calidad de código

- [ESLint](https://eslint.org/)
- [Prettier](https://prettier.io/)
- [Husky](https://typicode.github.io/husky/)
- [lint-staged](https://github.com/lint-staged/lint-staged)
- [Commitlint](https://commitlint.js.org/)

### Contenedores

- [Docker](https://www.docker.com/)

### Package manager

- [pnpm](https://pnpm.io/)

### Íconos

- [Lucide React](https://lucide.dev/)

### Notificaciones

- [Sileo](https://sileo.aaryan.design/)

### Deploy

- [Neon](https://neon.tech/)
- [Render](https://render.com/)
- [Vercel](https://vercel.com/)

---

## Más información

Este README cubre lo necesario para instalar, levantar y entender el proyecto a alto nivel. Para profundizar:

- [`docs/README.md`](./docs/README.md) — índice completo de la documentación.
- [`docs/architecture.md`](./docs/architecture.md) — cómo están organizadas las capas y cómo fluye una operación de punta a punta.
- [`docs/api.md`](./docs/api.md) — qué endpoints están implementados y link a la colección de Postman.
- [`docs/testing/`](./docs/testing/) — convención para documentar casos de test a medida que se escriban.

---

<div align="center">

Proyecto Final Integrador — UTN (Universidad Tecnológica Nacional)

</div>
