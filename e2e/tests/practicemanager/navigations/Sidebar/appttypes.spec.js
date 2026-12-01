// Description: Verify clicking 'Appointment Types' in the sidebar expands the Practice Setup submenu.
// Command: npx playwright test appttypes.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Practice Setup/Schedule/Appointment Types', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.setPracticeName').click();

    await page.locator('.setPracticeName').locator('[data-menu="schedule"]').click();

    await page.locator('.setPracticeName').locator('.index').click();

    await expect(page).toHaveURL(/appointment\/index/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
