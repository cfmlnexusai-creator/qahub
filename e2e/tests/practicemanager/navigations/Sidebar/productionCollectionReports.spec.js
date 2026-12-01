// Description: Verify clicking 'Production Collection Reports' in the sidebar expands the Reporting submenu.
// Command: npx playwright test productioncollectionReports.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Reporting/Financial/Production Collection Reports', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.practiceReports').click();

    await page.locator('.practiceReports').getByRole('listitem').filter({ hasText: 'Financial' }).click();

    await page.locator('.productionCollectionReports').click();

    await expect(page).toHaveURL(/practiceReports\/productionCollectionReports/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});