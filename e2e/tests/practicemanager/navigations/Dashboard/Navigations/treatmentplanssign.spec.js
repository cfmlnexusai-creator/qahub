// Description: Verify clicking the Sign Treatment Plan icon in the 'Treatment Plans' menu card opens the Sign Treatment Plan modal.
// Command: npx playwright test treatmentplanssign.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Treatment Plans - Sign", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name: "Treatment Plans", exact: true })}).locator('tbody').locator('.fa-file-signature').first().click();

    await expect(page.getByText('Sign Treatment Plan')).toBeVisible();

    //To check the modal is open or not
    await page.waitForTimeout(2000);

    await page.locator('.modal.show button.btn-close').click();
});