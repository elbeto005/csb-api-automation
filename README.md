# CSB 2026 — Automatización de APIs REST (Restful Booker)

Suite de pruebas automatizadas para la API pública [Restful Booker](https://restful-booker.herokuapp.com/apidoc/index.html), desarrollada con **Playwright Test + TypeScript**.

## Stack utilizado

- **Playwright Test** (`@playwright/test`) — testing de API, sin necesidad de navegador
- **TypeScript** — tipado básico para mayor claridad del código
- **dotenv** — configuración externalizada (baseURL y credenciales fuera del código)

## Prerrequisitos

- Node.js 18 o superior
- npm

## Instalación

```bash
npm install
```

## Configuración

El proyecto usa variables de entorno para no hardcodear la baseURL ni las credenciales.

1. Copiar el archivo de ejemplo:
   ```bash
   cp .env.example .env
   ```
2. El `.env` ya viene con los valores de demo funcionando:
   ```
   BASE_URL=https://restful-booker.herokuapp.com
   AUTH_USERNAME=admin
   AUTH_PASSWORD=password123
   ```

## Ejecución de las pruebas

Correr toda la suite:

```bash
npm test
```

Correr un archivo puntual:

```bash
npx playwright test tests/auth/auth.spec.ts
```

## Reporte de resultados

Playwright genera un reporte HTML automáticamente. Para verlo:

```bash
npm run report
```

## Estructura del proyecto

```
├── src/
│   ├── config/
│   │   └── env.ts              # Configuración centralizada (baseURL, credenciales)
│   ├── helpers/
│   │   ├── apiClient.ts        # Funciones que llaman a cada endpoint de la API
│   │   └── bookingFactory.ts   # Generadores de datos de prueba
├── tests/
│   ├── auth/
│   │   └── auth.spec.ts        # Bloque A - Autenticación (AUTH-01, AUTH-02)
│   ├── booking/
│   │   ├── get.spec.ts         # Bloque B - Lectura (GET-01, GET-02, GET-03)
│   │   ├── post.spec.ts        # Bloque C - Creación (POST-01, POST-02)
│   │   ├── put.spec.ts         # Bloque D - Actualización (PUT-01, PUT-02)
│   │   └── delete.spec.ts      # Bloque E - Eliminación (DEL-01, DEL-02)
│   └── e2e/
│       └── bookingLifecycle.spec.ts  # Bloque F - Flujo E2E completo
├── playwright.config.ts        # Config global: baseURL, reportes, timeouts
└── .env.example                # Plantilla de configuración
```

La lógica está separada en capas para que sea más fácil de mantener:

- **`apiClient.ts`** centraliza todas las llamadas HTTP a la API. Si un endpoint cambia, se actualiza en un solo lugar.
- **`bookingFactory.ts`** genera los payloads de prueba, para no repetir el mismo objeto en cada test.
- **`tests/`** solo contiene la lógica de cada caso (armar datos, llamar, validar).

## Cobertura de casos (12 tests)

| Bloque | Casos | Cantidad |
|---|---|---|
| A — Autenticación | AUTH-01, AUTH-02 | 2 |
| B — Lectura | GET-01, GET-02, GET-03 | 3 |
| C — Creación | POST-01, POST-02 | 2 |
| D — Actualización | PUT-01, PUT-02 | 2 |
| E — Eliminación | DEL-01, DEL-02 | 2 |
| F — Flujo E2E | E2E-01 | 1 |
| **Total** | | **12** |

El flujo E2E (`E2E-01`) encadena: **auth → create → get → update → get → delete → get**, usando siempre el `bookingid` devuelto dinámicamente por el `POST` (nunca hardcodeado) y el `token` obtenido en runtime por el login.

## Comportamientos documentados de la API

Durante el desarrollo se probó cada endpoint primero sin validaciones (solo con `console.log`) para observar la respuesta real antes de escribir las aserciones. Esto permitió documentar varias particularidades de esta API pública:

- **Login con credenciales inválidas responde `200`** (no `401`), con un body `{ "reason": "Bad credentials" }` en lugar de un token.
- **Crear un booking sin `firstname` responde `500`** con el body en texto plano `"Internal Server Error"` (no JSON). Por eso ese test lee la respuesta con `.text()` en vez de `.json()`.
- **Un DELETE exitoso responde `201`** (no `200` ni `204`, como sería más habitual).
- **Actualizar sin token responde `403`**.

## Notas

- No se usó Postman como entregable; todo el código está versionado en este repositorio.
- Las credenciales usadas son las de demo provistas por la propia documentación pública de Restful Booker, no son credenciales productivas.
