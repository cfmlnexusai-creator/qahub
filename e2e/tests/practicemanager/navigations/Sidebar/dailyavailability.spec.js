// Description: Verify clicking 'Daily Availability' in the sidebar expands the Practice Setup submenu.
// Command: npx playwright test dailyavailability.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Practice Setup/Schedule/Daily Availability', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.setPracticeName').click();

    await page.locator('.setPracticeName').locator('[data-menu="schedule"]').click();

    await page.locator('.setPracticeName').locator('.dailyAvailability').click();

    await expect(page).toHaveURL(/scheduleSetUp\/dailyAvailability/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
