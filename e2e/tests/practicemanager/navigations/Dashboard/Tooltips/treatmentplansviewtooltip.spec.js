// Description: Verify hovering over the View Treatment Plan icon tooltip in the 'Treatment Plans' menu card.
// Command: npx playwright test treatmentplansviewtooltip.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Treatment Plans - View Tooltip', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Treatment Plans', exact: true }) }).locator('tbody .fa-eye').first().hover();

    await expect(page.getByRole('tooltip')).toBeVisible();

    await page.waitForTimeout(3000);
});