// Description: Verify clicking 'Bulk Payments' in the sidebar expands the Insurance submenu.
// Command: npx playwright test insurancebulkpayment.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Insurance/Bulk Payments', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.side-menu').locator('.patientInsuranceClaim').click();

    await page.getByRole('link', { name: 'Bulk Payments' }).click();

    await expect(page).toHaveURL(/insurance\/bulkpayments/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});