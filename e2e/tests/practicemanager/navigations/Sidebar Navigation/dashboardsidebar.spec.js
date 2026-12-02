// Description: Verify clicking 'Dashboard' in the sidebar navigates to the Dashboard page.
// Command: npx playwright test dashboardsidebar.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Dashboard', async ({ page }) => {
    test.slow();

    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard', {
        waitUntil: 'domcontentloaded',
    });

    const link = page.locator('.side-menu').getByText('Dashboard', { exact: true });
    await expect(link).toBeVisible();
    await link.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await link.click();

    await expect(page).toHaveURL(/dashboard/);

    await page.waitForTimeout(4000);
});