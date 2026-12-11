// Description: Verify clicking all status dropdowns in the 'Appointment Request' menu card.
// Command: npx playwright test appointmentrequestdropdown.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Appointment Request - Status', async ({ page }) => {
    test.setTimeout(0);

    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard', {
        waitUntil: 'networkidle',
    });

    const rows = page
        .locator('.dashboard-sortable-widget')
        .filter({ has: page.getByRole('heading', { name: 'Appointment Request', exact: true }) })
        .locator('tbody tr');

    await expect(rows.first()).toBeVisible();

    const options = ['New', 'Reviewed', 'Scheduled', 'Archived'];
    const rowCount = await rows.count();

    for (let i = 0; i < rowCount; i++) {
        const row = rows.nth(i);
        if ((await row.locator('.dt-empty').count()) > 0) continue;

        const dropdown = row.getByRole('combobox');
        if ((await dropdown.count()) === 0) continue;

        await dropdown.evaluate((el) =>
            el.scrollIntoView({ block: 'center', behavior: 'instant' })
        );
        await page.waitForTimeout(500);

        await dropdown.click();
        await expect(dropdown).toHaveAttribute('aria-expanded', 'true');

        for (const option of options) {
            await expect(
                page.locator('.select2-container--open').getByRole('option', { name: option })
            ).toBeVisible();
        }

        await page.waitForTimeout(2000);
        await page.keyboard.press('Escape');
        await expect(dropdown).toHaveAttribute('aria-expanded', 'false');
    }
});
