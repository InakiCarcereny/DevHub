# Documentación

Índice de la documentación técnica del proyecto, organizada según para quién es cada cosa:

| Documento                              | Para quién                                    | Qué responde                                                                                                                                               |
| -------------------------------------- | --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`../README.md`](../README.md)         | Cualquiera que llega al repo                  | Qué es el proyecto, cómo instalarlo y levantarlo, qué scripts hay.                                                                                         |
| [`architecture.md`](./architecture.md) | Quien va a modificar el código                | Cómo están organizadas las capas, cómo fluye una operación típica de punta a punta, qué entidades existen y qué está realmente implementado vs. pendiente. |
| [`api.md`](./api.md)                   | Quien va a integrar o llamar algo             | Contrato de cada endpoint implementado: qué recibe, qué devuelve, qué errores puede dar.                                                                   |
| [`testing/`](./testing/)               | Quien revisa o extiende la cobertura de tests | Por cada caso elegido: regla de negocio, por qué importa, casos de prueba (tabla), qué se mockea y qué no, y sus límites — no solo qué archivo correr.     |

## Convención de estos documentos

- **`architecture.md` y `api.md` describen el comportamiento real actual**, no un ideal a futuro. Si se agrega un endpoint nuevo o se conecta la base de datos real a un recurso, el PR que lo hace actualiza el documento correspondiente en el mismo commit.
- Este es un prototipo navegable para la materia (ver [`Objetivo`](../README.md)): no toda la funcionalidad descripta está conectada a persistencia real todavía — `architecture.md` marca explícitamente qué es mock y qué no.
