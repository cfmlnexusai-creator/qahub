// Description: Verify Today's Appointments (provider dependent) - Images View All link iteratively across all table rows.
// Command: npx playwright test todayappointmentsproviderimageslinkiterative.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Today's Appointments (provider dependent) - Images View All (Iterative)", async ({ page }) => {
    test.setTimeout(0);

    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard', {
        waitUntil: 'networkidle',
    });

    const rows = page
        .locator('.dashboard-sortable-widget')
        .filter({
            has: page.getByRole('heading', {
                name: "Today's Appointments (provider dependent)",
                exact: true,
            }),
        })
        .locator('tbody tr');

    await expect(rows.first()).toBeVisible();

    const rowCount = await rows.count();
    for (let i = 0; i < rowCount; i++) {
        const row = rows.nth(i);
        if ((await row.locator('.dt-empty').count()) > 0) continue;

        const icon = row.locator('span.patient-image-icon');
        if ((await icon.count()) === 0) continue;

        await icon.evaluate((el) =>
            el.scrollIntoView({ block: 'center', behavior: 'instant' })
        );
        await page.waitForTimeout(500);

        await icon.hover();

        await expect(
            page.locator('#patientImagePanel .patient-img-panel-spinner').first()
        ).toBeHidden();

        const viewAll = page.locator('a.patient-img-panel-viewall').first();
        await expect(viewAll).toBeVisible();

        const [newPage] = await Promise.all([
            page.waitForEvent('popup'),
            viewAll.click(),
        ]);

        await expect(newPage).toHaveURL(/patients\/images\/account_identifier/);

        await newPage.waitForTimeout(5000);

        await newPage.close();
    }
});
