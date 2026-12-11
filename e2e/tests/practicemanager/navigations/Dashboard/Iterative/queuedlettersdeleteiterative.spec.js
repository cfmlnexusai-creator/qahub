// Description: Verify Queued Letters - Delete (Iterative) iteratively across all table rows.
// Command: npx playwright test queuedlettersdeleteiterative.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Queued Letters - Delete (Iterative)', async ({ page }) => {
    test.setTimeout(0);

    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard', {
        waitUntil: 'networkidle',
    });

    const rows = page
        .locator('.dashboard-sortable-widget')
        .filter({ has: page.getByRole('heading', { name: 'Queued Letters', exact: true }) })
        .locator('tbody tr');

    await expect(rows.first()).toBeVisible();

    const rowCount = await rows.count();
    for (let i = 0; i < rowCount; i++) {
        const row = rows.nth(i);
        if ((await row.locator('.dt-empty').count()) > 0) continue;

        const trigger = row.locator('.deleteLetter');
        if ((await trigger.count()) === 0) continue;

        await trigger.evaluate((el) =>
            el.scrollIntoView({ block: 'center', behavior: 'instant' })
        );
        await page.waitForTimeout(500);

        await trigger.click();

        await expect(page.getByRole('dialog', { name: 'Delete Letter?' })).toBeVisible();

        await page.waitForTimeout(3000);

        await page.getByRole('button', { name: 'No', exact: true }).click();
        await expect(page.getByRole('dialog', { name: 'Delete Letter?' })).toBeHidden();
    }
});