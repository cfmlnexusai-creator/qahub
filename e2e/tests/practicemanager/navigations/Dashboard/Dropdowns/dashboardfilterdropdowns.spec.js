// Description: Verify filtering each Dashboard menu header dropdown individually in a single multi-testcase suite.
// Command: npx playwright test dashboardfilterdropdowns.spec.js --headed

const { test, expect } = require('@playwright/test');

const DASHBOARD_URL = 'https://practicemanager-e1.developmentmanagemy.care/dashboard';

const HEADER_DROPDOWN_CASES = [
    {
        title: 'Collaborator Messages - Header Dropdown Filter',
        heading: 'Collaborator Messages',
        selectId: 'messageFilterSelect',
        endpoint: '/uidashboard/getCollaboratorMessagesList',
    },
    {
        title: 'Incoming Referrals - Office Header Dropdown Filter',
        heading: 'Incoming Referrals',
        selectId: 'officeSelectReferrals',
        endpoint: '/uidashboard/getReferralInfoByProvider',
    },
    {
        title: 'Incoming Referrals - Provider Header Dropdown Filter',
        heading: 'Incoming Referrals',
        selectId: 'providerSelectReferrals',
        endpoint: '/uidashboard/getReferralInfoByProvider',
    },
    {
        title: 'Patient Reviews - Rating Header Dropdown Filter',
        heading: 'Patient Reviews',
        selectId: 'reviewRatingSelect',
        endpoint: '/uidashboard/getReviewDashboard',
    },
    {
        title: 'Patient Reviews - Office Header Dropdown Filter',
        heading: 'Patient Reviews',
        selectId: 'reviewOfficeSelect',
        endpoint: '/uidashboard/getReviewDashboard',
    },
    {
        title: 'Patient Reviews - Provider Header Dropdown Filter',
        heading: 'Patient Reviews',
        selectId: 'reviewProviderSelect',
        endpoint: '/uidashboard/getReviewDashboard',
    },
    {
        title: 'Queued Letters - Header Dropdown Filter',
        heading: 'Queued Letters',
        selectId: 'letterProviderSelect',
        endpoint: '/uidashboard/getQueuedLetters',
    },
    {
        title: 'Request For Reviews - Office Header Dropdown Filter',
        heading: 'Request For Reviews',
        selectId: 'queuedReviewOfficeSelect',
        endpoint: '/uidashboard/getQueuedReviewDashboard',
    },
    {
        title: 'Request For Reviews - Provider Header Dropdown Filter',
        heading: 'Request For Reviews',
        selectId: 'queuedReviewProviderSelect',
        endpoint: '/uidashboard/getQueuedReviewDashboard',
    },
    {
        title: 'Tasks - Header Dropdown Filter',
        heading: 'Tasks',
        selectId: 'providerSelectTask',
        endpoint: '/uidashboard/getWorkflowTasks',
    },
    {
        title: "Today's Appointments (all) - Office Header Dropdown Filter",
        heading: "Today's Appointments (all)",
        selectId: 'officeSelectVal',
        endpoint: '/uidashboard/getTodaysAppointmentValue',
    },
    {
        title: "Today's Appointments (all) - Provider Header Dropdown Filter",
        heading: "Today's Appointments (all)",
        selectId: 'providerSelectAll',
        endpoint: '/uidashboard/getTodaysAppointmentValue',
    },
    {
        title: 'Treatment Plans - Header Dropdown Filter',
        heading: 'Treatment Plans',
        selectId: 'treatmentplanproviderselect',
        endpoint: '/uidashboard/getTreatmentPlanDetails',
    },
    {
        title: 'Unread Messages - Header Dropdown Filter',
        heading: 'Unread Messages',
        selectId: 'messageReadStatusSelect',
        endpoint: '/uidashboard/getPatientMessagesList',
    },
];

test.describe('Dashboard - Header Dropdown Filters', () => {
    test.beforeEach(async ({ page }) => {
        test.slow();
        await page.goto(DASHBOARD_URL, { waitUntil: 'networkidle' });
    });

    test.afterEach(async ({ page }) => {
        await page.waitForTimeout(2000);
    });

    for (const dropdownCase of HEADER_DROPDOWN_CASES) {
        test(dropdownCase.title, async ({ page }) => {
            const widget = page.locator('.dashboard-sortable-widget').filter({
                has: page.getByRole('heading', { name: dropdownCase.heading, exact: true }),
            });
            const dropdown = widget.locator(
                `#${dropdownCase.selectId} + .select2-container [role="combobox"]`
            );
            await expect(dropdown).toBeVisible();

            await dropdown.evaluate((el) =>
                el.scrollIntoView({ block: 'center', behavior: 'instant' })
            );
            await page.waitForTimeout(500);

            await dropdown.click();
            await expect(dropdown).toHaveAttribute('aria-expanded', 'true');

            const firstOption = page
                .locator('.select2-container--open .select2-results__option[aria-selected="false"]')
                .first();
            await expect(firstOption).toBeVisible();
            await page.waitForTimeout(2000);
            const selectedText = (await firstOption.innerText()).trim();

            const [response] = await Promise.all([
                page.waitForResponse(
                    (res) =>
                        res.url().includes(dropdownCase.endpoint) &&
                        res.request().method() === 'POST'
                ),
                firstOption.click(),
            ]);

            expect(response.status()).toBe(200);
            await expect(dropdown).toContainText(selectedText);
            await expect(widget.locator('tbody tr').first()).toBeVisible();
        });
    }
});