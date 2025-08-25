// @ts-check
import { test, expect } from '@playwright/test';
test.beforeEach(async ({ page }) => {
  await page.goto('https://www.website.com/sign-in/?source=SC');
});
test('valid login', async ({ page }) => {
  
  await page.locator('//input[@type="text"]' ).fill('email');
  await page.locator('//input[@type="password"]').fill('password'); 
  await page.locator('//button[text()="Log In"]').click();

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('Invalid login', async ({ page }) => {
    await page.getByRole('link', { name: 'Get started' }).fill('email');
    await page.getByRole('link', { name: 'Get started' }).fill('password');
    await page.getByRole('link', { name: 'Get started' }).fill('confirm password');
    await page.getByRole('link', { name: 'Get started' }).click();
  
    // Expect a title "to contain" a substring.
    await expect(page).toHaveURL(/Playwright/);
  });