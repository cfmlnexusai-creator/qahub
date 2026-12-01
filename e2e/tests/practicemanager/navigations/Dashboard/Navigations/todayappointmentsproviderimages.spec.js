// Description: Verify clicking the status icon/text in the 'Today's Appointments (all)' menu card opens the Update Appointment Status modal.
// Command: npx playwright test todayappointmentsproviderimages.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Today's Appointments (all) - Status", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name: "Today's Appointments (provider dependent)", exact: true })}).locator('tbody span.patient-image-icon').first().hover();

    await page.waitForTimeout(3000);

    await expect(page.locator('.patient-img-panel').locator('patient-img-panel-spinner').first()).toBeHidden();

    await page.locator('.patient-img-thumb-wrap').first().click();

    await page.waitForTimeout(2000);

    await page.locator('.modal.show button.btn-close').click();
});