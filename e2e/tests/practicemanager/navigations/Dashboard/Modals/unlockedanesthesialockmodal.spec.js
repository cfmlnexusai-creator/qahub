// Description: Verify confirming Lock Anesthesia in Unlocked Anesthesia opens the Lock Anesthesia modal and nested Review your signature modal, and closing both works cleanly.
// Command: npx playwright test unlockedanesthesialockmodal.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Unlocked Anesthesia - Lock Modal and Nested Signature Modal', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    const trigger = page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Unlocked Anesthesia', exact: true }) }).locator('tbody .lockAnesthesia').first();
    if ((await trigger.count()) > 0) {
        await trigger.click();
        await expect(page.getByText('Are you sure you want to lock and sign this anesthesia note?', { exact: true })).toBeVisible();
        await page.getByRole('button', { name: 'Lock Anesthesia', exact: true }).click();
        await expect(page.locator('#anesthesiaModal')).toBeVisible();
        await page.locator('#anesthesiaModal .signContent').click();
        await expect(page.locator('#signatureModal')).toBeVisible();
        await page.waitForTimeout(2000);
        await page.locator('#signatureModal button.resetsign').click();
        await expect(page.locator('#signatureModal')).toBeHidden();
        await page.locator('#anesthesiaModal .modal-footer [data-bs-dismiss="modal"]').click();
        await expect(page.locator('#anesthesiaModal')).toBeHidden();
    }
});