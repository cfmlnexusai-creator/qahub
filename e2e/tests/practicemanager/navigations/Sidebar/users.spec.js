// Description: Verify clicking 'Users' in the sidebar expands the Practice Setup submenu.
// Command: npx playwright test users.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Practice Setup/Users', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.setPracticeName').click();

    await page.locator('.setPracticeName').locator('.Users').click();

    await expect(page).toHaveURL(/settings\/listUsers/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
