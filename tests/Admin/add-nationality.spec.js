import {test, expect} from '@playwright/test';

test('Verify user can add a new Nationality', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await page.getByRole('textbox', { name: 'Username' }).fill('data.login.username');

    await page.getByPlaceholder('Password').fill('data.login.password');

    await page.getByRole('button', { name: 'Login' }).click();

    await page.getByRole('link', { name: 'Admin' }).click();

    await page.getByRole('link', { name: 'Nationalities' }).click();

    await page.getByRole('button', { name: 'Add' }).click();

    await page.locator("//div[@class='oxd-input-group oxd-input-field-bottom-space']//div//input[@class='oxd-input oxd-input--active']")

    .fill('data.nationality.name)');

    


});