import { test } from '@playwright/test'

test.use({ headless: false })   // always show the browser

test('Para bank', async ({ page }) => {
  await page.goto('https://parabank.parasoft.com/parabank/index.htm')

  await page.getByRole('link', { name: 'Forgot login info?' }).click()   // 1
  await page.getByAltText('ParaBank').click()                            // 2
  await page.getByText('Locations').first().click()                      // 3

  await page.getByRole('button', { name: 'Accept All' }).first().click() // close cookie popup

  await page.getByRole('button').nth(1).click()      // 4 search icon
  await page.getByRole('textbox').click()            // 5 search box
  await page.getByRole('textbox').fill('chennai')    // 6

})
