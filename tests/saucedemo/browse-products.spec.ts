import { test, expect } from '@playwright/test';

test.describe('Typical Shopper Operations', () => {
  test('Browse products, sort, and inspect details', async ({ page }) => {
    // 1. From a fresh session, sign in with standard_user / secret_sauce.
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
    await expect(page.locator('[data-test="product-sort-container"]')).toBeVisible();

    // 2. Change Sort products to Price (low to high).
    await page.locator('[data-test="product-sort-container"]').selectOption('lohi');
    await expect(page.locator('[data-test="product-sort-container"]')).toHaveValue('lohi');
    const productNames = page.locator('[data-test="inventory-item-name"]');
    await expect(productNames.nth(0)).toHaveText('Sauce Labs Onesie');
    await expect(productNames.nth(1)).toHaveText('Sauce Labs Bike Light');

    // 3. Change Sort products to Name (Z to A).
    await page.locator('[data-test="product-sort-container"]').selectOption('za');
    await expect(page.locator('[data-test="product-sort-container"]')).toHaveValue('za');
    await expect(productNames.nth(0)).toHaveText('Test.allTheThings() T-Shirt (Red)');
    await expect(productNames.nth(5)).toHaveText('Sauce Labs Backpack');

    // 4. Open View details for Sauce Labs Backpack.
    await page.getByRole('button', { name: 'View details for Sauce Labs Backpack' }).click();
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');
    await expect(page.locator('[data-test="inventory-item-desc"]')).toContainText('carry.allTheThings()');
    await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText('$29.99');
    await expect(page.locator('[data-test="add-to-cart"]')).toBeVisible();

    // 5. Return to the Products catalog.
    await page.locator('[data-test="back-to-products"]').click();
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
    await expect(page.locator('[data-test="product-sort-container"]')).toBeVisible();
  });
});
