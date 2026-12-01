// Description: Verify clicking 'Instructions' in the sidebar expands the Practice Setup submenu.
// Command: npx playwright test instructions.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Practice Setup/Instructions', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.setPracticeName').click();

    await page.locator('.setPracticeName').locator('.instructions').click();

    await expect(page).toHaveURL(/instructions/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
