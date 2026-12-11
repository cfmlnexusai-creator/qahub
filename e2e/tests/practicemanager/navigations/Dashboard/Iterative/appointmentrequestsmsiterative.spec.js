// Description: Verify Appointment Request - Phone (Iterative) iteratively across all table rows.
// Command: npx playwright test appointmentrequestsmsiterative.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Appointment Request - Phone (Iterative)', async ({ page }) => {
    test.setTimeout(0);

    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard', {
        waitUntil: 'networkidle',
    });

    const rows = page
        .locator('.dashboard-sortable-widget')
        .filter({ has: page.getByRole('heading', { name: 'Appointment Request', exact: true }) })
        .locator('tbody tr');

    await expect(rows.first()).toBeVisible();

    const rowCount = await rows.count();
    for (let i = 0; i < rowCount; i++) {
        const row = rows.nth(i);
        if ((await row.locator('.dt-empty').count()) > 0) continue;

        const trigger = row.locator('.patientTextSms');
        if ((await trigger.count()) === 0) continue;

        await trigger.evaluate((el) =>
            el.scrollIntoView({ block: 'center', behavior: 'instant' })
        );
        await page.waitForTimeout(500);

        await trigger.click();

        await page.waitForTimeout(1000);

        if (await page.locator('.modal.show').getByRole('heading', { name: 'Send Message' }).isVisible()) {
            await page.waitForTimeout(3000);

            await page.locator('.modal.show button.btn-close').click();
            await expect(page.locator('.modal.show')).toHaveCount(0);
        }
    }
});