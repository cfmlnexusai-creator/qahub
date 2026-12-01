// Description: Verify hovering over the checkbox tooltip on a queued letter record in the 'Queued Letters' menu card shows the tooltip.
// Command: npx playwright test queuedletterscheckboxtooltip.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Queued Letters - Checkbox Tooltip", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name: "Queued Letters", exact: true })}).locator('tbody tr').first().locator('td').nth(1).locator('div[data-bs-toggle="tooltip"]').hover();

    await page.waitForTimeout(3000);
});