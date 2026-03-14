import { test, expect } from '@playwright/test'

test('home page renders headline', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByText('技术与写作的交汇处')).toBeVisible()
})
