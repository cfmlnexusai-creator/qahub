// Description: Verify clicking the lock icon on an unlocked note record in the 'Unlocked Notes' menu card opens the note locking confirmation/signature modal.
// Command: npx playwright test unlocknoteslock.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Unlocked Notes - Lock", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name: "Unlocked Notes", exact: true })}).locator('tbody').locator('.lockNote').first().click();

    await expect(page.getByText('Are you sure you want to lock and sign this note?', { exact: true })).toBeVisible();

    //To check the modal is open or not
    await page.waitForTimeout(2000);

    await page.getByRole('button', { name: 'Cancel' }).click();
});