# Tarea Playwright + QASE (Sauce Demo)

Prueba E2E del flujo de compra en [Sauce Demo](https://www.saucedemo.com/) con reporte a [QASE TestOps](https://qase.io) mediante [`playwright-qase-reporter`](https://www.npmjs.com/package/playwright-qase-reporter).

## Requisitos previos en QASE

1. Activa la app **Playwright Reporter** en [Apps](https://app.qase.io/apps?app=playwright-reporter) y crea un **API token**.
2. Anota el **código del proyecto** (por ejemplo `DEMO`). [Cómo encontrar el project code](https://help.qase.io/en/articles/9787250-how-do-i-find-my-project-code).
3. Crea el **caso de prueba** manual con los pasos (login → carrito → checkout → confirmación) y copia su **Case ID** numérico.

## Configuración local

```bash
npm install
npx playwright install chromium
```

Copia `.env.example` a `.env` y completa `QASE_TESTOPS_API_TOKEN`, `QASE_TESTOPS_PROJECT` y `QASE_TEST_CASE_ID`.

## Ejecución

- Solo Playwright (sin enviar a QASE si faltan variables): `npm test`
- Con envío a QASE (`QASE_MODE=testops` + credenciales en `.env`): `npm run test:qase`

Documentación oficial: [QASE + Playwright](https://developers.qase.io/docs/playwright) y [Playwright](https://playwright.dev/docs/intro).

## Entrega (Canvas)

Incluye el enlace al **Test Run** en QASE (o captura) y el enlace a este repositorio público.
