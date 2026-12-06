import { test, expect } from '@playwright/test'

test.use({ headless: false })

test('Create Lead', async ({ page }) => {
  // 1. Login
  await page.goto('https://login.salesforce.com')
  await page.locator('#username').fill('YOUR_SALESFORCE_USERNAME')
  await page.locator('#password').fill('YOUR_SALESFORCE_PASSWORD')
  await page.locator('#Login').click()

  // 2. Toggle menu (App Launcher)
  await page.getByRole('button', { name: 'App Launcher' }).click()

  // 3. View All -> Sales
  await page.getByRole('button', { name: 'View All' }).click()
  await page.getByRole('link', { name: 'Sales', exact: true }).click()

  // 4. Leads tab
  await page.getByRole('link', { name: 'Leads' }).click()

  // 5. New
  await page.getByRole('button', { name: 'New' }).click()

  // 6. Salutation dropdown
  await page.getByRole('combobox', { name: 'Salutation' }).click()
  await page.getByRole('option', { name: 'Ms.' }).click()

  // 7. Last Name
  await page.getByRole('textbox', { name: 'Last Name' }).fill('Preethi')

  // 8. Company
  await page.getByRole('textbox', { name: 'Company' }).fill('TestLeaf')

  // 9. Save and verify
  await page.getByRole('button', { name: 'Save', exact: true }).click()
  await expect(page.locator('lightning-formatted-name')).toContainText('Preethi')
})
