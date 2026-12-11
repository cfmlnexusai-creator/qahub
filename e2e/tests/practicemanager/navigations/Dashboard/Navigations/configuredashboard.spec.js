// Description: Verify clicking the 'Configure Dashboard' link in the empty dashboard state navigates to user dashboard configuration.
// Command: npx playwright test configuredashboard.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Dashboard Empty State - Configure Dashboard', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    const link = page.locator('.dashboard-empty-state a', { hasText: 'Configure Dashboard' });
    if ((await link.count()) > 0) {
        await link.click();
        await expect(page).toHaveURL(/settings\/addUpdateUser\/userId/);
        await page.waitForTimeout(5000);
    }
});