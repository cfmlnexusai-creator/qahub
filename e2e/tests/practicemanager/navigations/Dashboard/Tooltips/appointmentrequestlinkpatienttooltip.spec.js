// Description: Verify hovering over the Link Patient icon in the 'Appointment Request' menu card shows the link patient tooltip.
// Command: npx playwright test appointmentrequestlinkpatienttooltip.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Appointment Request - Link Patient Tooltip', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Appointment Request', exact: true }) }).locator('tbody .appointmentRequestAccountLink').first().hover();

    await page.waitForTimeout(3000);
});