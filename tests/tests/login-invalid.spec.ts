import { test, expect } from '@playwright/test';

test('login fails with invalid credentials', async ({ page }) => {

    //Open Website
  await page.goto('https://www.saucedemo.com/');


  //กรอก Username และ Password ที่ผิด
  await page.locator('[data-test="username"]').fill('stamp');
  await page.locator('[data-test="password"]').fill('stamp');

  //click login Button
  await page.locator('[data-test="login-button"]').click();

  //ตรวจสอบ error message แสดงถูกต้อง
  await expect(page.locator('[data-test="error"]')).toContainText(
    'Epic sadface: Username and password do not match any user in this service'
  );

 //ตรวจสอบว่ายังอยู่หน้า Login
  await expect(page).toHaveURL('https://www.saucedemo.com/');
});
