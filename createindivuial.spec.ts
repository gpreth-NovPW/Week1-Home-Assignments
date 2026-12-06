import { test, expect } from '@playwright/test'

test.use({ headless: false })

test('Create Individual', async ({ page }) => {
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

  // 4. Dropdown icon on Individuals tab
  await page.getByRole('button', { name: 'Individuals List' }).click()

  // 5. New Individual
  await page.getByRole('menuitem', { name: 'New Individual' }).click()

  // 6. Last Name
  await page.getByPlaceholder('Last Name').fill('Preethi')

  // 7. Save and verify
  await page.getByRole('button', { name: 'Save', exact: true }).click()
  await expect(page.locator('.toastMessage')).toContainText('Preethi')
})
