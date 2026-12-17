import { test, expect } from '@playwright/test';

test.describe("All my tests", () => {


    test.beforeEach('login', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        //await page.pause();

        await page.locator('[data-test="username"]').fill('standard_user');
        await page.locator('.error-message-container').click();
        await page.locator('[data-test="password"]').fill('secret_sauce');
        await page.locator('[data-test="login-button"]').click();
        await page.waitForURL('https://www.saucedemo.com/inventory.html');

        // await page.pause();

    });

    // test.afterAll (async ({ page }) => {
    //    // await page.close();
    // });

    test('homepage', async ({ page }) => {
        //await page.goto('https://www.saucedemo.com/');
        //await page.pause();
        await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
        await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
        await page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();
    });

    test('logout', async ({ page }) => {

        await page.locator('text=Open Menu').click();
        await page.locator('text=Logout').click();
        await page.waitForURL('https://www.saucedemo.com/');
    });
});