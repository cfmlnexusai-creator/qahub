// Description: Verify Unread Messages - Modal Link iteratively across all table rows.
// Command: npx playwright test unreadmessagesmodallinkiterative.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Unread Messages - Modal Link (Iterative)', async ({ page }) => {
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

        await page.locator('#patientMessageModal .modal-body').getByRole('link').click();

        await expect(page).toHaveURL(/patientMessagesView\/account_identifier/);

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
