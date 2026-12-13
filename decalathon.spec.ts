import {test, expect} from "@playwright/test"
test("decalathon", async ({ page }) => {
let pageurl= await page.goto("https://www.decathlon.in/")
await page.getByTestId("search-input-desktop:container").click()
await page.getByPlaceholder("Search for 60+ sports and 6,000+ products").fill("Shoes")
await page.getByRole("img", { name: "Men Running Superior Grip Cushion Shoes, Jogflow 100 - Steel Blue" }).click();
await page.getByLabel("Select size 10.5").click()
await page.getByRole("button", { name: "Add to cart" }).click();
await page.getByRole("button", { name: "Go to cart" }).click();
await page.getByRole("button", { name: "Login to Proceed" }).click();














})