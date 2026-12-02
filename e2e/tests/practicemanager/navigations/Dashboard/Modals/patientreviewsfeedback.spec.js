// Description: Verify clicking the view feedback eye icon in the 'Patient Reviews' menu card opens the Patient Feedback modal.
// Command: npx playwright test patientreviewsfeedback.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Patient Reviews - Feedback", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name: "Patient Reviews", exact: true })}).locator('tbody').locator('.fa-eye').first().click();

    await expect(page.getByText('Patient Feedback')).toBeVisible();

    //To check the modal is open or not
    await page.waitForTimeout(2000);

    await page.locator('.modal.show button.btn-close').click();
});