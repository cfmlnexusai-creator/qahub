// Description: Verify clicking 'Wait List' in the sidebar expands the Appointments submenu.
// Command: npx playwright test waitlist.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Appointments/Wait List', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.side-menu').getByText('Appointments', { exact: true }).click();
    
    await page.getByRole('link', { name: 'Waitlist' }).click();

    await expect(page).toHaveURL(/appointment\/waitlist/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});