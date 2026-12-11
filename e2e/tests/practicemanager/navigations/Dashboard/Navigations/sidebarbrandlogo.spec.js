// Description: Verify clicking the sidebar brand logo link reloads and keeps the user on the dashboard.
// Command: npx playwright test sidebarbrandlogo.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Brand Logo Link', async ({ page }) => {
    test.slow();
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard', {
        waitUntil: 'load',
    });
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);

    const brandLogo = page.locator('#sidebar a.brand').first();
    await expect(brandLogo).toBeVisible();
    await brandLogo.click();
    await page.waitForLoadState('load');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    await expect(page).toHaveURL(/\/dashboard/);
});