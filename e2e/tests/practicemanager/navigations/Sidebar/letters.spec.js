// Description: Verify clicking 'Letters' in the sidebar expands the Appointments submenu.
// Command: npx playwright test letters.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Appointments/Letters', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.side-menu').getByText('Appointments', { exact: true }).click();
    
    await page.getByRole('link', { name: 'Letters' }).click();

    await expect(page).toHaveURL(/letters/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});