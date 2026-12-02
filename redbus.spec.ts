// // 1. Load Red Bus in an Edge browser instance and verify the page title and URL.

// import { chromium, test, expect, webkit } from "@playwright/test";

// test('Redbus in Edge', async () => {

//   const browser = await chromium.launch({ channel: 'msedge', headless: false });
//   const context = await browser.newContext();
//   const page = await context.newPage();

//   await page.goto('https://www.redbus.in/');

//   console.log('Title:', await page.title());
//   console.log('URL:', page.url());

//   await expect(page).toHaveTitle(/redbus/i);
//   await expect(page).toHaveURL('https://www.redbus.in/');

//   await browser.close();
// });




