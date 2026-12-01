// Description: Verify clicking 'Materials Usage' in the sidebar expands the Reporting submenu.
// Command: npx playwright test materialsusage.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Reporting/Patients/Materials Usage', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.practiceReports').click();

    await page.locator('.practiceReports').locator('.subMenupatients').click();

    await page.locator('.practiceReports').getByRole('link', { name: 'Materials Usage' }).click();

    await expect(page).toHaveURL(/practiceReports\/materialsUsageReport/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
