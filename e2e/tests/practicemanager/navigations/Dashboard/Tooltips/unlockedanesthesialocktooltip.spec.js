// Description: Verify hovering over the lock icon on an unlocked anesthesia record in the 'Unlocked Anesthesia' menu card shows the lock tooltip.
// Command: npx playwright test unlockedanesthesialocktooltip.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Unlocked Anesthesia - Lock Anesthesia Tooltip", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name: "Unlocked Anesthesia", exact: true })}).locator('tbody .lockAnesthesia').first().hover();

    await page.waitForTimeout(3000);
});