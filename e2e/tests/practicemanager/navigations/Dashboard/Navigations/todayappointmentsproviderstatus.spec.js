// Description: Verify clicking the status icon/text in the 'Today's Appointments (provider dependent)' menu card opens the Update Appointment Status modal.
// Command: npx playwright test todayappointmentsproviderstatus.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Today's Appointments (Provider Dependent) - Status", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name: "Today's Appointments (provider dependent)", exact: true })}).locator('tbody span.statusUpdate').first().click();

    await expect(page.getByText('Update Appointment Status')).toBeVisible();

    //To check the modal is open or not
    await page.waitForTimeout(2000);

    await page.locator('.modal.show button.btn-close').click();
});