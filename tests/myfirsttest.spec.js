const {test, expect} = require('@playwright/test');
const{hello, hello1} = require('./demo/hello');
//import {hello, hello1} from './demo/hello';

//console.log (hello1());
//console.log (hello());
test('my first test', async ({ page }) => {
  await page.goto('https://google.com/');
  //await page.getByRole('textbox', { name: 'Search' }).fill('Playwright');
  //await page.getByRole('button', { name: 'Google Search' }).click();
  await expect(page).toHaveTitle('Google');             
});
