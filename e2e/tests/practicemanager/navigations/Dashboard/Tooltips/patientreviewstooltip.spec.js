// Description: Verify hovering over the feedback tooltip in the 'Patient Reviews' menu card.
// Command: npx playwright test patientreviewstooltip.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Patient Reviews - Feedback Tooltip', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Patient Reviews', exact: true }) }).locator('tbody .review-dashboard-feedback').first().hover();

    await page.waitForTimeout(3000);
});