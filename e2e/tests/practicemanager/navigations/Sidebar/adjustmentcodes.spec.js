// Description: Verify clicking 'Adjustment Codes' in the sidebar expands the Practice Setup submenu.
// Command: npx playwright test adjustmentcodes.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Practice Setup/Billing/Adjustment Codes', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.setPracticeName').click();

    await page.locator('.setPracticeName').locator('[data-menu="billing"]').click();

    await page.locator('.setPracticeName').locator('.adjustments').click();

    await expect(page).toHaveURL(/adjustmentCodes/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
