// Description: Verify clicking the first status dropdown in the 'Appointment Request' menu card.
// Command: npx playwright test appointmentrequeststatus.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Appointment Request - Status', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Appointment Request', exact: true }) }).locator('tbody tr').getByRole('combobox').first().click();

    await page.waitForTimeout(2000);

    await page.keyboard.press('Escape');
});