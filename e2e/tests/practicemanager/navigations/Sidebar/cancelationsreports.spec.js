// Description: Verify clicking 'Cancelations' in the sidebar expands the Reporting submenu.
// Command: npx playwright test cancelationsreports.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Reporting/Schedule/Cancelations', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.practiceReports').click();

    await page.locator('.practiceReports').locator('.subMenuschedule_s1').click();

    await page.locator('.practiceReports').getByRole('link', { name: 'Cancelations' }).click();

    await expect(page).toHaveURL(/practiceReports\/cancelationsReports/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
