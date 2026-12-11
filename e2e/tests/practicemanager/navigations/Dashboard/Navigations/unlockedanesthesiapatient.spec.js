// Description: Verify clicking the patient name link in the 'Unlocked Anesthesia' menu card navigates to that patient's dashboard.
// Command: npx playwright test unlockedanesthesiapatient.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Unlock Anesthesia - Patient Name", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name: "Unlocked Anesthesia", exact: true })}).locator('tbody').getByRole('link').first().click();

    await expect(page).toHaveURL(/patients\/dashboard\/account_identifier/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});