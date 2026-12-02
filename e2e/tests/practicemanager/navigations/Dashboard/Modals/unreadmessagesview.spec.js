// Description: Verify changing the message status filter to 'All Messages' and clicking a tick icon navigates to the patient's dashboard.
// Command: npx playwright test unreadmessagesview.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Unread Messages - Patient', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#messageReadStatusSelect').selectOption({ label: 'All Messages' });

    await page.locator('#unreadMessagesTbl .openModal').first().click();

    await expect(page.getByRole('heading', { name: 'Patient Message' })).toBeVisible();

    //To check the modal is open or not
    await page.waitForTimeout(2000);

    await page.locator('.modal.show button.btn-close').click();
});