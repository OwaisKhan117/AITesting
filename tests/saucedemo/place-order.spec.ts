import { test, expect } from '@playwright/test';

test.describe('Typical Shopper Operations', () => {
  test('Review and place an order', async ({ page }) => {
    // 1. From a fresh session, sign in with standard_user / secret_sauce, add Sauce Labs Onesie, and open the cart.
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-onesie"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.getByRole('button', { name: 'View details for Sauce Labs Onesie' })).toBeVisible();
    await expect(page.locator('.cart_quantity')).toHaveText('1');
    await expect(page.getByRole('button', { name: 'Cart, 1 items' })).toBeVisible();

    // 2. Select Checkout, enter Alex, Tester, and 10001 in required customer fields, then select Continue.
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').fill('Alex');
    await page.locator('[data-test="lastName"]').fill('Tester');
    await page.locator('[data-test="postalCode"]').fill('10001');
    await page.locator('[data-test="continue"]').click();
    await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Overview');
    await expect(page.getByRole('button', { name: 'View details for Sauce Labs Onesie' })).toBeVisible();
    await expect(page.getByText('SauceCard #31337')).toBeVisible();
    await expect(page.getByText('Free Pony Express Delivery!')).toBeVisible();
    await expect(page.getByText('Item total: $7.99')).toBeVisible();
    await expect(page.getByText('Tax: $0.64')).toBeVisible();
    await expect(page.getByText('Total: $8.63')).toBeVisible();

    // 3. Select Finish.
    await page.locator('[data-test="finish"]').click();
    await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Complete!');
    await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();
    await expect(page.locator('[data-test="back-to-products"]')).toBeVisible();

    // 4. Select Back Home.
    await page.locator('[data-test="back-to-products"]').click();
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
    await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();
  });
});
