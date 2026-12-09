// Description: Verify opening the Font Selector dropdown in the Signature modal, selecting the first option, and closing without updating.
// Command: npx playwright test signaturemodaldropdown.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Signature Modal - Font Selector Dropdown', async ({ page }) => {
    test.slow();

    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard', {
        waitUntil: 'domcontentloaded',
    });
    await page.waitForTimeout(2000);

    const trigger = page
        .locator('.dashboard-sortable-widget')
        .filter({ has: page.getByRole('heading', { name: 'Treatment Plans', exact: true }) })
        .locator('tbody .fa-file-signature')
        .first();

    if ((await trigger.count()) > 0) {
        await trigger.click();
        await page.locator('#signtreatmentplanModal .signContent').click();
        await expect(page.locator('#signatureModal')).toBeVisible();
        await page.waitForTimeout(1000);

        await page
            .locator('#signatureModal #fontSelector + .select2-container [role="combobox"]')
            .click();
        await page.waitForTimeout(1500);

        const firstOption = page.locator('.select2-container--open .select2-results__option').first();
        await expect(firstOption).toBeVisible();
        await firstOption.click();
        await page.waitForTimeout(1000);

        await page.locator('#signatureModal button.resetsign').click();
        await page.locator('#signtreatmentplanModal button.btn-close').click();
    }
});