// Description: Verify clicking 'Sent Forms' in the sidebar expands the Forms submenu.
// Command: npx playwright test sentforms.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Forms/Sent Forms', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.Forms').click();

    await page.locator('.sendFormDetail').click();

    await expect(page).toHaveURL(/Forms\/sendFormDetail/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});