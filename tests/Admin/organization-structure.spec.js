import { test, expect } from '@playwright/test';

test('	Verify user can navigate to Organization Structure page', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByText('Organization').click();
  await page.getByRole('listitem').filter({ hasText: /^Structure$/ }).click();

});



test('	Verify user can add a new organization structure', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByRole('listitem').filter({ hasText: 'Organization' }).click();
  await page.getByRole('listitem').filter({ hasText: /^Structure$/ }).click();
  await page.getByText('Organization StructureEdit').click();
  await page.getByText('Organization StructureEdit').click();
  await page.locator('.oxd-switch-input').click();
  await page.getByRole('checkbox', { name: 'Edit' }).check();
  await page.getByRole('button', { name: ' Add' }).click();
  await page.getByRole('textbox').nth(1).click();
  await page.getByRole('textbox').nth(1).fill('34526');
  await page.getByRole('textbox').nth(2).click();
  await page.getByRole('textbox').nth(2).fill('ravi');
  await page.getByRole('button', { name: 'Save' }).click();
});