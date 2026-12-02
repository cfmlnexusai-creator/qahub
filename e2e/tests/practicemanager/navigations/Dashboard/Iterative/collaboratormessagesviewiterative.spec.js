// Description: Verify Collaborator Messages - View Message iteratively across all table rows.
// Command: npx playwright test collaboratormessagesviewiterative.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Collaborator Messages - View Message (Iterative)', async ({ page }) => {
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

        const trigger = row.locator('.message-clickable .fa-eye');
        if ((await trigger.count()) === 0) continue;

        await trigger.evaluate((el) =>
            el.scrollIntoView({ block: 'center', behavior: 'instant' })
        );
        await page.waitForTimeout(500);

        await trigger.click();

        await expect(
            page.getByRole('heading', { name: 'Collaborator Message', exact: true })
        ).toBeVisible();

        await page.waitForTimeout(3000);

        await page.locator('#collaboratorMessageModal button.btn-close').click();
        await expect(page.locator('.modal.show')).toHaveCount(0);
    }
});
