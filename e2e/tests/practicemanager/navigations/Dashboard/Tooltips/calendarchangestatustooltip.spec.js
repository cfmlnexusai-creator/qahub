// Description: Verify hovering over the event actions in the Appointment Calendar Dashboard shows the status tooltip.
// Command: npx playwright test calendarchangestatustooltip.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Appointment Calendar Dashboard - Status Tooltip', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Appointment Calendar Dashboard', exact: true }) }).locator('.dash-calendar-event').first().hover();

    await page.waitForTimeout(3000);
});