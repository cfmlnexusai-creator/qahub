// Description: Verify hovering a calendar event with images in Appointment Calendar Dashboard and clicking 'View all in chart' opens the patient images page in a new tab.
// Command: npx playwright test calendarpatientimages.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Appointment Calendar Dashboard - View all in chart', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    const event = page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Appointment Calendar Dashboard', exact: true }) }).locator('.dash-calendar-event').first();
    if ((await event.count()) > 0) {
        await event.hover();
        const imageIcon = page.locator('#dashCalendarPopover .patient-image-icon');
        if ((await imageIcon.count()) > 0) {
            await imageIcon.hover();
            await expect(page.locator('#patientImagePanel .patient-img-panel-spinner')).toBeHidden();
            const pageEvent = page.waitForEvent('popup');
            await page.locator('a.patient-img-panel-viewall').click();
            const newPage = await pageEvent;
            await expect(newPage).toHaveURL(/patients\/images\/account_identifier/);
            await newPage.waitForTimeout(5000);
        }
    }
});