// Description: Verify clicking 'Schedule View' in the sidebar expands the Appointments submenu.
// Command: npx playwright test scheduleview.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Appoinments/Schedule View', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.side-menu').getByText('Appointments', { exact: true }).click();
    
    await page.getByRole('link', { name: ' Schedule view' }).click();

    await expect(page).toHaveURL(/appointment\/ScheduleView/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});