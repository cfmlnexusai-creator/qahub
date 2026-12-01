// Description: Verify clicking 'Referral Form' in the sidebar expands the Practice Setup submenu.
// Command: npx playwright test referralform.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Practice Setup/Referral Form', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.setPracticeName').click();

    await page.locator('.setPracticeName').locator('.referralForm').click();

    await expect(page).toHaveURL(/referralForm/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
