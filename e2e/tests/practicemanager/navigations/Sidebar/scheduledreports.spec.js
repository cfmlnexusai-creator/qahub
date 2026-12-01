// Description: Verify clicking 'Appointments Scheduled' in the sidebar expands the Reporting submenu.
// Command: npx playwright test scheduledreports.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Reporting/Schedule/Appointments Scheduled', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.practiceReports').click();

    await page.locator('.practiceReports').locator('.subMenuschedule_s1').click();

    await page.locator('.practiceReports').getByRole('link', { name: 'Appointments Scheduled' }).click();

    await expect(page).toHaveURL(/practiceReports\/appointmentScheduleReports/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
