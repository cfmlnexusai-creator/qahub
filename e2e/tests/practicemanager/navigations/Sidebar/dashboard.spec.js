// Description: Verify clicking 'Dashboard' in the sidebar navigates to the Dashboard page.
// Command: npx playwright test dashboard.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Dashboard', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.side-menu').getByText('Dashboard', { exact: true }).click();

    await expect(page).toHaveURL(/dashboard/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});