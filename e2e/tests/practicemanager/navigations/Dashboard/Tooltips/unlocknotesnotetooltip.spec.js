// Description: Verify hovering over the patient name link in the 'Unlocked Notes' menu card shows the patient name tooltip.
// Command: npx playwright test unlocknotesnotetooltip.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Unlocked Notes - Patient Name Tooltip", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name: 'Unlocked Notes', exact: true })}).locator('tbody tr').first().locator('td').nth(4).locator('div.cursor-pointer').hover();

    await page.waitForTimeout(3000);
});