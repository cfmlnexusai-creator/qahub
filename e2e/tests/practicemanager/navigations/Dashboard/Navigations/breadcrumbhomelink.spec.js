// Description: Verify clicking the dashboard breadcrumb Home link reloads and keeps the user on the dashboard.
// Command: npx playwright test breadcrumbhomelink.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Breadcrumb - Home Link', async ({ page }) => {
    test.slow();
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard', {
        waitUntil: 'load',
    });
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);

    const homeLink = page.locator('ul.breadcrumbs a', { hasText: 'Home' }).first();
    await expect(homeLink).toBeVisible();
    await homeLink.click();
    await page.waitForLoadState('load');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    await expect(page).toHaveURL(/\/dashboard/);
});