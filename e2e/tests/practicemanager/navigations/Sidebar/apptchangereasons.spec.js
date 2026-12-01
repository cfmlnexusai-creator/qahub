// Description: Verify clicking 'Appointment Change Reasons' in the sidebar expands the Practice Setup submenu.
// Command: npx playwright test apptchangereasons.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Practice Setup/Schedule/Appointment Change Reasons', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.setPracticeName').click();

    await page.locator('.setPracticeName').locator('[data-menu="schedule"]').click();

    await page.locator('.setPracticeName').locator('.changeReason').click();

    await expect(page).toHaveURL(/appointment\/changeReason/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
