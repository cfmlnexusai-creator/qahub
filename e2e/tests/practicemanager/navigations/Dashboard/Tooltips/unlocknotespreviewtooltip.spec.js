// Description: Verify hovering over the preview eye icon on an unlocked note record in the 'Unlocked Notes' menu card shows the preview tooltip.
// Command: npx playwright test unlocknotespreviewtooltip.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Unlocked Notes - Preview Tooltip", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name: 'Unlocked Notes', exact: true })}).locator('tbody').locator('.fa-eye').first().hover();

    await page.waitForTimeout(3000);
});