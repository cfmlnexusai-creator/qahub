// Description: Verify clicking a patient name link in the 'Collaborator Messages' menu card navigates to the collaborator messaging view for that patient.
// Command: npx playwright test collaboratormessagespatient.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Collaborator Messages - Patient', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#messageFilterSelect').selectOption({ label: 'All Messages' });

    const pageEvent = page.waitForEvent('popup');

    await page.locator('#collaboratorMessagesTbl').getByRole('link').first().click();

    const newPage = await pageEvent;

    await expect(newPage).toHaveURL(/messageCollaborators\/account_identifier/);

    //To wait for the page to load completely
    await newPage.waitForTimeout(5000);
});