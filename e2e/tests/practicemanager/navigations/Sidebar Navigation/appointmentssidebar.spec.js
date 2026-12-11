// Description: Verify navigating through all Appointments sidebar options.
// Command: npx playwright test appointmentssidebar.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Appointments', async ({ page }) => {
    test.setTimeout(0);

    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard', {
        waitUntil: 'domcontentloaded',
    });

    const options = [
        { name: /Schedule view/, url: /appointment\/ScheduleView/ },
        { name: 'Upcoming', url: /appointment\/upcoming/ },
        { name: 'Waitlist', url: /appointment\/waitList/ },
        { name: 'Letters', url: /letters/ },
        { name: 'Requests', url: /appointment\/requests/ },
    ];

    for (const option of options) {
        const parent = page.locator('.side-menu').getByText('Appointments', { exact: true });
        await expect(parent).toBeVisible();
        await parent.evaluate((el) =>
            el.scrollIntoView({ block: 'center', behavior: 'instant' })
        );
        await parent.click();

        const link = page.getByRole('link', { name: option.name });
        await expect(link).toBeVisible();
        await link.evaluate((el) =>
            el.scrollIntoView({ block: 'center', behavior: 'instant' })
        );
        await link.click();

        await expect(page).toHaveURL(option.url);

        await page.waitForTimeout(4000);

        await page.goBack({ waitUntil: 'domcontentloaded' });
    }
});