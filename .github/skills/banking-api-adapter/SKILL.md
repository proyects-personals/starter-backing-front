---
name: banking-api-adapter
description: "Use when: creating or refactoring adapters, repositories, mappers, use cases, interactors or HTTP clients for the banking API (client, account, movements, reports) in the application or infrastructure layers, or wiring a presentation component to consume a banking interactor."
---

# Banking API Adapter

Integracion con la API bancaria de Spring Boot (`starter-java`) con la cadena
completa de Clean Architecture. Dependency direction is strict:
`infrastructure -> application -> domain`. La presentacion consume los
interactores exportados desde `app.config.ts`.

## Cadena de ejecucion obligatoria

```text
Interactor -> UseCase -> Repository (contract + impl) -> Mapper -> Adapter -> HTTP
```

- El interactor llama al use case.
- El use case llama al contrato abstracto del repositorio.
- La implementacion del repositorio orquesta el adapter y el mapper.
- El mapper convierte entidad de transporte a modelo de negocio y viceversa.
- El adapter ejecuta el HTTP real y SOLO ve entidades de transporte.

## Mandatory layer tree

```text
src/app/domain/
	entity/            (client.entity.ts, account.entity.ts, movements.entity.ts, reports.entity.ts, page.entity.ts, index.ts)
	models/            (client.models.ts, account.models.ts, movements.models.ts, reports.models.ts, api.models.ts, index.ts)
	constants/api/     (api.constant.ts: API_ENDPOINTS, index.ts)
	index.ts           (barrel: constants, entity, models)

src/app/application/
	adapter/
		contracts/
			client/      (client.adapter.contract.ts + index.ts)
			account/     (account.adapter.contract.ts + index.ts)
			movements/   (movements.adapter.contract.ts + index.ts)
			reports/     (reports.adapter.contract.ts + index.ts)
			index.ts
		index.ts
	repository/
		contracts/       (<modulo>/ <modulo>.repository.contract.ts + index.ts, index.ts)
		implementations/ (<modulo>/ <modulo>.repository.ts + index.ts, index.ts)
		index.ts
	usecase/             (<modulo>/ un use case por metodo: <verbo>-<entidad>.usecase.ts con metodo ejecutar, index.ts)
	mappers/             (<modulo>.mapper.ts + index.ts)
	interactor/
		contracts/       (<modulo>/ <modulo>.interactor.contract.ts + index.ts, index.ts)
		implementations/ (<modulo>/ <modulo>.interactor.ts + index.ts, index.ts)
		index.ts
	index.ts             (barrel: adapter, interactor, mappers, repository, usecase)

src/app/infrastructure/
	adapter/
		implementations/
			client/      (client.adapter.ts + index.ts)
			account/     (account.adapter.ts + index.ts)
			movements/   (movements.adapter.ts + index.ts)
			reports/     (reports.adapter.ts + index.ts)
			index.ts
		index.ts
	data-ioc/            (data-ioc.ts: DATA_IOC general, ioc-account.ts: ACCOUNT_IOC, ioc-client.ts: CLIENT_IOC, ioc-movements.ts: MOVEMENTS_IOC, ioc-reports.ts: REPORTS_IOC, index.ts)
	helpers/             (http.helper.ts + index.ts)
	index.ts             (barrel: adapter, data-ioc, helpers)
```

Regla de barriles: cada `index.ts` reexporta SOLO sus carpetas o archivos
hijos; nunca se reexporta a si mismo (causa TS2307 circular).

## Tipos por capa (regla critica)

| Capa | Tipo que usa | Ejemplos |
|---|---|---|
| `infrastructure` (adapters) | SOLO entidades de `@domain/entity` | `ClientEntity`, `AccountEntity`, `PageEntity<T>`, `MovementListItemEntity` |
| `application/mappers` | entidades Y modelos (su unica funcion) | `ClientEntity -> ClientModel` |
| `application` (repository, usecase, interactor) | SOLO modelos de `@domain/models` | `ClientModel`, `AccountModel`, `PageModel<T>` |

