// Description: Verify clicking 'Templates' in the sidebar expands the Practice Setup submenu.
// Command: npx playwright test workflowtemplates.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Practice Setup/Work Flow/Templates', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.setPracticeName').click();

    await page.locator('.setPracticeName').locator('[data-menu="workflow_s2"]').click();

    await page.locator('.setPracticeName').locator('.templates').click();

    await expect(page).toHaveURL(/workflow\/workflowTemplates/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
