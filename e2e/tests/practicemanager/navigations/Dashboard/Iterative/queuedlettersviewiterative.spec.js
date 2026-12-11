// Description: Verify Queued Letters - Action View (Iterative) iteratively across all table rows.
// Command: npx playwright test queuedlettersviewiterative.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Queued Letters - Action View (Iterative)', async ({ page }) => {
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

        const link = row.locator('.viewPatientLetter');
        if ((await link.count()) === 0) continue;

        await link.evaluate((el) =>
            el.scrollIntoView({ block: 'center', behavior: 'instant' })
        );
        await page.waitForTimeout(500);

        const [newPage] = await Promise.all([
            page.waitForEvent('popup'),
            link.click(),
        ]);

        await expect(newPage).toHaveURL(/viewLetter\/id/);

        await newPage.waitForTimeout(5000);

        await newPage.close();
    }
});
