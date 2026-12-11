// Description: Verify toggling the top navbar user profile dropdown shows Settings and Logout options and closes cleanly.
// Command: npx playwright test navbaruserprofiledropdown.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Top Navbar - User Profile Dropdown', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('button.userInitialsMenu').click();

    await expect(page.locator('.profile-link').getByRole('link', { name: 'Settings' })).toBeVisible();
    await expect(page.locator('.profile-link').getByRole('link', { name: 'Logout' })).toBeVisible();

    await page.waitForTimeout(2000);

    await page.locator('button.userInitialsMenu').click();
    await expect(page.locator('.profile-link')).not.toHaveClass(/show/);
});