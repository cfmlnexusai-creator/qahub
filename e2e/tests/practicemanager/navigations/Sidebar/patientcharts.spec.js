// Description: Verify clicking 'Charts' in the sidebar expands the Patients submenu.
// Command: npx playwright test patientcharts.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Patients/Charts', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.getByRole('link', { name: 'Patients' }).click();

    await page.locator('.charts').click();

    await expect(page).toHaveURL(/charts/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});