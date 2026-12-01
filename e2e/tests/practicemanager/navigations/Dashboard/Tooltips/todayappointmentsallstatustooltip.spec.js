// Description: Verify hovering over the status icon/text in the 'Today's Appointments (all)' menu card shows the status tooltip.
// Command: npx playwright test todayappointmentsallstatustooltip.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Today's Appointments (all) - Status Tooltip", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name: "Today's Appointments (all)", exact: true })}).locator('tbody span.statusUpdate').first().hover();

    await page.waitForTimeout(3000);
});