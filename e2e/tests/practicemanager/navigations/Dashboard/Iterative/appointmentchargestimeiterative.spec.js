// Description: Verify Appointment Charges Dashboard - Appointment Time (Iterative) iteratively across all table rows.
// Command: npx playwright test appointmentchargestimeiterative.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Appointment Charges Dashboard - Appointment Time (Iterative)', async ({ page }) => {
    test.setTimeout(0);

    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard', {
        waitUntil: 'networkidle',
    });

    const rows = page
        .locator('.dashboard-sortable-widget')
        .filter({ has: page.getByRole('heading', { name: 'Appointment Charges Dashboard', exact: true }) })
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

        await link.click();

        await expect(page).toHaveURL(/appointment\/ScheduleView\/appointment_identifier/);

        await page.waitForTimeout(5000);

        await page.goBack({ waitUntil: 'networkidle' });

        await page.waitForTimeout(2000);
    }
});
