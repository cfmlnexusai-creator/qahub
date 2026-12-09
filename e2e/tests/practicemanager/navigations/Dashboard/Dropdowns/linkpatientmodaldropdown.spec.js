// Description: Verify opening the Table Length dropdown in the Link Patient Account modal, selecting an option, and closing without updating.
// Command: npx playwright test linkpatientmodaldropdown.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Link Patient Account Modal - Table Length Dropdown', async ({ page }) => {
    test.slow();

    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard', {
        waitUntil: 'domcontentloaded',
    });
    await page.waitForTimeout(2000);

    const trigger = page
        .locator('.dashboard-sortable-widget')
        .filter({ has: page.getByRole('heading', { name: 'Appointment Request', exact: true }) })
        .locator('tbody .appointmentRequestAccountLink')
        .first();

    if ((await trigger.count()) > 0) {
        await trigger.click();
        await expect(page.locator('#appointmentRequestPatientLinkModal')).toBeVisible();
        await page.waitForTimeout(1500);

        const lengthSelect = page.locator('#appointmentRequestPatientLinkModal #dt-length-0');
        await expect(lengthSelect).toBeVisible();
        await lengthSelect.selectOption({ index: 0 });
        await page.waitForTimeout(1000);

        await page.locator('#appointmentRequestPatientLinkModal button.btn-close').click();
    }
});