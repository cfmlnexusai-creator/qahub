// Description: Verify clicking 'Request Form' in the sidebar expands the Practice Setup submenu.
// Command: npx playwright test requestform.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Practice Setup/Request Form', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.setPracticeName').click();

    await page.locator('.setPracticeName').locator('.requestForm').click();

    await expect(page).toHaveURL(/practiceSetup\/requestForm/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
