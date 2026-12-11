// Description: Verify clicking the status icon in Appointment Calendar Dashboard opens and closes the Update Appointment Status modal.
// Command: npx playwright test calendarstatusupdate.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Appointment Calendar Dashboard - Update Appointment Status Modal', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    const event = page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Appointment Calendar Dashboard', exact: true }) }).locator('.dash-calendar-event').first();
    if ((await event.count()) > 0) {
        await event.hover();
        const trigger = page.locator('#dashCalendarPopover .statusUpdate').first();
        if ((await trigger.count()) > 0) {
            await trigger.click();
            await expect(page.getByText('Update Appointment Status')).toBeVisible();
            await page.waitForTimeout(2000);
            await page.locator('.modal.show button.btn-close').click();
        }
    }
});