import { test, expect } from '@playwright/test'

test.use({ headless: false })

test('Edit Lead', async ({ page }) => {
  // 1. Launch the browser
  await page.goto('http://leaftaps.com/opentaps/control/main')

  // 2-4. Login
  await page.locator('#username').fill('DemoSalesManager')
  await page.locator('#password').fill('crmsfa')
  await page.getByRole('button', { name: 'Login' }).click()

  // 5-7. CRM/SFA -> Leads -> Create Lead
  await page.getByText('CRM/SFA').click()
  await page.getByRole('link', { name: 'Leads' }).click()
  await page.getByRole('link', { name: 'Create Lead' }).click()

  // 8-10. Company, first and last name
  await page.locator('#createLeadForm_companyName').fill('TestLeaf')
  await page.locator('#createLeadForm_firstName').fill('Preethi')
  await page.locator('#createLeadForm_lastName').fill('G')

  // 11. Create Lead button (the form's submit button)
  await page.locator('input[name="submitButton"]').click()

  // Chrome warning for http forms
  const sendAnyway = page.getByRole('button', { name: 'Send anyway' })
  if (await sendAnyway.isVisible()) await sendAnyway.click()

  // 12. Edit
  await page.getByRole('link', { name: 'Edit', exact: true }).click()

  // 13. Change company name
  await page.locator('#updateLeadForm_companyName').fill('TestLeaf Updated')

  // 14. Update
  await page.locator('input[value="Update"]').click()
  if (await sendAnyway.isVisible()) await sendAnyway.click()

  await expect(page.locator('#viewLead_companyName_sp')).toContainText('TestLeaf Updated')
})
