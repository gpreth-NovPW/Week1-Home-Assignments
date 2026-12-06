import { test, expect } from '@playwright/test'

test.use({ headless: false })

test('Edit Individual', async ({ page }) => {
  // 1. Login
  await page.goto('https://login.salesforce.com')
  await page.locator('#username').fill('YOUR_SALESFORCE_USERNAME')
  await page.locator('#password').fill('YOUR_SALESFORCE_PASSWORD')
  await page.locator('#Login').click()

  // 2. Toggle menu
  await page.getByRole('button', { name: 'App Launcher' }).click()

  // 3. View All -> Individuals
  await page.getByRole('button', { name: 'View All' }).click()
  await page.getByPlaceholder('Search apps or items...').fill('Individuals')
  await page.getByRole('link', { name: 'Individuals' }).click()

  // 4. Individuals tab
  await page.getByRole('link', { name: 'Individuals' }).first().click()

  // 5. Search the last name
  await page.getByPlaceholder('Search this list...').fill('Preethi')
  await page.keyboard.press('Enter')

  // 6. Row dropdown -> Edit
  await page.getByRole('button', { name: 'Show Actions' }).first().click()
  await page.getByRole('menuitem', { name: 'Edit' }).click()

  // 7. Salutation = Mr.
  await page.getByRole('button', { name: 'Salutation' }).click()
  await page.getByRole('option', { name: 'Mr.' }).click()

  // 8. First name
  await page.getByPlaceholder('First Name').fill('Kumar')

  // 9. Save and verify
  await page.getByRole('button', { name: 'Save', exact: true }).click()
  await expect(page.locator('.toastMessage')).toContainText('Kumar')
})
