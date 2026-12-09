// Description: Verify opening and closing the nested Review your signature modal from inside the Sign Treatment Plan modal.
// Command: npx playwright test treatmentplanssignaturemodal.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Treatment Plans - Nested Signature Modal', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    const trigger = page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Treatment Plans', exact: true }) }).locator('tbody .fa-file-signature').first();
    if ((await trigger.count()) > 0) {
        await trigger.click();
        await expect(page.locator('#signtreatmentplanModal')).toBeVisible();
        await page.locator('#signtreatmentplanModal .signContent').click();
        await expect(page.locator('#signatureModal')).toBeVisible();
        await page.waitForTimeout(2000);
        await page.locator('#signatureModal button.resetsign').click();
        await expect(page.locator('#signatureModal')).toBeHidden();
        await page.locator('#signtreatmentplanModal .modal-footer [data-bs-dismiss="modal"]').click();
        await expect(page.locator('#signtreatmentplanModal')).toBeHidden();
    }
});