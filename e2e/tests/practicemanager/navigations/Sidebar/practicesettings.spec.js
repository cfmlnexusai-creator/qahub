// Description: Verify clicking 'Practice Settings' in the sidebar expands the Practice Setup submenu.
// Command: npx playwright test practicesettings.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Practice Setup/Practice Settings', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.setPracticeName').click();

    await page.locator('.setPracticeName').locator('.practiceSettings').click();

    await expect(page).toHaveURL(/practiceSetup\/practiceSettings/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
