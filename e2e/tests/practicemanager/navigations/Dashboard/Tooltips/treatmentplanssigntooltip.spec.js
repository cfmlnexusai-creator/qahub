// Description: Verify hovering over the Sign Treatment Plan icon tooltip in the 'Treatment Plans' menu card.
// Command: npx playwright test treatmentplanssigntooltip.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Treatment Plans - Sign Tooltip', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Treatment Plans', exact: true }) }).locator('tbody .fa-file-signature').first().hover();

    await expect(page.getByRole('tooltip')).toBeVisible();

    await page.waitForTimeout(3000);
});