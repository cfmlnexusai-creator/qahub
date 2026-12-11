// Description: Verify clicking the Link Patient icon in the 'Appointment Request' menu card opens the link patient modal.
// Command: npx playwright test appointmentrequestlinkpatient.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Appointment Request - Link Patient", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name: "Appointment Request", exact: true })}).locator('tbody .appointmentRequestAccountLink').first().click();

    await expect(page.getByRole('heading', { name: 'Link Patient Account' })).toBeVisible();

    //To check the modal is open or not
    await page.waitForTimeout(2000);

    await page.locator('.modal.show button.btn-close').click();
});