// Description: Verify clicking a patient name link inside the 'Today's Appointments (provider dependent)' menu card navigates to the patient's individual dashboard.
// Command: npx playwright test todayappointmentsproviderpatient.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Today's Appointments (provider dependent) - Patient Name", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name: "Today's Appointments (provider dependent)", exact: true })}).locator('tbody').getByRole('link').nth(1).click();

    await expect(page).toHaveURL(/patients\/dashboard\/account_identifier/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});