- Las entidades son el espejo de los DTO `*Request`/`*Response` del backend
  (lo que viaja por HTTP). Los modelos son el lenguaje de negocio del
  frontend. Prohibido que un adapter mencione un `*Model` y prohibido que
  un use case mencione una `*Entity`.
- **Objetos anidados del backend final**: `AccountEntity` lleva
  `cliente: ClientEntity | null` (objeto completo, no solo el id) y
  `MovementEntity` lleva `cuenta: AccountEntity | null` (con su cliente
  anidado); ambos pueden llegar `null`. Los mappers de account, movements
  y reports replican el anidado en los modelos (`AccountModel.cliente`,
  `MovementModel.cuenta`).
- `PageEntity<T>` y `PageModel<T>` tienen la misma forma (Page de Spring
  Data); el mapper convierte el contenido item por item.

## Reglas

1. **Un export principal por archivo**: cada `.ts` declara solo su clase o
   helper; interfaces y tipos van a `@domain` (entity o models),
   constantes a `@domain/constants`.
2. **Contrato abstracto de adapter** (`application/adapter/contracts/`):
   clase `abstract` con metodos `public abstract` en terminos de
   entidades, espejo de los `*RepositoryAbstract` del backend.
3. **Adapter concreto** (`infrastructure/adapter/implementations/<modulo>/`):
   `class XAdapter implements XAdapterContract` (implements, NO extends:
   el contrato abstracto es una interfaz de comportamiento); solo hace
   llamadas HTTP, sin reglas de negocio y sin mapeo de tipos.
4. **Mapper** (`application/mappers/`): clase con metodos de conversion
   entidad a modelo (`respuestaAModel`, `paginaAModel`, `filaAModel`) y
   modelo a entidad (`creacionAEntidad`, `actualizacionAEntidad`).
5. **Repositorio** (`application/repository/`): contrato abstracto en
   `contracts/` (en terminos de modelos) e implementacion en
   `implementations/` que recibe el contrato del adapter y el mapper por
   constructor; mapea antes y despues de delegar en el adapter.
6. **Use case por metodo** (`application/usecase/<modulo>/`): UN archivo
   por operacion (`create-client.usecase.ts`, `get-clients.usecase.ts`,
   `get-client-by-id.usecase.ts`, `update-client.usecase.ts`,
   `change-client-status.usecase.ts`, ...). Cada clase recibe el contrato
   abstracto del repositorio por constructor y expone UN metodo
   `ejecutar(...)` que delega en el repositorio. Nada mas vive en el
   archivo (una clase, un metodo publico).
7. **Interactor** (`application/interactor/`): contrato abstracto en
   `contracts/` e implementacion en `implementations/` que recibe los use
   cases del modulo por constructor (uno por operacion) y delega cada
   metodo en su use case; es la puerta de entrada de la presentacion.
8. **Wiring con data-ioc (Provider[])**: `infrastructure/data-ioc/`
   contiene un archivo por modulo (`ioc-account.ts` exporta
   `ACCOUNT_IOC: Provider[]`; igual para client, movements y reports).
   Cada contenedor registra: los CONTRATOS abstractos con `useClass`
   (interactor, repositorio y adapter: asi se alternan implementaciones
   reales o falsas cambiando un solo provider), el mapper y adapter
   concretos con `useFactory`, el repositorio con `useFactory` + `deps`,
   UN provider por use case (cada uno con `deps:
   [XRepositoryContract]`) y el interactor con `useFactory` + `deps`
   listando todos sus use cases. El archivo `data-ioc.ts` exporta el
   contenedor general `DATA_IOC: Provider[]` que agrega los cuatro
   modulos. `presentation/app.config.ts` registra SOLO el contenedor
   general en `providers` con spread (`...DATA_IOC`); los componentes
   inyectan los contratos con `inject(ClientInteractorContract)`.
