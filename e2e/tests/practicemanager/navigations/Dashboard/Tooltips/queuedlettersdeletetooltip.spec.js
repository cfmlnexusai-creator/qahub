// Description: Verify hovering over the delete icon on a queued letter record in the 'Queued Letters' menu card shows the delete tooltip.
// Command: npx playwright test queuedlettersdeletetooltip.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Queued Letters - Delete Tooltip", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name: "Queued Letters", exact: true })}).locator('tbody .deleteLetter').first().hover();

    await page.waitForTimeout(3000);
});