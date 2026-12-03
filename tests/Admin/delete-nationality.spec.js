import {test, expect} from '@playwright/test';

test ('Verify that user is able to delete nationality', async ({page}) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await page.getByRole('textbox', { name: 'Username' }).fill('Admin');

    await page.getByPlaceholder('Password').fill('admin123');

    await page.getByRole('button', { name: 'Login' }).click();

    await page.getByText('Admin', { exact: true }).click();

    await page.getByRole('link', { name: 'Nationalities' }).click();

    await page.getByText('Algerian', { exact: true }).click();

    await page.locator('div.oxd-table-cell-actions').locator('button').nth(0).click();

    await page.getByRole('button', { name: 'Yes, Delete' }).click();

});




