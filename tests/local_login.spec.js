import { test, expect } from '@playwright/test';
import path from 'path';

test('Local Login Automation Challenge- Positive & Negative', async ({ page }) => {
  const localFilePath = path.resolve('login.html');
  await page.goto(`file://${localFilePath}`);

  // Testing with wrong password
  await page.locator('#email').fill('rakin@gmail.com');
  await page.locator('#password').fill('wrong_password');
  await page.locator('#loginBtn').click();

  const errorMsg = page.locator('#message');
  await expect(errorMsg).toHaveText('Invalid Credentials! Please try with the correct one');
  await expect(errorMsg).toHaveClass('error');

  await page.reload();

  //  Tesing with wrong email
  await page.locator('#email').fill('wrong_email@gmail.com');
  await page.locator('#password').fill('happy testing 26');
  await page.locator('#loginBtn').click();

  const erroMsg2 = page.locator('#message');
  await expect(erroMsg2).toHaveText('Invalid Credentials! Please try with the correct one');
  await expect(erroMsg2).toHaveClass('error');

  await page.reload();

  //  Tesing with both wrong email and password
  await page.locator('#email').fill('wrong_email@gmail.com');
  await page.locator('#password').fill('wrong_password');
  await page.locator('#loginBtn').click();

  const errorMsg3 = page.locator('#message');
  await expect(errorMsg3).toHaveText('Invalid Credentials! Please try with the correct one');
  await expect(errorMsg3).toHaveClass('error');

  await page.reload();

  //  Tesing with correct credentials
  await page.locator('#email').fill('rakin@gmail.com');
  await page.locator('#password').fill('happy testing 26');
  await page.locator('#loginBtn').click();

  const successMsg = page.locator('#message');
  await expect(successMsg).toHaveText('Login Successful!');
  await expect(successMsg).toHaveClass('success');
});