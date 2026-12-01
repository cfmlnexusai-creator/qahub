// Description: Verify clicking 'Registered' in the sidebar expands the Reporting submenu.
// Command: npx playwright test registeredreports.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Reporting/Patients/Registered', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.practiceReports').click();

    await page.locator('.practiceReports').locator('.subMenupatients').click();

    await page.locator('.practiceReports').getByRole('link', { name: 'Registered' }).click();

    await expect(page).toHaveURL(/practiceReports\/patientsRegistered/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
