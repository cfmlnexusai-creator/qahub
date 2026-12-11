// Description: Verify Collaborator Messages - Patient iteratively across all table rows.
// Command: npx playwright test collaboratormessagespatientiterative.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Collaborator Messages - Patient (Iterative)', async ({ page }) => {
    test.setTimeout(0);

    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard', {
        waitUntil: 'networkidle',
    });

    await Promise.all([
        page.waitForResponse(
            (res) =>
                res.url().includes('/uidashboard/getCollaboratorMessagesList') &&
                res.request().method() === 'POST'
        ),
        page.locator('#messageFilterSelect').selectOption({ label: 'All Messages' }),
    ]);

    await page.waitForTimeout(1000);

    const rows = page.locator('#collaboratorMessagesTbl tbody tr');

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

        const [newPage] = await Promise.all([
            page.waitForEvent('popup'),
            link.click(),
        ]);

        await expect(newPage).toHaveURL(/messageCollaborators\/account_identifier/);

        await newPage.waitForTimeout(5000);

        await newPage.close();
    }
});
