// Description: Verify navigating through all Forms sidebar options.
// Command: npx playwright test formssidebar.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Forms', async ({ page }) => {
    test.setTimeout(0);

    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard', {
        waitUntil: 'domcontentloaded',
    });

    const options = [
        { selector: '.completedForm', url: /Forms\/completedForm/ },
        { selector: '.sendFormDetail', url: /Forms\/sendFormDetail/ },
    ];

    for (const option of options) {
        const parent = page.locator('#sidebar').locator('.Forms');
        await expect(parent).toBeVisible();
        await parent.evaluate((el) =>
            el.scrollIntoView({ block: 'center', behavior: 'instant' })
        );
        await parent.click();

        const target = page.locator(option.selector);
        await expect(target).toBeVisible();
        await target.evaluate((el) =>
            el.scrollIntoView({ block: 'center', behavior: 'instant' })
        );
        await target.click();

        await expect(page).toHaveURL(option.url);

        await page.waitForTimeout(4000);

        await page.goBack({ waitUntil: 'domcontentloaded' });
    }
});