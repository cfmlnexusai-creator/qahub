// Description: Verify clicking 'Charges Entered' in the sidebar expands the Reporting submenu.
// Command: npx playwright test chargesentered.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Reporting/Patients/Charges Entered', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.practiceReports').click();

    await page.locator('.practiceReports').locator('.subMenupatients').click();

    await page.locator('.practiceReports').getByRole('link', { name: 'Charges Entered' }).click();

    await expect(page).toHaveURL(/practiceReports\/appointmentChargesReport/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
