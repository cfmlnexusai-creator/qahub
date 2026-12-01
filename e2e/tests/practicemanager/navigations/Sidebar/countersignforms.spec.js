// Description: Verify clicking 'Countersign Forms' in the sidebar expands the Forms submenu.
// Command: npx playwright test countersignforms.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Forms/Countersign Forms', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.Forms').click();

    await page.locator('.completedForm').click();

    await expect(page).toHaveURL(/Forms\/completedForm/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});