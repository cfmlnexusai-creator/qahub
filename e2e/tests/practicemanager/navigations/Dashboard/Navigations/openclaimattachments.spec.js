// Description: Verify clicking a Claim ID in the Open Claim Attachments menu card opens the corresponding patient claim view in a new popup window.
// Command: npx playwright test openclaimattachments.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Open Claim Attachments - Claim ID', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    const pageEvent = page.waitForEvent('popup');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name:'Open Claim Attachments', exact: true })}).locator('tbody').getByRole('link').first().click();

    const newPage = await pageEvent;

    await expect(newPage).toHaveURL(/patients\/patientClaims\/account_identifier/);

    //To wait for the page to load completely
    await newPage.waitForTimeout(5000);
});