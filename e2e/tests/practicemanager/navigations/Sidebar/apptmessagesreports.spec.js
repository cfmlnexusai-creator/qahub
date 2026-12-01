// Description: Verify clicking 'Appointment Messages' in the sidebar expands the Reporting submenu.
// Command: npx playwright test apptmessagesreports.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Reporting/Schedule/Appointment Messages', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.practiceReports').click();

    await page.locator('.practiceReports').locator('.subMenuschedule_s1').click();

    await page.locator('.practiceReports').getByRole('link', { name: 'Appointment Messages' }).click();

    await expect(page).toHaveURL(/practiceReports\/appointmentMessagesReports/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
