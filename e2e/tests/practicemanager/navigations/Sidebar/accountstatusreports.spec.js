// Description: Verify clicking 'Account Status' in the sidebar expands the Reporting submenu.
// Command: npx playwright test accountstatusreports.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Reporting/Patients/Account Status', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.practiceReports').click();

    await page.locator('.practiceReports').locator('.subMenupatients').click();

    await page.locator('.practiceReports').getByRole('link', { name: 'Account Status' }).click();

    await expect(page).toHaveURL(/practiceReports\/accountStatusReport/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
