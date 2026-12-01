// Description: Verify changing the message status filter to 'All Messages' and clicking a tick icon to open a modal and click link to navigate to the patient's dashboard.
// Command: npx playwright test unreadmessagesmodallink.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Unread Messages - Patient', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#messageReadStatusSelect').selectOption({ label: 'All Messages' });

    await page.locator('#unreadMessagesTbl .openModal').first().click();

    await expect(page.getByRole('heading', { name: 'Patient Message' })).toBeVisible();

    await page.locator('#patientMessageModal .modal-body').getByRole('link').click();

    await expect(page).toHaveURL(/patientMessagesView\/account_identifier/);

    //To check the modal is open or not
    await page.waitForTimeout(2000);
});