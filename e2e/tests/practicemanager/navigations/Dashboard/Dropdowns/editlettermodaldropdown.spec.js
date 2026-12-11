// Description: Verify opening the Insert Merge Field dropdown in the Edit Letter modal, selecting the first option, and closing without updating.
// Command: npx playwright test editlettermodaldropdown.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Edit Letter Modal - Insert Merge Field Dropdown', async ({ page }) => {
    test.slow();

    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard', {
        waitUntil: 'domcontentloaded',
    });
    await page.waitForTimeout(2000);

    const trigger = page
        .locator('.dashboard-sortable-widget')
        .filter({ has: page.getByRole('heading', { name: 'Queued Letters', exact: true }) })
        .locator('tbody .editLetter')
        .first();

    if ((await trigger.count()) > 0) {
        await trigger.click();
        await expect(page.locator('#editLetterModal')).toBeVisible();
        await page.waitForTimeout(1000);

        await page.locator('#insertMergeFieldBtn').click();
        await page.waitForTimeout(1500);

        const firstOption = page.locator('#mergeFieldDropdown button').first();
        await expect(firstOption).toBeVisible();
        await firstOption.click();
        await page.waitForTimeout(1000);

        await page.locator('#editLetterModal button.btn-close').click();
    }
});