9. **HTTP**: los adapters usan los helpers de
   `infrastructure/helpers/http.helper.ts` (`httpGet`, `httpPost`,
   `httpPut`, `httpPatch`, `httpDelete`, `buildHttpUrl`,
   `buildPageParams`); la URL base viene de `environment.apiUrl`
   (import `@environments/environment`) y las rutas de `API_ENDPOINTS` en
   `@domain`. Los errores se lanzan con el `message` de negocio del cuerpo
   uniforme `{timestamp, status, error, message, path}` de la API. El
   helper vive en `infrastructure/helpers/`, NUNCA dentro de los adapters.
10. **Imports SIEMPRE con alias y en forma corta**: `@domain`,
    `@application`, `@infrastructure`, `@presentation`,
    `@environments`; prohibidas las rutas relativas (`../`, `./`) entre
    capas y carpetas de distinta capa. Los tipos de la propia capa se
    importan del barril desnudo con `import type` (`import type {
    ClientAdapterContract } from '@application'`); los barriles
    (`index.ts`) son la unica excepcion que usa rutas hermanas (`./`).
    El alias `@environments` esta registrado en `tsconfig.json`,
    `vite.config.ts` y `jest.config.js`.
11. **Paginacion**: los listados devuelven `PageModel<T>` en application
    y `PageEntity<T>` en infrastructure, con la forma de un Page de
    Spring Data (`content`, `totalElements`, `totalPages`, ...).

## Documentacion obligatoria (JSDoc)

- **Estructura de todo archivo `.ts`**: el archivo EMPIEZA directamente
  con las importaciones; despues viene el codigo. **Las importaciones no
  llevan NINGUNA documentacion**: prohibido el bloque `@file` inicial y
  cualquier JSDoc o comentario sobre o junto a las lineas de import. El
  primer JSDoc del archivo es el del primer export.
- **Todos los metodos y funciones** llevan JSDoc completo: `@description`,
  `@author Steveen Cues` y `@version`. Incluye los helpers privados, los
  constructores y los metodos `public abstract` de los contratos.
- **Los imports NUNCA llevan documentacion**: ni JSDoc ni comentarios
  sobre lineas de import.
- **Idioma y caracteres**: la documentacion se escribe en espanol y SIN
  caracteres especiales: solo letras (incluidos acentos espanoles),
  numeros, espacios y puntuacion basica (`. , ; : ( ) -`). Prohibido el
  uso de tildes en los comentarios para evitar problemas de encoding.
- Cada archivo abre con un bloque `@file` con el mismo formato.
- Ejemplo de bloque valido:

```ts
/**
 * @description Convierte la entidad de respuesta de cliente en el modelo de negocio.
 * @author Steveen Cues
 * @version 1.1.0
 */
```

## Endpoints cubiertos

| Modulo | Ruta base | Operaciones |
|---|---|---|
| client | `/api/v1/clientes` | POST, POST /register, GET paginado, GET /{id}, PUT /{id}, PATCH /{id}/estado, DELETE /{id} |
| account | `/api/v1/cuentas` | POST, GET paginado, GET /{numeroCuenta}, GET /cliente/{clienteId}, PUT /{numeroCuenta}, PATCH /{numeroCuenta}/estado, DELETE |
| movements | `/api/v1/movimientos` | POST, GET paginado, GET /{id}, GET /cuenta/{numeroCuenta}, GET /reportes/cliente/{clienteId}, PUT /{id}, DELETE /{id} |
| reports | `/api/v1/reportes` | GET (JSON), GET /pdf, GET /pdf-base64 |

## Quality gates

`npm run lint`, `npx tsc -p tsconfig.app.json --noEmit`, `npm test` y
`npm run build` deben pasar tras crear o modificar adapters, repositorios,
mappers, use cases o interactores.
