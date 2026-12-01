// Description: Verify clicking 'Workflow' in the sidebar expands the Patients submenu.
// Command: npx playwright test patientworkflow.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Patients/Workflow', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.getByRole('link', { name: 'Patients' }).click();

    await page.locator('.workflowpatientTasks').click();

    await expect(page).toHaveURL(/workflowpatientTasks/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});