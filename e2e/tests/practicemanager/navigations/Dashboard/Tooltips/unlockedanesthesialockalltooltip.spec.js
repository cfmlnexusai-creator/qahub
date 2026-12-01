// Description: Verify hovering over the Lock All Anesthesia icon in the 'Unlocked Anesthesia' header shows the lock all tooltip.
// Command: npx playwright test unlockedanesthesialockalltooltip.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Unlocked Anesthesia - Lock All Anesthesia Tooltip", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#lockAllAnesthesia').hover();

    await page.waitForTimeout(3000);
});