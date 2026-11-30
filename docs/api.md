# API

📎 **Colección de Postman:** [`docs/postman/DevHub.postman_collection.json`](./postman/DevHub.postman_collection.json) — importarla en Postman para tener cada request armado con ejemplos de body y query params.

Este archivo es la referencia de contrato: qué recibe, qué devuelve y qué errores da cada endpoint implementado. Todos corren sobre datos mockeados en memoria (ver [`architecture.md`](./architecture.md)), y **todos los errores responden `{ "error": "mensaje" }`** con el status code correspondiente.

Base: `/api/v1`

## Health check

| Método | Path      | Qué hace                                                                                                             |
| ------ | --------- | -------------------------------------------------------------------------------------------------------------------- |
| GET    | `/health` | Chequeo simple de que el server está levantado (`{ "message": "ok" }`). Vive fuera de `/api/v1`, directo en la raíz. |

## Autenticación (`/auth`)

| Método | Path             | Body                                                                             | Qué hace                                                                                 | Errores                                                     |
| ------ | ---------------- | -------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| POST   | `/auth/login`    | `{ email, password }`                                                            | Valida credenciales (bcrypt) y marca al usuario como el actual (`CURRENT_USER_ID`).      | `400` body inválido · `401` email o contraseña incorrectos. |
| POST   | `/auth/register` | `{ username, email, password }` (password: 8+ caracteres, 1 mayúscula, 1 número) | Crea el usuario y sus credenciales en memoria, y lo loguea automáticamente.              | `400` body inválido · `409` email o username ya en uso.     |
| POST   | `/auth/logout`   | —                                                                                | Resetea `CURRENT_USER_ID` al usuario default (`"u1"`). No hay sesión real que invalidar. | —                                                           |

## Usuarios y perfiles (`/users`)

| Método | Path                              | Body / Query                                                 | Qué hace                                                                                                     | Errores                                                                 |
| ------ | --------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------- |
| GET    | `/users`                          | `page`, `limit`, `sortBy` (`username`\|`createdAt`), `order` | Lista paginada de usuarios.                                                                                  | —                                                                       |
| GET    | `/users/me`                       | —                                                            | Perfil del usuario actual.                                                                                   | `404` si `CURRENT_USER_ID` no existe (no debería pasar en la práctica). |
| PATCH  | `/users/me`                       | `{ avatarUrl?, bio?, coverUrl?, location?, website? }`       | Edita el perfil actual. Muta de verdad el registro en memoria (persiste mientras dure la sesión del server). | `400` body inválido.                                                    |
| DELETE | `/users/me/followers/:followerId` | —                                                            | Saca a `followerId` de tus seguidores.                                                                       | —                                                                       |
| GET    | `/users/suggested`                | `limit`                                                      | Usuarios no seguidos todavía, para el sidebar.                                                               | —                                                                       |
| GET    | `/users/search`                   | `q`, `limit`                                                 | Búsqueda por username/bio. Devuelve `[]` si `q` está vacío.                                                  | —                                                                       |
| GET    | `/users/:id`                      | —                                                            | Perfil público (acepta id o username).                                                                       | `404` usuario no encontrado.                                            |
| GET    | `/users/:id/followers`            | —                                                            | Lista de seguidores (`:id` puede ser `"me"`).                                                                | —                                                                       |
| GET    | `/users/:id/following`            | —                                                            | Lista de usuarios seguidos (`:id` puede ser `"me"`).                                                         | —                                                                       |
| POST   | `/users/:id/follow`               | —                                                            | Sigue a `:id`. Idempotente (no duplica si ya lo seguías). Muta de verdad `mockFollows`.                      | `400` si `:id` sos vos mismo · `404` usuario no encontrado.             |
| DELETE | `/users/:id/follow`               | —                                                            | Deja de seguir a `:id`. Muta de verdad `mockFollows`.                                                        | —                                                                       |

## Posts (`/posts`)

| Método | Path                            | Body / Query                                                                                                | Qué hace                                                                                          | Errores                          |
| ------ | ------------------------------- | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | -------------------------------- |
| GET    | `/posts`                        | `page`, `limit`, `sortBy` (`createdAt`\|`likesCount`), `order`, `tab` (`for-you`\|`following`), `q`, `type` | Feed paginado, con búsqueda y filtro por tipo.                                                    | —                                |
| POST   | `/posts`                        | `{ title, content, type?, codeSnippet?, codeLanguage?, codeFilename?, imageUrl?, tags? }`                   | Crea un post. Muta de verdad `mockPosts` (`unshift`) — aparece en el feed del resto de la sesión. | `400` falta `title` o `content`. |
| GET    | `/posts/author/:handle`         | —                                                                                                           | Posts de un usuario.                                                                              | —                                |
| GET    | `/posts/author/:handle/reposts` | —                                                                                                           | Reposts seedeados de un usuario (no hay forma de crear uno nuevo — ver nota abajo).               | —                                |
| GET    | `/posts/:id`                    | —                                                                                                           | Detalle de un post.                                                                               | `404` no encontrado.             |
| PUT    | `/posts/:id`                    | `Partial<CreatePostInput>`                                                                                  | Actualiza un post (sin uso del lado del cliente todavía).                                         | `404` no encontrado.             |
| DELETE | `/posts/:id`                    | —                                                                                                           | Borra un post (sin uso del lado del cliente todavía).                                             | `404` no encontrado.             |
| POST   | `/posts/:id/like`               | —                                                                                                           | Suma un like.                                                                                     | `404` no encontrado.             |
| DELETE | `/posts/:id/like`               | —                                                                                                           | Saca un like.                                                                                     | `404` no encontrado.             |

