// Description: Verify clicking patient name links through loop inside the Appointments Missing Clinical Note menu card navigates to the patient's individual dashboard.
// Command: npx playwright test appointmentmissingnoteiterative.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Appointments Missing Clinical Note - Patient Name', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    const links = page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Appointments Missing Clinical Note', exact: true }) }).locator('tbody tr').getByRole('link');

    const rowCount = await links.count();

    if (rowCount > 0) {
        for (let i = 0; i < rowCount; i++) {
            await links.nth(i).click();

            await expect(page).toHaveURL(/patients\/dashboard\/account_identifier/);

            await page.waitForTimeout(3000);

            await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');
        }
    } else {
        console.log("No rows found in the Appointment Request table.");
    }
});