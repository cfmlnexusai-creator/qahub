// Description: Verify clicking 'Referrals' in the sidebar expands the Practice Setup submenu.
// Command: npx playwright test referrals.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Practice Setup/Referrals', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.setPracticeName').click();

    await page.locator('.setPracticeName').locator('.Referral').click();

    await expect(page).toHaveURL(/Referral/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
