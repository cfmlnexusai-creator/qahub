// Description: Verify selecting a status option in Appointment Request updates via the status endpoint and restores the original status.
// Command: npx playwright test appointmentrequeststatusselect.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Appointment Request - Row Status Selection', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    const combobox = page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Appointment Request', exact: true }) }).locator('tbody tr').first().getByRole('combobox');
    if ((await combobox.count()) > 0) {
        const originalStatus = (await combobox.innerText()).trim();
        const targetOption = originalStatus === 'Scheduled' ? 'Reviewed' : 'Scheduled';

        await combobox.click();
        await Promise.all([
            page.waitForResponse((res) => res.url().includes('/uidashboard/updateAppointmentRequestStatus') && res.status() === 200),
            page.locator('.select2-container--open').getByRole('option', { name: targetOption, exact: true }).click(),
        ]);
        await expect(combobox).toContainText(targetOption);

        await page.waitForTimeout(2000);

        await combobox.click();
        await Promise.all([
            page.waitForResponse((res) => res.url().includes('/uidashboard/updateAppointmentRequestStatus') && res.status() === 200),
            page.locator('.select2-container--open').getByRole('option', { name: originalStatus, exact: true }).click(),
        ]);
        await expect(combobox).toContainText(originalStatus);
    }
});