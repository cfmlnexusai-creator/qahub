// Description: Verify Unlocked Anesthesia - Lock Anesthesia (Iterative) iteratively across all table rows.
// Command: npx playwright test unlockedanesthesialockiterative.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Unlocked Anesthesia - Lock Anesthesia (Iterative)', async ({ page }) => {
    test.setTimeout(0);

    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard', {
        waitUntil: 'networkidle',
    });

    const rows = page
        .locator('.dashboard-sortable-widget')
        .filter({ has: page.getByRole('heading', { name: 'Unlocked Anesthesia', exact: true }) })
        .locator('tbody tr');

    await expect(rows.first()).toBeVisible();

    const rowCount = await rows.count();
    for (let i = 0; i < rowCount; i++) {
        const row = rows.nth(i);
        if ((await row.locator('.dt-empty').count()) > 0) continue;

        const trigger = row.locator('.lockAnesthesia');
        if ((await trigger.count()) === 0) continue;

        await trigger.evaluate((el) =>
            el.scrollIntoView({ block: 'center', behavior: 'instant' })
        );
        await page.waitForTimeout(500);

        await trigger.click();

        const promptText = page.getByText(
            'Are you sure you want to lock and sign this anesthesia note?',
            { exact: true }
        );
        await expect(promptText).toBeVisible();

        await page.waitForTimeout(3000);

        await page.getByRole('button', { name: 'Cancel' }).click();
        await expect(promptText).toBeHidden();
    }
});
