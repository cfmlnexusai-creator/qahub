// Description: Verify clicking 'Discounts' in the sidebar expands the Practice Setup submenu.
// Command: npx playwright test billingdiscounts.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Practice Setup/Billing/Discounts', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.setPracticeName').click();

    await page.locator('.setPracticeName').locator('[data-menu="billing"]').click();

    await page.locator('.setPracticeName').locator('.discount').click();

    await expect(page).toHaveURL(/discount/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
