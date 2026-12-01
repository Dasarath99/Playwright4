import { test, expect } from '@playwright/test';

test('	Verify user can navigate to Skills page', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByText('Qualifications').click();
  await page.getByRole('listitem').filter({ hasText: /^Skills$/ }).click();
  await page.getByRole('button', { name: ' Add' }).click();
});


test('	Verify user can add a new skill', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByText('Qualifications').click();
  await page.getByRole('listitem').filter({ hasText: /^Skills$/ }).click();
  await page.getByRole('button', { name: ' Add' }).click();
  await page.locator('form input').click();
  await page.locator('form input').fill('Automation testing');
  await page.getByRole('button', { name: 'Save' }).click();
});


test('Verify validation message when Skill Name is empty', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByRole('listitem').filter({ hasText: 'Qualifications' }).click();
  await page.getByRole('listitem').filter({ hasText: /^Skills$/ }).click();
  await page.getByRole('button', { name: ' Add' }).click();
  await page.locator('form input').click();
  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByText('Required', { exact: true }).click();
});


test('	Verify user can edit an existing skill', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByText('Qualifications').click();
  await page.getByRole('listitem').filter({ hasText: /^Skills$/ }).click();
  await page.getByRole('button').nth(5).click();
  await page.locator('form input').click();
  await page.locator('form input').fill('Content Creation 111');
  await page.getByRole('button', { name: 'Save' }).click();
});


test('Verify user can delete an existing skill', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByText('Qualifications').click();
  await page.getByRole('listitem').filter({ hasText: /^Skills$/ }).click();
  await page.getByRole('button').nth(4).click();
  await page.getByText('No, Cancel Yes, Delete').click();
  await page.getByRole('button', { name: ' Yes, Delete' }).click();
});