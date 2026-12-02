// Description: Verify clicking 'Help Center' in the sidebar navigates to the Help Center page.
// Command: npx playwright test helpcentersidebar.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Help Center', async ({ page }) => {
    test.slow();

    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard', {
        waitUntil: 'domcontentloaded',
    });

    const link = page.locator('.side-menu').getByText('Help Center', { exact: true });
    await expect(link).toBeVisible();
    await link.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await link.click();

    await expect(page).toHaveURL(/help/);

    await page.waitForTimeout(4000);

    await page.goBack({ waitUntil: 'domcontentloaded' });
});