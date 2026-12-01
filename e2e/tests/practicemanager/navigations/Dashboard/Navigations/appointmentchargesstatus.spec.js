// Description: Verify clicking the status icon/text in the 'Appointment Charges Dashboard' menu card opens the Update Appointment Status modal.
// Command: npx playwright test appointmentchargesstatus.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Appointment Charges Dashboard - Status", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name: "Appointment Charges Dashboard", exact: true })}).locator('tbody span.statusUpdate').first().click();

    await expect(page.getByText('Update Appointment Status')).toBeVisible();

    //To check the modal is open or not
    await page.waitForTimeout(2000);

    await page.locator('.modal.show button.btn-close').click();
});