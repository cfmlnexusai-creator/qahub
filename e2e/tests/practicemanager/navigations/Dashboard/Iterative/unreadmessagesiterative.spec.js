// Description: Verify Unread Messages - Patient iteratively across all table rows.
// Command: npx playwright test unreadmessagesiterative.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Unread Messages - Patient (Iterative)', async ({ page }) => {
    test.setTimeout(0);

    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard', {
        waitUntil: 'networkidle',
    });

    await Promise.all([
        page.waitForResponse(
            (res) =>
                res.url().includes('/uidashboard/getPatientMessagesList') &&
                res.request().method() === 'POST'
        ),
        page.locator('#messageReadStatusSelect').selectOption({ label: 'All Messages' }),
    ]);

    await page.waitForTimeout(1000);

    const rows = page.locator('#unreadMessagesTbl tbody tr');

    await expect(rows.first()).toBeVisible();

    const rowCount = await rows.count();
    for (let i = 0; i < rowCount; i++) {
        const row = rows.nth(i);
        if ((await row.locator('.dt-empty').count()) > 0) continue;

        const link = row.getByRole('link').first();
        if ((await link.count()) === 0) continue;

        await link.evaluate((el) =>
            el.scrollIntoView({ block: 'center', behavior: 'instant' })
        );
        await page.waitForTimeout(500);

        await link.click();

        await expect(page).toHaveURL(/patients\/dashboard\/account_identifier/);

        await page.waitForTimeout(5000);

        await page.goBack({ waitUntil: 'networkidle' });

        await page.waitForTimeout(2000);

        await Promise.all([
            page.waitForResponse(
                (res) =>
                    res.url().includes('/uidashboard/getPatientMessagesList') &&
                    res.request().method() === 'POST'
            ),
            page.locator('#messageReadStatusSelect').selectOption({ label: 'All Messages' }),
        ]);

        await page.waitForTimeout(1000);
    }
});
