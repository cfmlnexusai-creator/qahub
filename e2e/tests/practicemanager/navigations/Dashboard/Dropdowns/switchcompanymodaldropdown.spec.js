// Description: Verify opening the Company Select dropdown in the Switch Company modal, selecting the first option, and closing without updating.
// Command: npx playwright test switchcompanymodaldropdown.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Switch Company Modal - Company Select Dropdown', async ({ page }) => {
    test.slow();

    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard', {
        waitUntil: 'domcontentloaded',
    });
    await page.waitForTimeout(2000);

    const trigger = page.locator('nav .switchModal');
    if ((await trigger.count()) > 0) {
        await trigger.click();
        await expect(page.locator('#switchCompanyModal')).toBeVisible();
        await page.waitForTimeout(1000);

        await page
            .locator('#switchCompanyModal #companySwitchSelect + .select2-container [role="combobox"]')
            .click();
        await page.waitForTimeout(1500);

        const firstOption = page.locator('.select2-container--open .select2-results__option').first();
        await expect(firstOption).toBeVisible();
        await firstOption.click();
        await page.waitForTimeout(1000);

        await page.locator('#switchCompanyModal button.btn-close').click();
    }
});