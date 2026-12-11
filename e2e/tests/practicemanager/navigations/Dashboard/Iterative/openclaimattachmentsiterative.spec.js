// Description: Verify Open Claim Attachments - Claim ID (Iterative) iteratively across all table rows.
// Command: npx playwright test openclaimattachmentsiterative.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Open Claim Attachments - Claim ID (Iterative)', async ({ page }) => {
    test.setTimeout(0);

    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard', {
        waitUntil: 'networkidle',
    });

    const rows = page
        .locator('.dashboard-sortable-widget')
        .filter({ has: page.getByRole('heading', { name: 'Open Claim Attachments', exact: true }) })
        .locator('tbody tr');

    await expect(rows.first()).toBeVisible();

    const rowCount = await rows.count();
    for (let i = 0; i < rowCount; i++) {
        const row = rows.nth(i);
        if ((await row.locator('.dt-empty').count()) > 0) continue;

        const link = row.getByRole('link').first();
        if ((await link.count()) === 0) continue;

        await link.evaluate((el) =>
            el.scrollIntoView({ block: 'center', behavior: 'instant' })
        );
        await page.waitForTimeout(500);

        const [newPage] = await Promise.all([
            page.waitForEvent('popup'),
            link.click(),
        ]);

        await expect(newPage).toHaveURL(/patients\/patientClaims\/account_identifier/);

        await newPage.waitForTimeout(5000);

        await newPage.close();
    }
});
