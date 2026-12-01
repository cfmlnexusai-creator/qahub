// Description: Verify clicking the view action icon on a letter record in the Queued Letters menu card opens the letter detail view in a new popup window.
// Command: npx playwright test queuedlettersview.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Queued Letters - Action (View)", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    const pageEvent = page.waitForEvent('popup');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name: "Queued Letters", exact: true })}).locator('tbody .viewPatientLetter').first().click();

    const newPage = await pageEvent;

    await expect(newPage).toHaveURL(/viewLetter\/id/);

    //To wait for the page to load completely
    await newPage.waitForTimeout(5000);
});