// Description: Verify clicking the phone number on a record in the 'Provider Call List' menu card opens the 'Call Completed ?' modal.
// Command: npx playwright test providercalllistnumber.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Provider Call List - Phone Number", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name: "Provider Call List", exact: true })}).locator('tbody').locator('.callCompleted').first().click();

    await expect(page.getByText('Call Completed ?')).toBeVisible();

    //To check the modal is open or not
    await page.waitForTimeout(2000);

    await page.getByRole('button', { name: 'No' }).click();
});