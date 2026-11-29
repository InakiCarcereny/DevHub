# Arquitectura

> Documentación técnica: pensada para quien necesita entender cómo está armado el sistema para poder modificarlo. Para el contrato de cada endpoint, ver la colección de Postman referenciada en [`api.md`](./api.md).

## Vista general

DevHub es un **monorepo** con dos paquetes independientes que se comunican por HTTP:

- **`client`**: SPA de React + Vite + TypeScript. No hay SSR; todo el ruteo (`react-router-dom`) y el fetching de datos pasan por el navegador.
- **`server`**: API REST en Express + TypeScript, con Sequelize como ORM hacia PostgreSQL.

Este es un **prototipo navegable para la materia**, no la versión funcional completa: la mayoría de los endpoints responden sobre **datos mockeados en memoria** (`server/src/data/*`), no contra la base real. El esquema de Sequelize (`server/src/models/`) ya está modelado y se sincroniza automáticamente contra Postgres al levantar el server, pero los controllers todavía no lo consultan — queda listo para cuando se conecte la persistencia real.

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

| Capa                  | Carpeta                                       | Responsabilidad                                                                                                                                                  |
| --------------------- | --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Páginas y componentes | `client/src/pages/`, `client/src/components/` | UI de React. Las páginas orquestan data-fetching y estado; los componentes son reutilizables.                                                                    |
| Router                | `client/src/router/`                          | Definición de rutas con `react-router-dom` (`createBrowserRouter`), incluido `ProtectedRoute`.                                                                   |
| Estado global         | `client/src/stores/`                          | Stores de Zustand (`user-store`, `modal-store`): solo lo que necesitan widgets compartidos (header, modales), no estado de página.                               |
| Servicios             | `client/src/services/`                        | Funciones que llaman a la API vía el cliente de `client/src/api/client.ts` (Axios) y devuelven datos tipados.                                                    |
| Validación (frontend) | `client/src/schemas/`                         | Esquemas de Zod usados con `react-hook-form` en los formularios.                                                                                                 |
| Rutas (backend)       | `server/src/routes/`                          | Mapeo de método + path a un controller. Un archivo por recurso (`users.routes.ts`).                                                                              |
| Controllers           | `server/src/controllers/`                     | Reciben el request, validan y arman la respuesta. Hoy leen/escriben sobre `data/`, no sobre `models/`.                                                           |
| Validación (backend)  | `server/src/schemas/`                         | Esquemas de Zod que definen el contrato de entrada de cada endpoint.                                                                                             |
| Datos mock            | `server/src/data/`                            | Arrays en memoria por entidad. Lo que se "escribe" ahí vive solo durante la sesión del server — se pierde al reiniciar, a propósito (ver PDF de requerimientos). |
| Modelos (Sequelize)   | `server/src/models/`                          | Esquema real de las tablas y sus relaciones. Se sincroniza contra Postgres al arrancar, pero todavía no es la fuente de datos de los endpoints.                  |

## Modelo de datos (entidades definidas en Sequelize)

- `User`, `Profile` — cuenta y datos de perfil (bio, ubicación, avatar, portada).
- `Account` — vínculos de autenticación (pensado para OAuth/credenciales, aún sin implementar).
- `Post`, `Tag`, `UserTagFollow` — publicaciones y su relación con tags.
- `PostLike`, `PostShare`, `Bookmark` — interacciones del usuario sobre un post.
- `Comment`, `CommentLike` — comentarios, con soporte de respuesta anidada (`idParent`).

De estas, solo `User`/`Profile` tienen su contraparte mockeada y expuesta por la API (`server/src/data/mockUsers.ts`); el resto son esquema listo pero sin endpoints todavía.

## Flujo de ejemplo: editar el perfil propio

Para ilustrar cómo atraviesa las capas una operación ya implementada:

```mermaid
sequenceDiagram
    participant U as Usuario (EditProfileModal)
    participant Z as Zod (zodResolver)
    participant S as updateMyProfile (service, axios)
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
    C->>M: Object.assign sobre el usuario actual (no persiste)
    C-->>S: UserProfileDto actualizado
    S-->>U: la UI se actualiza (modal cierra, Profile refetchea)
```

## Autenticación

Todavía no está implementada. `ProtectedRoute` existe en el router pero con `isAuthenticated` fijo en `false`, así que hoy ninguna ruta protegida es navegable sin tocar el código a mano. La implementación real (login, registro, sesión) es el alcance del Epic "Autenticación" — ver el board de Jira para el estado de cada tarea.
