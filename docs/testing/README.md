# Testing

Todavía no hay tests escritos en el proyecto. Esta carpeta documenta, por cada caso que se decida cubrir, algo más que "qué archivo correr": por qué ese caso importa y dónde están sus límites.

## Convención para documentar un caso

Cuando se agregue un test (o un conjunto de tests) para un flujo que valga la pena explicar, crear un archivo acá (`testing/<nombre-del-caso>.md`) con esta estructura:

- **Regla de negocio**: qué comportamiento se está garantizando, en una oración.
- **Por qué importa**: qué se rompería silenciosamente si esto no estuviera testeado.
- **Casos de prueba** (tabla): entrada → resultado esperado, incluyendo al menos un caso límite y un caso de error.
- **Qué se mockea y qué no**: por ejemplo, si se mockea `axios` pero no la lógica de validación, o si se usa la base real en un test de integración.
- **Límites**: qué este test _no_ cubre, para que no se asuma cobertura donde no la hay.

No hace falta un archivo por cada test — solo para los casos donde la tabla y el contexto realmente ayudan a quien lo lee después (lógica de negocio con ramas, no un simple "renderiza sin crashear").
