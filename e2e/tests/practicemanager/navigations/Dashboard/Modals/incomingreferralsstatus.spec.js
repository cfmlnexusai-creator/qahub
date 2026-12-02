// Description: Verify clicking the referral status text in the 'Referrals' menu card opens the status change confirmation prompt.
// Command: npx playwright test incomingreferralsstatus.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Incoming Referrals - Status", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name: "Incoming Referrals", exact: true })}).locator('tbody #referralStatus').first().click();

    await expect(page.getByText('Are you sure want to change the referral status?', { exact: true })).toBeVisible();

    await page.locator('.jqi').getByRole('button', { name: 'Cancel' }).click();
});