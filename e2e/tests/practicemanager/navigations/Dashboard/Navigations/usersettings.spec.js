// Description: Verify clicking 'Settings' from the user profile dropdown navigates to the user personal account settings page.
// Command: npx playwright test usersettings.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Top Navbar - User Settings', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('button.userInitialsMenu').click();

    await page.locator('.profile-link').getByRole('link', { name: 'Settings' }).click();

    await expect(page).toHaveURL(/userSettings\/userId/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});