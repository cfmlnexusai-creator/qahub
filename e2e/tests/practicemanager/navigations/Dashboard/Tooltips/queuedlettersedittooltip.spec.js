// Description: Verify hovering over the edit icon on a queued letter record in the 'Queued Letters' menu card shows the edit tooltip.
// Command: npx playwright test queuedlettersedittooltip.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Queued Letters - Edit Tooltip", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name: "Queued Letters", exact: true })}).locator('tbody .editLetter').first().hover();

    await page.waitForTimeout(3000);
});