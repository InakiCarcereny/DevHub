# Arquitectura

> Documentación técnica: pensada para quien necesita entender cómo está armado el sistema para poder modificarlo. Para el contrato de cada endpoint, ver [`api.md`](./api.md).

## Vista general

DevHub es un **monorepo** con dos paquetes independientes que se comunican por HTTP:

- **`client`**: SPA de React + Vite + TypeScript. No hay SSR; todo el ruteo (`react-router-dom`) y el fetching de datos pasan por el navegador.
- **`server`**: API REST en Express + TypeScript, con Sequelize como ORM hacia PostgreSQL.

Este es un **prototipo navegable para la materia**, no la versión funcional completa: todos los endpoints responden sobre **datos mockeados en memoria** (`server/src/data/*`), no contra la base real. El esquema de Sequelize (`server/src/models/`) ya está modelado y se sincroniza automáticamente contra Postgres al levantar el server, pero los controllers todavía no lo consultan, queda listo para cuando se conecte la persistencia real.

Un detalle importante del mock: algunas escrituras sí mutan los arrays en memoria durante la sesión del server (crear un post, comentar, guardar/sacar un bookmark, registrarse), así que esos cambios se ven reflejados mientras el server sigue corriendo, se pierden recién al reiniciarlo. Otras ("dar like", "repostear") solo cambian el estado optimista del lado del cliente y no tocan nada en el server. El detalle de qué mutacion es real y cuál es puro UI está en la sección [Qué persiste y qué no](#qué-persiste-dentro-de-la-sesión-y-qué-no) más abajo.

```mermaid
flowchart TB
    subgraph Cliente["Navegador"]
        UI["Páginas y componentes de React<br/>(client/src/pages, components)"]
        STORE["Estado global<br/>(client/src/stores — Zustand)"]
        SVC["Servicios<br/>(client/src/services)"]
    end

    subgraph Servidor["API Express"]
        ROUTES["Rutas<br/>(server/src/routes)"]
        CTRL["Controllers<br/>(server/src/controllers)"]
        VALID["Validación<br/>(server/src/schemas — Zod)"]
        MOCK["Datos mock en memoria<br/>(server/src/data)"]
        MODELS["Modelos Sequelize<br/>(server/src/models)"]
    end

    DB[("PostgreSQL")]

    UI --> STORE
    UI -->|"axios"| SVC
    SVC -->|"HTTP"| ROUTES
    ROUTES --> CTRL
    CTRL --> VALID
    CTRL -->|"hoy"| MOCK
    CTRL -.->|"pendiente"| MODELS
    MODELS -->|"sync automático"| DB
```

## Capas

| Capa                  | Carpeta                                       | Responsabilidad                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --------------------- | --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Páginas y componentes | `client/src/pages/`, `client/src/components/` | UI de React. Las páginas orquestan data-fetching y estado; los componentes son reutilizables.                                                                                                                                                                                                                                                                                                                                                                    |
| Router                | `client/src/router/`                          | Rutas con `react-router-dom` (`createBrowserRouter`): `/` es la landing pública, `GuestRoute` protege `/login` y `/register` (redirige a `/home` si ya estás logueado) y `ProtectedRoute` protege el resto (`/home`, `/explore`, `/bookmarks`, `/profile`, `/posts/:id`, etc.), redirigiendo a `/login` si no.                                                                                                                                                   |
| Estado global         | `client/src/stores/`                          | Stores de Zustand: `auth-store` (solo `isAuthenticated`, persistido en `localStorage`), `user-store` (el perfil del usuario actual, hidratado desde `/users/me` por `UserHydrator` en `MainLayout`) y `modal-store` (modales compartidos). `auth-store` es la única fuente para saber si hay sesión; `user-store` es la única fuente para los datos del usuario — no se duplican.                                                                                |
| Servicios             | `client/src/services/`                        | Funciones por recurso (`auth`, `users`, `posts`, `tags`, `bookmarks`, `comments`) que llaman a la API vía `client/src/api/client.ts` (Axios) y devuelven datos tipados. Las mutaciones devuelven `ActionResult` (`{ error?, success? }`) en vez de tirar excepciones; `extractErrorMessage`/`ActionResult` están centralizados en `client/src/services/api-result.ts`. `client/src/api/` quedó reducido al wrapper de Axios — todo lo demás vive en `services/`. |
| Validación (frontend) | `client/src/schemas/`                         | Esquemas de Zod usados con `react-hook-form` en los formularios.                                                                                                                                                                                                                                                                                                                                                                                                 |
| Rutas (backend)       | `server/src/routes/`                          | Mapeo de método + path a un controller. Un archivo por recurso (`auth.ts`, `users.ts`, `posts.ts`, `tags.ts`, `bookmarks.ts`, `comments.ts`).                                                                                                                                                                                                                                                                                                                    |
| Controllers           | `server/src/controllers/`                     | Reciben el request, validan y arman la respuesta. Hoy leen/escriben sobre `data/`, no sobre `models/`. Todos los errores responden con el mismo shape `{ error: string }`.                                                                                                                                                                                                                                                                                       |
| Validación (backend)  | `server/src/schemas/`                         | Esquemas de Zod para `auth`, `bookmark`, `comment` y `profile`. Posts no tiene schema propio (la validación de `title`/`content` está inline en el controller); tags no necesita, es solo lectura.                                                                                                                                                                                                                                                               |
| Datos mock            | `server/src/data/`                            | Arrays en memoria por entidad (`auth`, `users`, `posts`, `tags`, `bookmarks`, `comments`). Lo que se "escribe" ahí vive solo durante la sesión del server, se pierde al reiniciar.                                                                                                                                                                                                                                                                               |
| Modelos (Sequelize)   | `server/src/models/`                          | Esquema real de las tablas y sus relaciones. Se sincroniza contra Postgres al arrancar, pero todavía no es la fuente de datos de los endpoints.                                                                                                                                                                                                                                                                                                                  |
| Paginación compartida | `server/src/utils/pagination.ts`              | `toPositiveInt`, `DEFAULT_LIMIT` y `MAX_LIMIT`, usados por `bookmarks` y `comments` .                                                                                                                                                                                                                                                                                                                                                                            |

## Patrón de "usuario actual" (sin sesiones reales)

No hay JWT ni cookies de sesión. `server/src/data/users.ts` expone una variable mutable a nivel de módulo:

```ts
export let CURRENT_USER_ID = "u1";

export function setCurrentSessionUser(id: string): void {
  CURRENT_USER_ID = id;
}
```

`login`/`register` (en `services/auth.ts`) llaman a `setCurrentSessionUser` con el id del usuario autenticado; `logout` la resetea a `"u1"` (el usuario default), no a `null`. Todo endpoint que necesita "el usuario actual" (`/users/me`, crear un post, comentar, bookmarkear) lee ese mismo `CURRENT_USER_ID`. Esto es exactamente lo que hace posible el prototipo sin backend de auth real, pero también significa que **toda la "sesión" vive en memoria del proceso del server** — se comparte entre todas las pestañas/usuarios que le pegan a ese mismo server, y se resetea al reiniciarlo.

## Modelo de datos (entidades definidas en Sequelize)

- `User`, `Profile` — cuenta y datos de perfil (bio, ubicación, avatar, portada). **Implementado**: login/registro mock (bcrypt + `CURRENT_USER_ID`), editar perfil, seguir/dejar de seguir, buscar usuarios.
- `Account` — vínculos de autenticación pensados para OAuth/credenciales reales. **Sin implementar**: el botón de "Iniciar con GitHub" es solo UI.
- `Post`, `Tag`, `UserTagFollow` — publicaciones y su relación con tags. **Implementado**: feed, crear post (article/snippet/question), like, explorar por tag/usuario.
- `PostLike` — **Implementado** (mock, en `post.viewer.liked`). `PostShare` — **no implementado**: no hay endpoint de repost; `toggleRepost` del lado del cliente es un no-op total (solo cambia el ícono, ver [Qué persiste y qué no](#qué-persiste-dentro-de-la-sesión-y-qué-no)), y `GET /posts/author/:handle/reposts` solo lee reposts seedeados a mano en el mock, no hay forma de crear uno nuevo.
- `Bookmark` — **Implementado**, con persistencia real dentro de la sesión.
- `Comment` — **Implementado** (crear, listar, editar, borrar, con respuesta anidada vía `idParent`).

### Diagrama entidad-relación

![Diagrama entidad-relación de DevHub](../docs/assets/er-diagram.png)

> Generado a partir de los modelos reales (`server/src/models/`). `tags` y `user_tag_follows` aparecen sueltos porque esa asociación no está declarada en Sequelize, y no existe ninguna tabla que vincule `posts` con `tags`(pendiente).

## Qué persiste dentro de la sesión, y qué no

Nada de esto sobrevive un restart del server (son arrays en memoria). La distinción es otra: dentro de la misma sesión, qué mutación queda y cuál se pierde apenas termina el request.

| Acción                                       | ¿Persiste en la sesión? | Detalle                                                                                                                                                    |
| -------------------------------------------- | :---------------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Crear post                                   |           Sí            | `mockPosts.unshift(...)` — queda visible en el feed para cualquiera el resto de la sesión.                                                                 |
| Crear comentario                             |           Sí            | `comments.push(...)`.                                                                                                                                      |
| Registrarse                                  |           Sí            | `mockUsers.push(...)` + `mockCredentials.push(...)`.                                                                                                       |
| Editar perfil (`PATCH /users/me`)            |           Sí            | `Object.assign` sobre el registro encontrado en `mockUsers` (es una referencia real).                                                                      |
| Guardar / sacar un bookmark                  |           Sí            | Muta `bookmarks` (`unshift`/`splice`) y sincroniza `viewer.bookmarked` en el post original dentro de `mockPosts`.                                          |
| Seguir / dejar de seguir / sacar un seguidor |           Sí            | `mockFollows.push(...)` / `mockFollows.splice(...)`.                                                                                                       |
| Dar / sacar un like                          |           Sí            | `addLike`/`removeLike` mutan `likesCount` y `viewer.liked` directo sobre el post real en `mockPosts` (`getPostById` devuelve la referencia, no una copia). |
| Repostear                                    |     No — no existe      | No hay endpoint. `toggleRepost` del lado del cliente es puramente optimista en el ícono; no hay ninguna mutación, ni request, del lado del server.         |

> Todas las mutaciones de arriba, salvo repostear, apuntan a `server/src/data/*`. El esquema de Sequelize (`server/src/models/`) está definido pero ningún controller lo consulta todavía.

## Flujo de ejemplo: editar el perfil propio

Para ilustrar cómo atraviesa las capas una operación ya implementada:

```mermaid
sequenceDiagram
    participant U as Usuario (EditProfileModal)
    participant Z as Zod (zodResolver)
    participant S as updateProfile (service, axios)
    participant R as PATCH /api/v1/users/me
    participant V as editProfileSchema (Zod, server)
    participant C as updateMe (controller)
    participant M as mockUsers (memoria)

    U->>Z: submit del form (react-hook-form)
    Z-->>U: datos válidos o errores de campo
    U->>S: llama al service con los datos
    S->>R: PATCH con el body
    R->>C: delega al controller
    C->>V: valida el body
    V-->>C: datos parseados o 400
    C->>M: Object.assign sobre el registro real del usuario actual (sí persiste en la sesión)
    C-->>S: perfil actualizado, o { error } si algo falla
    S-->>U: ActionResult — la UI se actualiza (modal cierra, Profile refetchea)
```

## Autenticación

Login y registro son reales en el sentido de que validan credenciales y arman una sesión en memoria:

- `server/src/services/auth.ts`: `login` busca el usuario por email, compara el hash con `bcrypt`, y si matchea llama a `setCurrentSessionUser`. `register` crea el usuario y sus credenciales en los arrays mock y lo loguea automáticamente. `logout` resetea `CURRENT_USER_ID` a `"u1"`.
- No hay JWT, cookies de sesión, ni Auth.js conectado (la variable `AUTH_SECRET` del `.env` todavía no se usa en ningún lado).
- Del lado del cliente, `auth-store` (Zustand, persistido en `localStorage`) guarda únicamente `isAuthenticated`; los datos del usuario logueado se obtienen aparte, vía `user-store` + `UserHydrator` pegándole a `/users/me`.
- `GuestRoute` redirige a `/home` si ya estás autenticado y entrás a `/login` o `/register`; `ProtectedRoute` redirige a `/login` si no lo estás. `/` es la landing pública, fuera de ambos guards.
