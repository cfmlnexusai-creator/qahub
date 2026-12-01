// Description: Verify hovering over the description tooltip in the 'Treatment Plans' menu card.
// Command: npx playwright test treatmentplanstooltip.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Treatment Plans - Description Tooltip', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Treatment Plans', exact: true }) }).locator('tbody span[data-bs-toggle="tooltip"]').first().hover();

    await page.waitForTimeout(3000);
});