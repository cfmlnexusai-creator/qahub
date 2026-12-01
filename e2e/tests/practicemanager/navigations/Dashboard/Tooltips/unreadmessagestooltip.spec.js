// Description: Verify hovering over the message tooltip in the 'Unread Messages' menu card.
// Command: npx playwright test unreadmessagestooltip.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Unread Messages - Message Tooltip', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#messageReadStatusSelect').selectOption({ label: 'All Messages' });

    await page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Unread Messages', exact: true }) }).locator('tbody tr').locator('[data-bs-toggle="tooltip"]').first().hover();

    await page.waitForTimeout(3000);
});