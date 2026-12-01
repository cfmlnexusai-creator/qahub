// Description: Verify clicking 'Office Settings' in the sidebar expands the Practice Setup submenu.
// Command: npx playwright test officesettings.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Practice Setup/Office Settings', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.setPracticeName').click();

    await page.locator('.setPracticeName').locator('.locationSettings').click();

    await expect(page).toHaveURL(/settings\/listMerchants/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
