import { test, expect, webkit } from "@playwright/test";

test("Flipkart in Webkit", async () => {
    const browser = await webkit.launch({ headless: false });
        const context = await browser.newContext();
        const page = await context.newPage();

await page.goto('https://www.flipkart.com/');

console.log('Title:', await page.title());
console.log('URL:', page.url());
await expect(page).toHaveTitle(/Flipkart/i);
await expect(page).toHaveURL('https://www.flipkart.com/');  
})