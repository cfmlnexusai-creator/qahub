// Description: Verify clicking 'Payments' in the sidebar expands the Practice Setup submenu.
// Command: npx playwright test billingpayments.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Practice Setup/Billing Payments/Payments', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.setPracticeName').click();

    await page.locator('.setPracticeName').locator('[data-menu="billingPayments"]').click();

    await page.locator('.setPracticeName').locator('.customerPayments').click();

    await expect(page).toHaveURL(/customerBilling\/payments/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
