// Description: Verify opening the Status dropdown in the Update Appointment Status modal, selecting the first option, and closing without updating.
// Command: npx playwright test appointmentstatusmodaldropdown.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Update Appointment Status Modal - Status Dropdown', async ({ page }) => {
    test.slow();

    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard', {
        waitUntil: 'domcontentloaded',
    });
    await page.waitForTimeout(2000);

    const trigger = page.locator('.dashboard-sortable-widget .statusUpdate').first();
    if ((await trigger.count()) > 0) {
        await trigger.click();
        await expect(page.locator('#statusUpdateModal')).toBeVisible();
        await page.waitForTimeout(1000);

        await page
            .locator('#statusUpdateModal #appointmentStatus + .select2-container [role="combobox"]')
            .click();
        await page.waitForTimeout(1500);

        const firstOption = page.locator('.select2-container--open .select2-results__option').nth(1);
        await expect(firstOption).toBeVisible();
        await firstOption.click();
        await page.waitForTimeout(1000);

        await page.locator('#statusUpdateModal button.btn-close').click();
    }
})