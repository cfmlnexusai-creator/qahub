// Description: Verify clicking the edit action icon on an unlocked note record opens the EMR note editor.
// Command: npx playwright test unlocknotesedit.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Unlocked Notes - action - edit', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name:'Unlocked Notes', exact: true })}).locator('.editNote').first().click();

    await expect(page).toHaveURL(/emrNote\/addEmrNote\/account_identifier/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});