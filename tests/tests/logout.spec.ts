import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {

    //Open website
  await page.goto('https://www.saucedemo.com/');

    //กรอก Username Password
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');

    //click login
  await page.locator('[data-test="login-button"]').click();

    // Click Menu
  await page.getByRole('button', { name: 'Open Menu' }).click();
  await page.locator('[data-test="logout-sidebar-link"]').click();
});