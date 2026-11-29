# API

La documentación completa de cada endpoint (parámetros, body, ejemplos de respuesta, errores) se mantiene en Postman, no acá, para no duplicar y desactualizar dos fuentes:

📎 **Colección de Postman:** <PEGAR_LINK_DEL_WORKSPACE_O_COLECCIÓN_ACÁ>

Este archivo es solo un mapa de qué existe y en qué estado, para no tener que entrar a Postman para saber si algo está implementado.

## Implementado

Base: `/api/v1`

### Usuarios y perfiles (`/users`)

| Método | Path                              | Qué hace                                                                                                                   |
| ------ | --------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| GET    | `/users`                          | Lista paginada de usuarios (`page`, `limit`, `sortBy`, `order`).                                                           |
| GET    | `/users/me`                       | Perfil del usuario actual.                                                                                                 |
| PATCH  | `/users/me`                       | Edita el perfil actual (`avatarUrl`, `bio`, `coverUrl`, `location`, `website`). No persiste en DB — ver `architecture.md`. |
| GET    | `/users/suggested`                | Usuarios sugeridos (no seguidos todavía) para el sidebar.                                                                  |
| GET    | `/users/search`                   | Búsqueda por username/bio (`q`, `limit`).                                                                                  |
| GET    | `/users/:id`                      | Perfil público de un usuario (acepta id o username).                                                                       |
| GET    | `/users/:id/followers`            | Lista de seguidores.                                                                                                       |
| GET    | `/users/:id/following`            | Lista de usuarios seguidos.                                                                                                |
| POST   | `/users/:id/follow`               | Sigue a un usuario (mock, en memoria).                                                                                     |
| DELETE | `/users/:id/follow`               | Deja de seguir a un usuario.                                                                                               |
| DELETE | `/users/me/followers/:followerId` | Elimina un seguidor propio.                                                                                                |

## Pendiente

- **Autenticación** (`/auth` — login, registro, sesión): Epic en curso, ver Jira.
- **Posts** (`/posts` — crear, listar/feed, editar, likes, compartidos): Epic sin empezar.
- **Comentarios, tags, bookmarks**: esquema de Sequelize ya definido (ver `architecture.md`), sin endpoints todavía.

> Esta sección se actualiza a mano a medida que se cierran los Epics correspondientes — el detalle real de cada endpoint nuevo va a Postman, no acá.
