// Description: Verify clicking the Messaging icon in the top navigation bar opens the messaging/chat modal.
// Command: npx playwright test navbarmessagingbtn.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Navbar - Messaging Button", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('nav #chatappmodal').click();

    await expect(page.getByRole('heading', { name: 'Messaging', exact: true })).toBeVisible();

    await page.locator('#closeChat').click();
});