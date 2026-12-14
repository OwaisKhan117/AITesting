import { test, expect } from '@playwright/test';

test.describe('Typical Shopper Operations', () => {
  test('Manage the shopping cart', async ({ page }) => {
    // 1. From a fresh session, sign in with standard_user / secret_sauce.
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
    await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();

    // 2. Add Sauce Labs Backpack to the cart.
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cart, 1 items' })).toBeVisible();

    // 3. Add Sauce Labs Bike Light to the cart.
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    await expect(page.getByRole('button', { name: 'Cart, 2 items' })).toBeVisible();

    // 4. Open the cart.
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.locator('[data-test="title"]')).toHaveText('Your Cart');
    await expect(page.getByRole('button', { name: 'View details for Sauce Labs Backpack' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'View details for Sauce Labs Bike Light' })).toBeVisible();
    await expect(page.locator('.cart_quantity')).toHaveText(['1', '1']);

    // 5. Remove Sauce Labs Backpack from the cart.
    await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
    await expect(page.getByRole('button', { name: 'View details for Sauce Labs Backpack' })).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'View details for Sauce Labs Bike Light' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cart, 1 items' })).toBeVisible();

    // 6. Choose Continue Shopping.
    await page.locator('[data-test="continue-shopping"]').click();
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
    await expect(page.locator('[data-test="remove-sauce-labs-bike-light"]')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cart, 1 items' })).toBeVisible();
  });
});
