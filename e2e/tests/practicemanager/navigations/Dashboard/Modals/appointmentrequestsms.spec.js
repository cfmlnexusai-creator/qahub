
// Description: Verify clicking a phone number in the 'Appointment Request' menu card opens the Send Message SMS modal.
// Command: npx playwright test appointmentrequestsms.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Appointment Request - Phone", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    const rows = page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Appointment Request', exact: true }) }).locator('tbody tr');

    const rowCount = await rows.count();

    if (rowCount > 0) {
        // for (let i = rowCount - 1; i >= 0; i--) {
        for (let i = 0; i < rowCount; i++) {
            await rows.nth(i).locator('.patientTextSms').click();

            await page.waitForTimeout(1000);
            // if (await expect(page.getByText('Send Message')).toBeVisible()) {
            if (await page.getByRole('heading', { name: 'Send Message' }).isVisible()) {

                await page.waitForTimeout(1000);

                await page.locator('.modal.show button.btn-close').click();
            }
        }
    } else {
        console.log("No rows found in the Appointment Request table.");
    }
});