// Description: Verify Oldest Invoices - Action (Iterative) iteratively across all table rows.
// Command: npx playwright test oldestinvoicesiterative.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Oldest Invoices - Action (Iterative)', async ({ page }) => {
    test.setTimeout(0);

    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard', {
        waitUntil: 'networkidle',
    });

    const rows = page
        .locator('.dashboard-sortable-widget')
        .filter({ has: page.getByRole('heading', { name: 'Oldest Invoices', exact: true }) })
        .locator('tbody tr');

    await expect(rows.first()).toBeVisible();

    const rowCount = await rows.count();
    for (let i = 0; i < rowCount; i++) {
        const row = rows.nth(i);
        if ((await row.locator('.dt-empty').count()) > 0) continue;

        const actionLink = row.getByRole('link').first();
        if ((await actionLink.count()) > 0) {
            await actionLink.evaluate((el) =>
                el.scrollIntoView({ block: 'center', behavior: 'instant' })
            );
            await page.waitForTimeout(500);

            const pageEvent = page.waitForEvent('popup');
            await actionLink.click();
            const payPage = await pageEvent;
            await expect(payPage).toHaveURL(/invoicePay\/invoice/);
            await payPage.waitForTimeout(2000);
            await payPage.close();
        }

        const patientLink = row.getByRole('link').nth(1);
        if ((await patientLink.count()) > 0) {
            await patientLink.evaluate((el) =>
                el.scrollIntoView({ block: 'center', behavior: 'instant' })
            );
            await page.waitForTimeout(500);

            const pageEvent = page.waitForEvent('popup');
            await patientLink.click();
            const detailPage = await pageEvent;
            await expect(detailPage).toHaveURL(/invoices\/invoiceDetail\/recordid/);
            await detailPage.waitForTimeout(2000);
            await detailPage.close();
        }
    }
});