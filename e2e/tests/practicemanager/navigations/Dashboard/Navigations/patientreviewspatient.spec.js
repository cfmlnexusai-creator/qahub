// Description: Verify clicking the patient name link in the 'Patient Reviews' menu card navigates to the patient dashboard.
// Command: npx playwright test patientreviewspatient.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Patient Reviews - Patient Name", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name: "Patient Reviews", exact: true })}).locator('tbody').getByRole('link').first().click();

    await expect(page).toHaveURL(/patients\/dashboard\/account_identifier/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});