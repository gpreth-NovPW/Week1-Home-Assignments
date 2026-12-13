import { test, expect } from "@playwright/test"

test("Pvr cinemas", async ({ page }) => {
  test.setTimeout(120000)

  // 1. Open PVR
  await page.goto("https://www.pvrcinemas.com/")

  // 2. Select city
  await page.getByText("Chennai", { exact: true }).first().click()

  // 3. Select movie
  await page.getByRole("img", { name: "MR BHAARATH" }).last().click()

  // 4. Click Book Now
  await page.locator("//span[text()='Book Now']").click()

  // 5. Select date
  await page.locator("//span[text()='Tomorrow']").click()

  // 6. Select show time
  await page.getByText("10:10 PM", { exact: true }).first().click()

  // 7. Click Accept
  await page.getByRole("button", { name: "Accept" }).click()

  // 8. Select two seats (row E, seats 7 and 8)
  await page.locator("//tr[td='E']/td[.='7']").click()
  await page.locator("//tr[td='E']/td[.='8']").click()

  // 9. Click Proceed
  await page.getByRole("button", { name: "Proceed" }).click()

  // 10. Verify and note the To be Paid amount
  await expect(page.getByText("To be Paid")).toBeVisible()
  console.log(await page.getByText("To be Paid").locator("..").innerText())
})
