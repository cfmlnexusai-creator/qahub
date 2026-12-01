// Description: Verify clicking on a task link in the Tasks menu card opens the patient tasks view in a new popup window.
// Command: npx playwright test tasks.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Tasks - task', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    const pageEvent = page.waitForEvent('popup');
    
    page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name:'Tasks', exact: true })}).locator('tbody').getByRole('link').first().click();
    
    const newPage = await pageEvent;

    await expect(newPage).toHaveURL(/patients\/tasks\/account_identifier/);

    //To wait for the page to load completely
    await newPage.waitForTimeout(5000);
});