> **No existe endpoint para repostear.** `toggleRepost` del lado del cliente es un no-op total (solo cambia el ícono optimistamente); no hay `POST /posts/:id/repost` ni nada que agregue a `reposts`.

## Tags y exploración (`/tags`)

| Método | Path               | Body / Query  | Qué hace                                                  | Errores                  |
| ------ | ------------------ | ------------- | --------------------------------------------------------- | ------------------------ |
| GET    | `/tags`            | `q?`, `limit` | Sin `q`: tags más usados. Con `q`: busca tags por nombre. | —                        |
| GET    | `/tags/followed`   | —             | Tags que seguís.                                          | —                        |
| GET    | `/tags/:tag`       | —             | Card de un tag (nombre, cantidad de posts).               | `404` tag no encontrado. |
| GET    | `/tags/:tag/posts` | —             | Posts que tienen ese tag.                                 | —                        |

## Guardados (`/bookmarks`)

| Método | Path                 | Body / Query                                                                         | Qué hace                                                                                                                                                                                                                                                        | Errores                                        |
| ------ | -------------------- | ------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| GET    | `/bookmarks`         | `type` (`all`\|`snippet`\|`article`\|`question`), `page`, `limit`, `sortBy`, `order` | Lista paginada de guardados, con conteos por tipo en `meta.counts`.                                                                                                                                                                                             | `400` `type` inválido.                         |
| GET    | `/bookmarks/:idPost` | —                                                                                    | Un bookmark puntual.                                                                                                                                                                                                                                            | `404` no encontrado.                           |
| POST   | `/bookmarks`         | `{ idPost }`                                                                         | Guarda un post. Busca el post real, lo mete en `bookmarks` (`unshift`) y pone `viewer.bookmarked = true` en el post original en `mockPosts` para que el ícono quede consistente en todas las vistas. Si ya estaba guardado, devuelve el existente sin duplicar. | `400` body inválido · `404` el post no existe. |
| DELETE | `/bookmarks/:idPost` | —                                                                                    | Saca el bookmark (`splice`) y pone `viewer.bookmarked = false` en el post original.                                                                                                                                                                             | `404` no estaba guardado.                      |

## Comentarios (`/comments`)

| Método | Path            | Body / Query                                                                               | Qué hace                                                         | Errores                                    |
| ------ | --------------- | ------------------------------------------------------------------------------------------ | ---------------------------------------------------------------- | ------------------------------------------ |
| GET    | `/comments`     | `idPost?`, `idParent?` (`"null"` para solo top-level), `idUser?`, `page`, `limit`, `order` | Lista paginada de comentarios, filtrable por post/padre/usuario. | —                                          |
| GET    | `/comments/:id` | —                                                                                          | Un comentario puntual.                                           | `404` no encontrado.                       |
| POST   | `/comments`     | `{ content, idPost, idParent? }` (content: 1-2000 caracteres)                              | Crea un comentario. Muta de verdad `comments` (`push`).          | `400` body inválido.                       |
| PUT    | `/comments/:id` | `{ content }`                                                                              | Reemplaza el contenido de un comentario.                         | `400` body inválido · `404` no encontrado. |
| PATCH  | `/comments/:id` | `{ content? }`                                                                             | Igual que `PUT` pero parcial.                                    | `400` body inválido · `404` no encontrado. |
| DELETE | `/comments/:id` | —                                                                                          | Borra un comentario.                                             | `404` no encontrado.                       |

## Pendiente

- **Persistencia real**: todos los endpoints de arriba corren sobre `server/src/data/*`, no sobre los modelos de Sequelize (que ya están definidos en `server/src/models/` pero sin conectar).
- **Login con GitHub**: solo UI, sin flujo de OAuth real.
- **Repostear**: no hay endpoint ni mock que lo soporte.
- **Likes en comentarios** (`CommentLike`): modelo definido, sin endpoint.

> Esta sección se actualiza a mano a medida que se conecte persistencia real o se agreguen los endpoints que faltan.
