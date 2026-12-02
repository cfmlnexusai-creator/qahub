// Description: Verify navigating through all Financial sidebar options.
// Command: npx playwright test financialsidebar.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Financial', async ({ page }) => {
    test.setTimeout(0);

    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard', {
        waitUntil: 'domcontentloaded',
    });

    const options = [
        // Invoices
        { menu: 'Invoices', link: 'Paid Invoices', url: /invoices/ },
        { menu: 'Invoices', link: 'Outstanding Invoices', url: /invoices\/outstandingInvoices/ },
        { menu: 'Invoices', link: 'Deleted Invoices', url: /invoices\/deletedInvoices/ },
        { menu: 'Invoices', link: 'Adjusted Invoices', url: /invoices\/adjustedInvoices/ },

        // Transactions
        { menu: 'Transactions', link: 'All Transactions', url: /transactions\/allTransactions/ },
        { menu: 'Transactions', link: 'Recurring Transactions', url: /transactions\/recurringTransactions/ },
        { menu: 'Transactions', link: 'Failed Transactions', url: /transactions\/failedtransactions/ },
    ];

    for (const option of options) {
        const parent = page.locator('#sidebar').locator('.setFileName');
        await expect(parent).toBeVisible();
        await parent.evaluate((el) =>
            el.scrollIntoView({ block: 'center', behavior: 'instant' })
        );
        await parent.click();

        const menuItem = page.getByRole('listitem').filter({ hasText: option.menu }).nth(1);
        await expect(menuItem).toBeVisible();
        await menuItem.evaluate((el) =>
            el.scrollIntoView({ block: 'center', behavior: 'instant' })
        );
        await menuItem.click();

        const link = page.getByRole('link', { name: option.link });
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