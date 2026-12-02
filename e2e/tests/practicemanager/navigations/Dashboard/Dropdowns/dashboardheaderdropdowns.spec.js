// Description: Verify all Dashboard menu header dropdowns open, checking static options where options are hardcoded and skipping option checks for DB-driven Office/Provider dropdowns.
// Command: npx playwright test dashboardheaderdropdowns.spec.js --headed

const { test, expect } = require('@playwright/test');

const MESSAGE_FILTER_OPTIONS = ['Unread', 'Read', 'All Messages'];
const RATING_OPTIONS = ['All Ratings', '5 Stars', '4 Stars', '3 Stars', '2 Stars', '1 Star'];

test('Dashboard - Menu Header Dropdowns (Iterative)', async ({ page }) => {
    test.setTimeout(180000);

    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard', {
        waitUntil: 'networkidle',
    });

    const headerDropdowns = [
        {
            heading: 'Collaborator Messages',
            dropdownOptions: [MESSAGE_FILTER_OPTIONS],
        },
        {
            heading: 'Incoming Referrals',
            dropdownOptions: [null, null],
        },
        {
            heading: 'Patient Reviews',
            dropdownOptions: [RATING_OPTIONS, null, null],
        },
        {
            heading: 'Queued Letters',
            dropdownOptions: [null],
        },
        {
            heading: 'Request For Reviews',
            dropdownOptions: [null, null],
        },
        {
            heading: 'Tasks',
            dropdownOptions: [null],
        },
        {
            heading: "Today's Appointments (all)",
            dropdownOptions: [null, null],
        },
        {
            heading: 'Treatment Plans',
            dropdownOptions: [null],
        },
        {
            heading: 'Unread Messages',
            dropdownOptions: [MESSAGE_FILTER_OPTIONS],
        },
    ];

    for (const card of headerDropdowns) {
        const widget = page.locator('.dashboard-sortable-widget').filter({
            has: page.getByRole('heading', { name: card.heading, exact: true }),
        });
        const dropdowns = widget.getByRole('combobox');
        await expect(dropdowns).toHaveCount(card.dropdownOptions.length);

        for (let i = 0; i < card.dropdownOptions.length; i++) {
            const dropdown = dropdowns.nth(i);
            const expectedOptions = card.dropdownOptions[i];
            await expect(dropdown).toBeVisible();

            await dropdown.evaluate((el) =>
                el.scrollIntoView({ block: 'center', behavior: 'instant' })
            );
            await page.waitForTimeout(500);

            await dropdown.click();
            await expect(dropdown).toHaveAttribute('aria-expanded', 'true');

            if (expectedOptions) {
                const openList = page.locator('.select2-container--open');
                await expect(openList.locator('.select2-results__option')).toHaveCount(
                    expectedOptions.length
                );

                for (const option of expectedOptions) {
                    await expect(
                        openList.getByRole('option', { name: option, exact: true })
                    ).toBeVisible();
                }
            }

            await page.waitForTimeout(2000);
            await page.keyboard.press('Escape');
            await expect(dropdown).toHaveAttribute('aria-expanded', 'false');
        }
    }
});