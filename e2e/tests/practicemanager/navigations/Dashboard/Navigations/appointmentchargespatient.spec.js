// Description: Verify clicking a patient name link in the 'Appointment Charges Dashboard' menu card navigates to that patient's dashboard.
// Command: npx playwright test appointmentchargespatient.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Appointment Charges Dashboard - Patient Name', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name:'Appointment Charges Dashboard', exact: true })}).locator('tbody').getByRole('link').nth(1).click();

    await expect(page).toHaveURL(/patients\/dashboard\/account_identifier/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});