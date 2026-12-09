// Description: Verify confirming Lock Note in Unlocked Notes opens the Lock Clinical Notes modal and nested Review your signature modal, and closing both works cleanly.
// Command: npx playwright test unlocknoteslockmodal.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Unlocked Notes - Lock Modal and Nested Signature Modal', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    const trigger = page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Unlocked Notes', exact: true }) }).locator('tbody .lockNote').first();
    if ((await trigger.count()) > 0) {
        await trigger.click();
        await expect(page.getByText('Are you sure you want to lock and sign this note?', { exact: true })).toBeVisible();
        await page.getByRole('button', { name: 'Lock Note', exact: true }).click();
        await expect(page.locator('#exampleModal')).toBeVisible();
        await page.locator('#exampleModal .signContent').click();
        await expect(page.locator('#signatureModal')).toBeVisible();
        await page.waitForTimeout(2000);
        await page.locator('#signatureModal button.resetsign').click();
        await expect(page.locator('#signatureModal')).toBeHidden();
        await page.locator('#exampleModal .modal-footer [data-bs-dismiss="modal"]').click();
        await expect(page.locator('#exampleModal')).toBeHidden();
    }
});