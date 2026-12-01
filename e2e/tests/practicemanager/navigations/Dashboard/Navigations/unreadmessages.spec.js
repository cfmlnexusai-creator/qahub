// Description: Verify changing the message status filter to 'All Messages' and clicking an unread message entry navigates to the patient's dashboard.
// Command: npx playwright test unreadmessages.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Unread Messages - Patient', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#messageReadStatusSelect').selectOption({ label: 'All Messages' });

    await page.locator('#unreadMessagesTbl').getByRole('link').first().click();

    await expect(page).toHaveURL(/patients\/dashboard\/account_identifier/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});