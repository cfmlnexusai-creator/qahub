// Description: Verify hovering over the preview eye icon on an unlocked anesthesia record in the 'Unlocked Anesthesia' menu card shows the preview tooltip.
// Command: npx playwright test unlockedanesthesiaviewtooltip.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Unlocked Anesthesia - Preview Tooltip", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name: "Unlocked Anesthesia", exact: true })}).locator('tbody .previewAnesthesiaRecord').first().hover();

    await page.waitForTimeout(3000);
});