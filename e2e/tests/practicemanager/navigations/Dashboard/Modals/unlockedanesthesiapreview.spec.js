// Description: Verify clicking the preview eye icon on an unlocked anesthesia record in the menu card opens the Preview Anesthesia Record modal.
// Command: npx playwright test unlockedanesthesiapreview.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Unlock Anesthesia - Preview", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name: "Unlocked Anesthesia", exact: true })}).locator('tbody').locator('.fa-eye').first().click();

    await expect(page.getByText('Preview Anesthesia Record')).toBeVisible();

    //To check the modal is open or not
    await page.waitForTimeout(2000);

    await page.locator('.modal.show button.btn-close').click();
});