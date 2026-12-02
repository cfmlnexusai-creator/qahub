// Description: Verify clicking all status dropdowns in the 'Appointment Request' menu card.
// Command: npx playwright test appointmentrequeststatusmultiple.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Appointment Request - Status", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    const rows = page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Appointment Request', exact: true }) }).locator('tbody tr');

    const rowCount = await rows.count();

    const options = ['New', 'Reviewed', 'Scheduled', 'Archived'];

    if (rowCount > 0) {
        for (let i = 0; i < rowCount; i++) {
            await rows.nth(i).getByRole('combobox').click();

            for (const option of options) {
                await expect(page.getByRole('option', { name: option })).toBeVisible();
            }

            await page.waitForTimeout(1000);
            
            await page.keyboard.press('Escape');
        }
    } else {
        console.log("No rows found in the Appointment Request table.");
    }
});