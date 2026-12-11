// Description: Verify clicking 'Messages' in the sidebar navigates to the Messages page.
// Command: npx playwright test messagessidebar.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Messages', async ({ page }) => {
    test.slow();

    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard', {
        waitUntil: 'domcontentloaded',
    });

    const link = page.locator('.side-menu').getByText('Messages', { exact: true });
    await expect(link).toBeVisible();
    await link.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await link.click();

    await expect(page).toHaveURL(/messages/);

    await page.waitForTimeout(4000);

    await page.goBack({ waitUntil: 'domcontentloaded' });
});