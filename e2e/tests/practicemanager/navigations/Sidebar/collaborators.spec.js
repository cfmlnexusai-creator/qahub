// Description: Verify clicking 'Collaborators' in the sidebar navigates to the Collaborators page.
// Command: npx playwright test collaborators.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Collaborators', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.side-menu').getByText('Collaborators', { exact: true }).click();

    await expect(page).toHaveURL(/collaborators/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});