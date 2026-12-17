import{test, expect}from'@playwright/test';

test('Selector Demo', async ({ page }) => {
    await page.goto('https://saucedemo.com/');
    await page.pause();
    await test.step('Login to the application', async () => {
        await page.click('data-test=username');
        await page.locator('//input[@id="user-name"]').fill('satya');
        await page.locator('xpath=//input[@id="user-name"]').fill('gadam');
        await page.locator('[data-test="username"]').fill('standard_user');
        await page.locator('[data-test="password"]').fill('secret_sauce');
        await page.locator('#login-button').click();
        //await page.locator('text=LOGIN').click();
        //await page.locator('input:has-text("LOGIN")').click();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    });
    await test.step('Logout from the application', async () => {
        await page.getByRole('button', { name: 'Open Menu' }).click();
        await page.locator('[data-test="logout-sidebar-link"]').click();
        await expect(page).toHaveURL('https://www.saucedemo.com/');
    });
    await page.pause();
    
});