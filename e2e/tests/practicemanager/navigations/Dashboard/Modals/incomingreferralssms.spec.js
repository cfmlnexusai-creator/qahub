// Description: Verify clicking a phone number in the 'Referrals' menu card opens the Send Message SMS modal.
// Command: npx playwright test incomingreferralssms.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Incoming Referrals - Phone", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name: "Incoming Referrals", exact: true })}).locator('tbody .patientTextSms').first().click();

    await expect(page.getByText('Send Message')).toBeVisible();

    //To check the modal is open or not
    await page.waitForTimeout(2000);

    await page.locator('.modal.show button.btn-close').click();
});