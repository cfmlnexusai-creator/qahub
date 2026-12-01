// Description: Verify clicking the view eye icon on a message row in the 'Collaborator Messages' menu card opens the Collaborator Message modal.
// Command: npx playwright test collaboratormessagesview.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Collaborator Messages - View Message', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#messageFilterSelect').selectOption({ label: 'All Messages' });

    await page.locator('#collaboratorMessagesTbl tbody .message-clickable .fa-eye').first().click();

    await expect(page.getByRole('heading', { name: 'Collaborator Message', exact: true })).toBeVisible();

    await page.locator('#collaboratorMessageModal button.btn-close').click();
});
