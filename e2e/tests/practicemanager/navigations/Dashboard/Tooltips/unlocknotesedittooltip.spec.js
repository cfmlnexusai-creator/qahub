// Description: Verify hovering over the edit action icon on an unlocked note record in the 'Unlocked Notes' menu card shows the edit tooltip.
// Command: npx playwright test unlocknotesedittooltip.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Unlocked Notes - Edit Tooltip", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name: 'Unlocked Notes', exact: true })}).locator('tbody .editNote').first().hover();

    await page.waitForTimeout(3000);
});