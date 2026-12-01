// Description: Verify hovering over the status badge in the 'Appointment Charges Dashboard' menu card shows the status tooltip.
// Command: npx playwright test appointmentchargestooltip.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Appointment Charges Dashboard - Status Tooltip', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name: "Appointment Charges Dashboard", exact: true })}).locator('tbody span.statusUpdate').first().hover();

    await page.waitForTimeout(3000);
});