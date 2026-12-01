// Description: Verify clicking 'Registration Forms' in the sidebar expands the Practice Setup submenu.
// Command: npx playwright test registrationforms.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Practice Setup/Forms/Registration Forms', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.setPracticeName').click();

    await page.locator('.setPracticeName').locator('[data-menu="forms_s3"]').click();

    await page.locator('.setPracticeName').locator('.listRegistration').click();

    await expect(page).toHaveURL(/registrationForms\/listRegistration/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
