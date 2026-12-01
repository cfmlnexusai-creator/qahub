// Description: Verify clicking 'Providers' in the sidebar expands the Practice Setup submenu.
// Command: npx playwright test providers.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Practice Setup/Providers', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.setPracticeName').click();

    await page.locator('.setPracticeName').locator('.providers').click();

    await expect(page).toHaveURL(/practiceSetup\/providers/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
