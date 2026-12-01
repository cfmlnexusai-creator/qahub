const { test, expect } = require('@playwright/test');

test("Appointment Request - Phone", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/appointment/requests');

    await page.locator('table span.appointment-request-link-action').first().click();

    await expect(page.getByText('Link Patient Account')).toBeVisible();

    //To check the modal is open or not
    await page.waitForTimeout(2000);

    await page.locator('.modal.show button.btn-close').click();
});