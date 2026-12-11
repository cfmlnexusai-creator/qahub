// Description: Verify clicking an incoming referral name link inside the Incoming Referrals menu card navigates directly to the detailed referral record.
// Command: npx playwright test incomingreferrals.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Incoming Referrals - Name', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name:'Incoming Referrals', exact: true })}).locator('tbody').getByRole('link').first().click();

    await expect(page).toHaveURL(/viewReferrals\/referral_identifier/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});