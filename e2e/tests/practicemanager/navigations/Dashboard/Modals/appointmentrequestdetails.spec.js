// Description: Verify clicking the patient name link in the 'Appointment Request' menu card opens the appointment request details modal.
// Command: npx playwright test appointmentrequestdetails.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Appointment Request - View Request Details", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name: "Appointment Request", exact: true })}).locator('tbody .appointmentRequestDetails').first().click();

    await expect(page.getByRole('dialog', { name: 'Appointment Request' })).toBeVisible();

    //To check the modal is open or not
    await page.waitForTimeout(2000);

    await page.getByRole('button', { name: 'OK', exact: true }).click();
});