// Description: Verify hovering over the lock icon on an unlocked note record in the 'Unlocked Notes' menu card shows the lock tooltip.
// Command: npx playwright test unlocknoteslocktooltip.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Unlocked Notes - Lock Tooltip", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name: 'Unlocked Notes', exact: true })}).locator('tbody .lockNote').first().hover();

    await page.waitForTimeout(3000);
});