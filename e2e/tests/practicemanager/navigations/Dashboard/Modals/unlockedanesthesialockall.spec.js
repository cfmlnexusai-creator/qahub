// Description: Verify clicking the Lock All Anesthesia icon in the 'Unlocked Anesthesia' header opens the bulk anesthesia locking confirmation/signature modal.
// Command: npx playwright test unlockedanesthesialockall.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Unlocked Anesthesia - Lock All Anesthesia", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#lockAllAnesthesia').click();

    await expect(page.getByText('Are you sure you want to lock all unlocked anesthesia notes?', { exact: true })).toBeVisible();

    //To check the modal is open or not
    await page.waitForTimeout(2000);

    await page.getByRole('button', { name: 'Cancel' }).click();
});