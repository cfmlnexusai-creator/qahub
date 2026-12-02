// Description: Verify clicking the delete action icon on a letter record in the Queued Letters menu card opens the delete confirmation modal.
// Command: npx playwright test queuedlettersdelete.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Queued Letters - Delete", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name: "Queued Letters", exact: true })}).locator('tbody .deleteLetter').first().click();

    await expect(page.getByRole('dialog', { name: 'Delete Letter' })).toBeVisible();

    //To check the modal is open or not
    await page.waitForTimeout(2000);

    await page.locator('.modal.show button.btn-close').click();
});