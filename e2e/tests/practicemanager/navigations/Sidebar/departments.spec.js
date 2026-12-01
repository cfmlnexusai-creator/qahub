// Description: Verify clicking 'Departments' in the sidebar expands the Practice Setup submenu.
// Command: npx playwright test departments.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Practice Setup/Departments', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.setPracticeName').click();

    await page.locator('.setPracticeName').locator('.departments').click();

    await expect(page).toHaveURL(/practiceSetup\/departments/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
