// Description: Verify clicking 'Notifications' in the sidebar expands the Practice Setup submenu.
// Command: npx playwright test notifications.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Practice Setup/Messaging/Notifications', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.setPracticeName').click();

    await page.locator('.setPracticeName').locator('[data-menu="messaging"]').click();

    await page.locator('.setPracticeName').locator('.notifications').click();

    await expect(page).toHaveURL(/notifications/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
