import { test, expect } from '@playwright/test';

test('login successfully and verify dashbord', async ({ page }) => {
  
  //Open website
  await page.goto('https://www.saucedemo.com/');

  //Enter Username and Password
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');

  //Click Login Button
  await page.locator('[data-test="login-button"]').click();

  //กดลือกสินค้าหลายชิ้น
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-fleece-jacket"]').click();

  //ตรวจสอบว่ามีจำนวนสินค้าในตะกร้าเท่าที่คาดไว้
  const cartBadge = page.locator('.shopping_cart_badge');
  await expect(cartBadge).toHaveText('4');

  //เิปดตะกร้าสินค้า
  await page.locator('.shopping_cart_link').click();
  await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');

  //Click Checkout
  await page.locator('[data-test="checkout"]').click();

  //Enter firstname and lastname and Zip Postal code
  await page.locator('[data-test="firstName"]').fill('stamp');
  await page.locator('[data-test="lastName"]').fill('kittikhun');
  await page.locator('[data-test="postalCode"]').click();
  await page.locator('[data-test="postalCode"]').fill('19999');

  //Enter Continue Button
  await page.locator('[data-test="continue"]').click();


  //ตรวจสอบว่ามาถึงหน้าสรุปคำสั่งซื้อ
  await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
  await expect(page.locator('.title')).toHaveText('Checkout: Overview');

  await page.screenshot({ path: 'dashboard.png', fullPage: true });
});