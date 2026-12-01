// Description: Verify clicking 'Help Center' in the sidebar navigates to the Help Center page.
// Command: npx playwright test helpcenter.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Help Center', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.side-menu').getByText('Help Center', { exact: true }).click();

    await expect(page).toHaveURL(/help/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});