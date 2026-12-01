// Description: Verify hovering over a truncated detail tooltip in the 'Appointment Request' menu card.
// Command: npx playwright test appointmentrequesttooltip.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Appointment Request - Details Tooltip', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Appointment Request', exact: true }) }).locator('tbody .appointmentRequestDetails').first().hover();

    await page.waitForTimeout(3000);
});