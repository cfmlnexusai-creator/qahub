// Description: Verify clicking the Lock All Notes icon in the 'Unlocked Notes' header opens the bulk note locking confirmation/signature modal.
// Command: npx playwright test unlocknoteslockall.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Unlocked Notes - Lock All", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name: "Unlocked Notes", exact: true })}).locator('#lockAllNote').click();

    await expect(page.getByText('Are you sure you want to lock all unlocked notes?', { exact: true })).toBeVisible();

    //To check the modal is open or not
    await page.waitForTimeout(2000);

    await page.getByRole('button', { name: 'Cancel' }).click();
});