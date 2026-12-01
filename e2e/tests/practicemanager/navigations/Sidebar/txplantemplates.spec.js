// Description: Verify clicking 'TX Plan Templates' in the sidebar expands the Practice Setup submenu.
// Command: npx playwright test txplantemplates.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Practice Setup/EMR/TX Plan Templates', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.setPracticeName').click();

    await page.locator('.setPracticeName').locator('[data-menu="emr"]').click();

    await page.locator('.setPracticeName').locator('.tx_treatmentPlans').click();

    await expect(page).toHaveURL(/patientEmr\/tx_treatmentPlans/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
