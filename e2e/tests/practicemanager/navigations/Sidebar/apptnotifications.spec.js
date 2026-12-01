// Description: Verify clicking 'Appointment Notifications' in the sidebar expands the Practice Setup submenu.
// Command: npx playwright test apptnotifications.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Practice Setup/Schedule/Appointment Notifications', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.setPracticeName').click();

    await page.locator('.setPracticeName').locator('[data-menu="schedule"]').click();

    await page.locator('.setPracticeName').locator('.messageTemplate').click();

    await expect(page).toHaveURL(/appointment_messages_template/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
