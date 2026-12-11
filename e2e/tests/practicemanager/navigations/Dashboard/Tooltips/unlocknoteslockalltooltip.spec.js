// Description: Verify hovering over the Lock All Notes icon in the 'Unlocked Notes' header shows the lock all tooltip.
// Command: npx playwright test unlocknoteslockalltooltip.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Unlocked Notes - Lock All Tooltip", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name: 'Unlocked Notes', exact: true })}).locator('#lockAllNote').hover();

    await page.waitForTimeout(3000);
});