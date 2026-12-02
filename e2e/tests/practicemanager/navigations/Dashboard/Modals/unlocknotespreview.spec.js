// Description: Verify clicking the preview eye icon on an unlocked note record in the 'Unlocked Notes' menu card opens the Clinical Note Preview modal.
// Command: npx playwright test unlocknotespreview.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Unlocked Notes - Preview", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name: "Unlocked Notes", exact: true })}).locator('tbody').locator('.fa-eye').first().click();

    await expect(page.getByText('Preview Clinical Notes')).toBeVisible();

    //To check the modal is open or not
    await page.waitForTimeout(2000);

    await page.locator('.modal.show button.btn-close').click();
});