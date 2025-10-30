import { test, expect } from '@playwright/test';

test('add to cart and Checkout', async ({ page }) => {
  // เปิด Website
  await page.goto('https://www.saucedemo.com/');

  // กรอก Username Password
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // เพิ่มสินค้า 4 รายการ
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-fleece-jacket"]').click();

  // ตรวจสอบว่าตะกร้ามีสินค้า 4 ชิ้น
  const cartBadge = page.locator('.shopping_cart_badge');
  await expect(cartBadge).toHaveText('4');

  // ไปที่ตะกร้า
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page.locator('.cart_item')).toHaveCount(4);

  // Checkout
  await page.locator('[data-test="checkout"]').click();

  // ตรวจสอบว่าอยู่ในหน้าข้อมูลลูกค้า
  await expect(page.locator('.checkout_info')).toBeVisible();

  // กรอกข้อมูลลูกค้า
  await page.locator('[data-test="firstName"]').fill('stamp');
  await page.locator('[data-test="lastName"]').fill('kittikhun');
  await page.locator('[data-test="postalCode"]').fill('19999');
  await page.locator('[data-test="continue"]').click();

  // ✅ ตรวจสอบว่ามีหน้าสรุปรายการ (Summary)
  await expect(page.locator('.summary_info')).toBeVisible();

  // กด Finish
  await page.locator('[data-test="finish"]').click();

  // ✅ ตรวจสอบหน้าขอบคุณ (Complete)
  await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');

  // Screenshot
  await page.screenshot({ path: 'checkout-success.png', fullPage: true });
});
