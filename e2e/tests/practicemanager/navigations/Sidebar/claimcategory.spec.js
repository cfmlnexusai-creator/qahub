// Description: Verify clicking 'Claim Category' in the sidebar expands the Practice Setup submenu.
// Command: npx playwright test claimcategory.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Practice Setup/Insurance/Claim Category', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.setPracticeName').click();

    await page.locator('.setPracticeName').locator('[data-menu="Insurance"]').click();

    await page.locator('.setPracticeName').locator('.ClaimCategory').click();

    await expect(page).toHaveURL(/practiceSetup\/ClaimCategory/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
