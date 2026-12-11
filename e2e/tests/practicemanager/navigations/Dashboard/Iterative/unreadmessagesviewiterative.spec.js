// Description: Verify Unread Messages - View Message Modal iteratively across all table rows.
// Command: npx playwright test unreadmessagesviewiterative.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Unread Messages - View Message (Iterative)', async ({ page }) => {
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

        const trigger = row.locator('.openModal');
        if ((await trigger.count()) === 0) continue;

        await trigger.evaluate((el) =>
            el.scrollIntoView({ block: 'center', behavior: 'instant' })
        );
        await page.waitForTimeout(500);

        await trigger.click();

        await expect(page.getByRole('heading', { name: 'Patient Message' })).toBeVisible();

        await page.waitForTimeout(3000);

        await page.locator('.modal.show button.btn-close').click();
        await expect(page.locator('.modal.show')).toHaveCount(0);
    }
});
