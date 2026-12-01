// Description: Verify clicking 'Location Day Allocation' in the sidebar expands the Practice Setup submenu.
// Command: npx playwright test locationdayallocation.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Practice Setup/Schedule/Location Day Allocation', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.setPracticeName').click();

    await page.locator('.setPracticeName').locator('[data-menu="schedule"]').click();

    await page.locator('.setPracticeName').locator('.locationDayProvider').click();

    await expect(page).toHaveURL(/scheduleSetUp\/locationDayProvider/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
