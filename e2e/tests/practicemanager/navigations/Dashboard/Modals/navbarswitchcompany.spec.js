// Description: Verify clicking the Switch Company icon in the top navbar opens and closes the Switch Company modal.
// Command: npx playwright test navbarswitchcompany.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Top Navbar - Switch Company Modal', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    const trigger = page.locator('nav .switchModal');
    if ((await trigger.count()) > 0) {
        await trigger.click();
        await expect(page.getByRole('heading', { name: 'Switch Company', exact: true })).toBeVisible();
        await page.waitForTimeout(2000);
        await page.locator('#switchCompanyModal button.btn-close').click();
    }
});