// Description: Verify opening and closing the Dashboard Image Gallery modal from an Appointment Calendar Dashboard event.
// Command: npx playwright test calendarimagegallery.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Appointment Calendar Dashboard - Image Gallery Modal', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    const event = page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Appointment Calendar Dashboard', exact: true }) }).locator('.dash-calendar-event').first();
    if ((await event.count()) > 0) {
        await event.hover();
        const imageIcon = page.locator('#dashCalendarPopover .patient-image-icon');
        if ((await imageIcon.count()) > 0) {
            await imageIcon.hover();
            await expect(page.locator('#patientImagePanel .patient-img-panel-spinner')).toBeHidden();
            const thumb = page.locator('#patientImagePanel .patient-img-thumb-wrap').first();
            if ((await thumb.count()) > 0) {
                await thumb.click();
                await expect(page.locator('#dashImgGalleryModal')).toBeVisible();
                await page.waitForTimeout(2000);
                await page.locator('.modal.show button.btn-close').click();
            }
        }
    }
});