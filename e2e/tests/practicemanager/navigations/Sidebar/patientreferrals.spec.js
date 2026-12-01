// Description: Verify clicking 'Referrals' in the sidebar expands the Patients submenu.
// Command: npx playwright test patientreferrals.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Patients/Referrals', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.getByRole('link', { name: 'Patients' }).click();

    await page.locator('.patientReferrals').click();

    await expect(page).toHaveURL(/patientReferrals/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});