// Description: Verify clicking 'Appointment Dependencies' in the sidebar expands the Practice Setup submenu.
// Command: npx playwright test apptdependencies.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Practice Setup/Schedule/Appointment Dependencies', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.setPracticeName').click();

    await page.locator('.setPracticeName').locator('[data-menu="schedule"]').click();

    await page.locator('.setPracticeName').locator('.dependencies').click();

    await expect(page).toHaveURL(/appointment\/dependencies/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
