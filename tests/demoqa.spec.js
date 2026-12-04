import { test, expect } from '@playwright/test';

import data from "../Test data/demoqa.json";

test('Verify filling form with valid data', async ({ page }) => {

    await page.goto("https://demoqa.com/text-box");

    await page.locator("//input[@id='userName']")
        .fill(data.fullname);

    await page.locator("//input[@id='userEmail']")
        .fill(data.email);

    await page.locator("//textarea[@id='currentAddress']")
        .fill(data.currentaddress);

    await page.locator("//textarea[@id='permanentAddress']")
        .fill(data.permanentaddress);

    await page.locator("//button[@id='submit']").click();


    expect(await page.locator("//p[@id='name']")).toContainText(data.fullname);

    expect(await page.locator("//p[@id='email']")).toContainText(data.email);

    expect(await page.locator("//p[@id='currentAddress']")).toContainText(data.currentaddress);

    expect(await page.locator("//p[@id='permanentAddress']")).toContainText(data.permanentaddress);
    
});