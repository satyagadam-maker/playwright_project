import {test, expect} from '@playwright/test';

test('Login to the application', async ({ page }) => {

    await page.goto('https://demo.applitools.com/');
    await page.pause();
    await page.locator('[placeholder="Enter your username"]').fill('satya');
    await page.locator('[placeholder="Enter your password"]').fill('gadam');
    await page.waitForSelector('text=Sign In', {timeout: 5000});
    await page.locator('text=Sign In').click();
    await expect(page).toHaveURL('https://demo.applitools.com/app.html'); 

});

test('Login to the application2', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php');
    await page.pause();
    await page.locator('[placeholder="Enter your username"]').fill('satya');
    await page.locator('[placeholder="Enter your password"]').fill('gadam');
    await page.waitForSelector('text=Sign In', {timeout: 5000});
    await page.locator('text=Sign In').click();
    await expect(page).toHaveURL('https://demo.applitools.com/app.html'); 

});

test.only('Login to the application2', async ({ page }) => {

    await page.goto('https://admin-demo.nopcommerce.com/login');
    await page.pause();
    await page.locator('[placeholder="Enter your username"]').fill('satya');
    await page.locator('[placeholder="Enter your password"]').fill('gadam');
    await page.waitForSelector('text=Sign In', {timeout: 5000});
    await page.locator('text=Sign In').click();
    await expect(page).toHaveURL('https://demo.applitools.com/app.html'); 

});