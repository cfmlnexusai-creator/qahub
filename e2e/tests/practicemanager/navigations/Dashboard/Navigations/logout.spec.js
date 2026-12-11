// Description: Verify clicking 'Logout' from the user profile dropdown in the top navigation bar logs out and redirects to the login screen.
// Command: npx playwright test logout.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Top Navbar - Logout', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('button.userInitialsMenu').click();

    await page.locator('.profile-link .logoutbtn a').click();

    await expect(page).toHaveURL(/\/login/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});