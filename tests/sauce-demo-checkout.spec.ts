import { test, expect } from '@playwright/test';
import { qase } from 'playwright-qase-reporter';

/**
 * Historia: compra con carrito, datos de envío y confirmación.
 * En QASE: crea el caso manual, copia su Case ID a QASE_TEST_CASE_ID en .env
 */
test('Compra en línea: login, carrito, checkout y confirmación', async ({ page }) => {
  const caseId = process.env.QASE_TEST_CASE_ID;
  if (caseId && !Number.isNaN(Number(caseId))) {
    qase.id(Number(caseId));
  }
  qase.title('E2E Sauce Demo — carrito, envío y finalización de compra');

  await test.step('Abrir la tienda (pantalla de acceso)', async () => {
    await page.goto('/');
    await expect(page.getByTestId('username')).toBeVisible();
    await expect(page.getByTestId('password')).toBeVisible();
    await expect(page.getByTestId('login-button')).toBeVisible();
  });

  await test.step('Iniciar sesión y verificar Add to cart en el catálogo', async () => {
    await page.getByTestId('username').fill('standard_user');
    await page.getByTestId('password').fill('secret_sauce');
    await page.getByTestId('login-button').click();
    await expect(page.getByText('Products')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Add to cart' }).first()).toBeVisible();
  });

  await test.step('Agregar producto al carrito', async () => {
    const addBtn = page.getByTestId('add-to-cart-sauce-labs-backpack');
    await expect(addBtn).toBeVisible();
    await addBtn.click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  });

  await test.step('Ir al carrito e iniciar checkout', async () => {
    await page.getByTestId('shopping-cart-link').click();
    await expect(page.getByText('Your Cart')).toBeVisible();
    await page.getByTestId('checkout').click();
    await expect(page.getByText('Checkout: Your Information')).toBeVisible();
  });

  await test.step('Completar datos de envío', async () => {
    await page.getByTestId('firstName').fill('Javier');
    await page.getByTestId('lastName').fill('Pérez');
    await page.getByTestId('postalCode').fill('64000');
    await page.getByTestId('continue').click();
    await expect(page.getByText('Checkout: Overview')).toBeVisible();
  });

  await test.step('Finalizar compra y verificar confirmación', async () => {
    await page.getByTestId('finish').click();
    await expect(page.getByTestId('complete-header')).toHaveText('Thank you for your order!');
    await expect(page.getByTestId('complete-text')).toBeVisible();
  });
});
