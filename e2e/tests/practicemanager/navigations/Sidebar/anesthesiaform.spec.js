// Description: Verify clicking 'Anesthesia Form' in the sidebar expands the Practice Setup submenu.
// Command: npx playwright test anesthesiaform.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Practice Setup/EMR/Anesthesia Form', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.setPracticeName').click();

    await page.locator('.setPracticeName').locator('[data-menu="emr"]').click();

    await page.locator('.setPracticeName').locator('.anesthesiaForm').click();

    await expect(page).toHaveURL(/anesthesia/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});