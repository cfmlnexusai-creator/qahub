// Description: Verify clicking 'Email/Text Reports' in the sidebar expands the Reporting submenu.
// Command: npx playwright test emailtextreports.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Reporting/Patients/Email/Text Reports', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.practiceReports').click();

    await page.locator('.practiceReports').locator('.subMenupatients').click();

    await page.locator('.practiceReports').locator('.reportOrg').click();

    await expect(page).toHaveURL(/reportChart\/reportOrg\/actions\/emailText/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
