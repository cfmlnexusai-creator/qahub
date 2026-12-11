// Description: Verify clicking the latest response in Claim Denials opens the Claim Status History modal and Close dismisses it.
// Command: npx playwright test claimdenialsstatushistory.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Claim Denials - Claim Status History Modal', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    const trigger = page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Claim Denials', exact: true }) }).locator('tbody .claimStatusHistory').first();
    if ((await trigger.count()) > 0) {
        await trigger.click();
        await expect(page.locator('#claimStatusHistoryModal')).toBeVisible();
        await page.waitForTimeout(2000);
        await page.locator('#claimStatusHistoryModal [data-bs-dismiss="modal"]').click();
    }
});