// Description: Verify clicking 'Codes' in the sidebar expands the Practice Setup submenu.
// Command: npx playwright test feeschedulecodes.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Practice Setup/Fee Schedules/Codes', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.setPracticeName').click();

    await page.locator('.setPracticeName').locator('[data-menu="feeSchedule"]').click();

    await page.locator('.setPracticeName').locator('.codeSelection').click();

    await expect(page).toHaveURL(/practiceSetup\/codeSelection/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
