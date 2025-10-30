import { test, expect } from '@playwright/test';

test('remove item ', async ({ page }) => {

    //เปิด website
  await page.goto('https://www.saucedemo.com/');

    //ตรวจสอบการกรอก Username Password
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');

    //ตรวจสอบปุ่ม Login
  await page.locator('[data-test="login-button"]').click();

   // ✅ ตรวจสอบว่าเข้าสู่หน้าสินค้าสำเร็จ
  await expect(page.locator('.title')).toHaveText('Products');

    //ตรวจสอบสินค้าที่เลือก
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-fleece-jacket"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-onesie"]').click();
  await page.locator('[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]').click();

    // ✅ ตรวจสอบ badge ว่ามี 6 รายการ
  const cartBadge = page.locator('.shopping_cart_badge');
  await expect(cartBadge).toHaveText('6');


// 4️⃣ เปิดหน้าตะกร้า
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page.locator('.title')).toHaveText('Your Cart');



// ✅ ตรวจสอบว่ามีสินค้าทั้งหมด 6 รายการ
  const cartItems = page.locator('.cart_item');
  await expect(cartItems).toHaveCount(6);


// ลบสินค้า 4 รายการ
  await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
  await page.locator('[data-test="remove-sauce-labs-bike-light"]').click();
  await page.locator('[data-test="remove-sauce-labs-bolt-t-shirt"]').click();
  await page.locator('[data-test="remove-sauce-labs-fleece-jacket"]').click();

// ✅ ตรวจสอบว่าสินค้าคงเหลือ 2 รายการ
  await expect(page.locator('.cart_item')).toHaveCount(2);

  // ✅ ตรวจสอบ badge ลดเหลือ 2
  await expect(page.locator('.shopping_cart_badge')).toHaveText('2');

  // 6️⃣ ทำการ Checkout
  await page.locator('[data-test="checkout"]').click();
  await expect(page.locator('.title')).toHaveText('Checkout: Your Information');


  //ตรวจสอบการ กรอกชื่อและ รหัสไปรษณีย์
  await page.locator('[data-test="firstName"]').fill('stamp');
  await page.locator('[data-test="firstName"]').press('Tab');
  await page.locator('[data-test="lastName"]').fill('k');
  await page.locator('[data-test="postalCode"]').fill('10900');
  
// ต้องคลิก Continue ก่อนถึงหน้า Overview
  await page.locator('[data-test="continue"]').click();
  
  // ✅ ตรวจสอบว่ามีหน้า Overview
  await expect(page.locator('.summary_info')).toBeVisible();
  // 7️⃣ กด Finish เพื่อสั่งซื้อ
  await page.locator('[data-test="finish"]').click();

  // ✅ ตรวจสอบข้อความยืนยันคำสั่งซื้อ
  await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');

  // 📸 เก็บ Screenshot หลัง Checkout สำเร็จ
  await page.screenshot({ path: 'remove-item-checkout-success.png', fullPage: true });
});