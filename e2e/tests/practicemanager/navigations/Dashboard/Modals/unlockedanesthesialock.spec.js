// Description: Verify clicking the lock icon on an unlocked anesthesia record in the 'Unlocked Anesthesia' menu card opens the anesthesia locking confirmation/signature modal.
// Command: npx playwright test unlockedanesthesialock.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Unlocked Anesthesia - Lock Anesthesia", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name: "Unlocked Anesthesia", exact: true })}).locator('tbody .lockAnesthesia').first().click();

    await expect(page.getByText('Are you sure you want to lock and sign this anesthesia note?', { exact: true })).toBeVisible();

    //To check the modal is open or not
    await page.waitForTimeout(2000);

    await page.getByRole('button', { name: 'Cancel' }).click();
});