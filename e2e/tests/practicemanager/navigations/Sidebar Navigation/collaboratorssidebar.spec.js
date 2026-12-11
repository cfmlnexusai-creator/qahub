// Description: Verify clicking 'Collaborators' in the sidebar navigates to the Collaborators page.
// Command: npx playwright test collaboratorssidebar.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Collaborators', async ({ page }) => {
    test.slow();

    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard', {
        waitUntil: 'domcontentloaded',
    });

    const link = page.locator('.side-menu').getByText('Collaborators', { exact: true });
    await expect(link).toBeVisible();
    await link.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await link.click();

    await expect(page).toHaveURL(/collaborators/);

    await page.waitForTimeout(4000);

    await page.goBack({ waitUntil: 'domcontentloaded' });
});