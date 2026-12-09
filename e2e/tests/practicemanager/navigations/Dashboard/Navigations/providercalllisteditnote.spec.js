// Description: Verify confirming 'Call Completed ?' and clicking 'Edit' in Provider Call List navigates to the clinical call note editor.
// Command: npx playwright test providercalllisteditnote.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Provider Call List - Edit Call Note', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    const trigger = page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Provider Call List', exact: true }) }).locator('tbody .callCompleted').first();
    if ((await trigger.count()) > 0) {
        await trigger.click();
        await expect(page.getByText('Call Completed ?', { exact: true })).toBeVisible();
        await page.getByRole('button', { name: 'Yes', exact: true }).click();
        await expect(page.getByText('Edit Call Note or Save Call Note', { exact: true })).toBeVisible();
        await page.getByRole('button', { name: 'Edit', exact: true }).click();
        await expect(page).toHaveURL(/emrNote\/addEmrNote\/account_identifier\/.*\/noteType\/clinical_notes\?returnTo=dashboard/);
        await page.waitForTimeout(5000);
    }
});