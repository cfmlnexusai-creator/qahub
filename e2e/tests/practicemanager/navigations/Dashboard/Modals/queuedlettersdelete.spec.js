// Description: Verify clicking the delete action icon on a letter record in the Queued Letters menu card opens the delete confirmation modal.
// Command: npx playwright test queuedlettersdelete.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Queued Letters - Delete", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard', {
        waitUntil: 'networkidle',
    });

    const widget = page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: "Queued Letters", exact: true }) });
    await expect(widget.locator('tbody tr').first()).toBeVisible();

    const trigger = widget.locator('tbody .deleteLetter').first();
    if ((await trigger.count()) > 0) {
        await trigger.click();

        await expect(page.getByRole('dialog', { name: 'Delete Letter?' })).toBeVisible();

        //To check the modal is open or not
        await page.waitForTimeout(2000);

        await page.getByRole('button', { name: 'No', exact: true }).click();
        await expect(page.getByRole('dialog', { name: 'Delete Letter?' })).toBeHidden();
    }
});