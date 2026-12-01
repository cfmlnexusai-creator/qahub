// Description: Verify clicking 'Claims' in the sidebar expands the Insurance submenu.
// Command: npx playwright test insuranceclaim.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Insurance/Claims', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.side-menu').locator('.patientInsuranceClaim').click();

    await page.getByRole('link', { name: 'Claims' }).click();

    await expect(page).toHaveURL(/insurance\/claims/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});