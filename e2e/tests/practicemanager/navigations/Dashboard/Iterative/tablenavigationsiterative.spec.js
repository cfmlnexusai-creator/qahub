// Description: Verify navigating through every row link across all Dashboard menu card tables iteratively.
// Command: npx playwright test tablenavigationsiterative.spec.js --headed

const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://practicemanager-e1.developmentmanagemy.care/dashboard';

const card = (page, heading) =>
    page.locator('.dashboard-sortable-widget').filter({
        has: page.getByRole('heading', { name: heading, exact: true }),
    });

test('Dashboard - All Table Navigations (Iterative)', async ({ page }) => {
    test.setTimeout(0);

    const navigations = [
        { rows: (p) => card(p, 'Appointment Charges Dashboard').locator('tbody tr'), target: (r) => r.getByRole('link').first(), url: /appointment\/ScheduleView\/appointment_identifier/ },
        { rows: (p) => card(p, 'Appointment Charges Dashboard').locator('tbody tr'), target: (r) => r.getByRole('link').nth(1), url: /patients\/dashboard\/account_identifier/ },
        { rows: (p) => card(p, 'Appointments Missing Clinical Note').locator('tbody tr'), target: (r) => r.getByRole('link').first(), url: /patients\/dashboard\/account_identifier/ },
        { rows: (p) => card(p, 'Appointments No Charges').locator('tbody tr'), target: (r) => r.getByRole('link').first(), url: /patients\/dashboard\/account_identifier/ },
        { rows: (p) => card(p, 'Appointments No Charges').locator('tbody tr'), target: (r) => r.getByRole('link').nth(1), url: /appointment\/ScheduleView\/appointment_identifier/ },
        { rows: (p) => card(p, 'Claim Denials').locator('tbody tr'), target: (r) => r.getByRole('link').first(), url: /patients\/patientClaims\/account_identifier/, popup: true },
        { rows: (p) => card(p, 'Claim Denials').locator('tbody tr'), target: (r) => r.getByRole('link').nth(1), url: /patients\/dashboard\/account_identifier/ },
        {
            setup: async (p) => {
                await Promise.all([
                    p.waitForResponse(
                        (res) =>
                            res.url().includes('/uidashboard/getCollaboratorMessagesList') &&
                            res.request().method() === 'POST'
                    ),
                    p.locator('#messageFilterSelect').selectOption({ label: 'All Messages' }),
                ]);
                await p.waitForTimeout(1000);
            },
            rows: (p) => p.locator('#collaboratorMessagesTbl tbody tr'),
            target: (r) => r.getByRole('link').first(),
            url: /messageCollaborators\/account_identifier/,
            popup: true,
        },
        { rows: (p) => card(p, 'Incoming Referrals').locator('tbody tr'), target: (r) => r.getByRole('link').first(), url: /viewReferrals\/referral_identifier/ },
        { rows: (p) => card(p, 'Oldest Invoices').locator('tbody tr'), target: (r) => r.getByRole('link').first(), url: /invoicePay\/invoice/, popup: true },
        { rows: (p) => card(p, 'Oldest Invoices').locator('tbody tr'), target: (r) => r.getByRole('link').nth(1), url: /invoices\/invoiceDetail\/recordid/, popup: true },
        { rows: (p) => card(p, 'Open Claim Attachments').locator('tbody tr'), target: (r) => r.getByRole('link').first(), url: /patients\/patientClaims\/account_identifier/, popup: true },
        { rows: (p) => card(p, 'Patient Reviews').locator('tbody tr'), target: (r) => r.getByRole('link').first(), url: /patients\/dashboard\/account_identifier/ },
        { rows: (p) => card(p, 'Queued Letters').locator('tbody tr'), target: (r) => r.getByRole('link').first(), url: /patients\/dashboard\/account_identifier/ },
        { rows: (p) => card(p, 'Queued Letters').locator('tbody tr'), target: (r) => r.locator('.viewPatientLetter'), url: /viewLetter\/id/, popup: true },
        { rows: (p) => card(p, 'Request For Reviews').locator('tbody tr'), target: (r) => r.getByRole('link').first(), url: /patients\/dashboard\/account_identifier/ },
        { rows: (p) => card(p, 'Tasks').locator('tbody tr'), target: (r) => r.getByRole('link').first(), url: /patients\/tasks\/account_identifier/, popup: true },
        { rows: (p) => card(p, "Today's Appointments (all)").locator('tbody tr'), target: (r) => r.getByRole('link').first(), url: /appointment\/ScheduleView\/appointment_identifier/ },
        { rows: (p) => card(p, "Today's Appointments (all)").locator('tbody tr'), target: (r) => r.getByRole('link').nth(1), url: /patients\/dashboard\/account_identifier/ },
        { rows: (p) => card(p, "Today's Appointments (provider dependent)").locator('tbody tr'), target: (r) => r.getByRole('link').first(), url: /appointment\/ScheduleView\/appointment_identifier/ },
        { rows: (p) => card(p, "Today's Appointments (provider dependent)").locator('tbody tr'), target: (r) => r.getByRole('link').nth(1), url: /patients\/dashboard\/account_identifier/ },
        {
            rows: (p) => card(p, "Today's Appointments (provider dependent)").locator('tbody tr'),
            preClick: async (r) => {
                const icon = r.locator('span.patient-image-icon');
                if ((await icon.count()) === 0) return false;
                await icon.evaluate((el) =>
                    el.scrollIntoView({ block: 'center', behavior: 'instant' })
                );
                await page.waitForTimeout(500);
                await icon.hover();
                await expect(page.locator('#patientImagePanel .patient-img-panel-spinner')).toBeHidden();
                return true;
            },
            target: () => page.locator('a.patient-img-panel-viewall').first(),
            url: /patients\/images\/account_identifier/,
            popup: true,
        },
        { rows: (p) => card(p, 'Unlocked Anesthesia').locator('tbody tr'), target: (r) => r.getByRole('link').first(), url: /patients\/dashboard\/account_identifier/ },
        { rows: (p) => card(p, 'Unlocked Notes').locator('tbody tr'), target: (r) => r.locator('a[href*="/patients/dashboard/account_identifier"]').first(), url: /patients\/dashboard\/account_identifier/ },
        { rows: (p) => card(p, 'Unlocked Notes').locator('tbody tr'), target: (r) => r.locator('.editNote'), url: /emrNote\/addEmrNote\/account_identifier/ },
        {
            setup: async (p) => {
                await Promise.all([
                    p.waitForResponse(
                        (res) =>
                            res.url().includes('/uidashboard/getPatientMessagesList') &&
                            res.request().method() === 'POST'
                    ),
                    p.locator('#messageReadStatusSelect').selectOption({ label: 'All Messages' }),
                ]);
                await p.waitForTimeout(1000);
            },
            rows: (p) => p.locator('#unreadMessagesTbl tbody tr'),
            target: (r) => r.getByRole('link').first(),
            url: /patients\/dashboard\/account_identifier/,
        },
        {
            setup: async (p) => {
                await Promise.all([
                    p.waitForResponse(
                        (res) =>
                            res.url().includes('/uidashboard/getPatientMessagesList') &&
                            res.request().method() === 'POST'
                    ),
                    p.locator('#messageReadStatusSelect').selectOption({ label: 'All Messages' }),
                ]);
                await p.waitForTimeout(1000);
            },
            rows: (p) => p.locator('#unreadMessagesTbl tbody tr'),
            preClick: async (r) => {
                const trigger = r.locator('.openModal');
                if ((await trigger.count()) === 0) return false;
                await trigger.evaluate((el) =>
                    el.scrollIntoView({ block: 'center', behavior: 'instant' })
                );
                await page.waitForTimeout(500);
                await trigger.click();
                await expect(page.getByRole('heading', { name: 'Patient Message' })).toBeVisible();
                return true;
            },
            target: () => page.locator('#patientMessageModal .modal-body').getByRole('link'),
            url: /patientMessagesView\/account_identifier/,
        },
    ];

    for (const item of navigations) {
        await page.goto(BASE_URL, { waitUntil: 'networkidle' });

        if (item.setup) await item.setup(page);

        const count = await item.rows(page).count();

        for (let i = 0; i < count; i++) {
            const row = item.rows(page).nth(i);

            if ((await row.locator('.dt-empty').count()) > 0) continue;

            if (item.preClick) {
                const ready = await item.preClick(row);
                if (!ready) continue;
            }

            const target = item.target(row);

            if ((await target.count()) === 0) continue;

            await target.evaluate((el) =>
                el.scrollIntoView({ block: 'center', behavior: 'instant' })
            );
            await page.waitForTimeout(500);

            if (item.popup) {
                const [newPage] = await Promise.all([
                    page.waitForEvent('popup'),
                    target.click(),
                ]);

                await expect(newPage).toHaveURL(item.url);

                await newPage.waitForTimeout(5000);

                await newPage.close();
            } else {
                await target.click();

                await expect(page).toHaveURL(item.url);

                await page.waitForTimeout(5000);

                await page.goBack({ waitUntil: 'networkidle' });

                await page.waitForTimeout(2000);

                if (item.setup) await item.setup(page);
            }
        }
    }
});