// Description: Verify clicking 'Materials' in the sidebar expands the Practice Setup submenu.
// Command: npx playwright test emrmaterials.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Practice Setup/EMR/Materials', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.setPracticeName').click();

    await page.locator('.setPracticeName').locator('[data-menu="emr"]').click();

    await page.locator('.setPracticeName').locator('.materials').click();

    await expect(page).toHaveURL(/materialsCategory/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
