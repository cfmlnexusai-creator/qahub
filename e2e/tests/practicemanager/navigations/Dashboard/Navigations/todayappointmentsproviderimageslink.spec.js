// Description: Verify clicking the status icon/text in the 'Today's Appointments (all)' menu card opens the Update Appointment Status modal.
// Command: npx playwright test todayappointmentsproviderimageslink.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Today's Appointments (all) - Status", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name: "Today's Appointments (provider dependent)", exact: true })}).locator('tbody span.patient-image-icon').first().click();


    const pageEvent = page.waitForEvent('popup');

    await page.locator('a.patient-img-panel-viewall').first().click();
    
    const newPage = await pageEvent;

    await expect(newPage).toHaveURL(/patients\/images\/account_identifier/);

    await newPage.waitForTimeout(5000);
});