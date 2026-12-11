// Description: Verify navigating through all sidebar menu and submenu options iteratively in a single test.
// Command: npx playwright test sidebariterative.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - All navigation options', async ({ page }) => {
    test.setTimeout(0);

    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard', {
        waitUntil: 'domcontentloaded',
    });

    const options = [
        // Dashboard
        { parent: 'Dashboard', url: /dashboard/ },

        // Appointments
        { parent: 'Appointments', link: /Schedule view/, url: /appointment\/ScheduleView/ },
        { parent: 'Appointments', link: 'Upcoming', url: /appointment\/upcoming/ },
        { parent: 'Appointments', link: 'Waitlist', url: /appointment\/waitList/ },
        { parent: 'Appointments', link: 'Letters', url: /letters/ },
        { parent: 'Appointments', link: 'Requests', url: /appointment\/requests/ },

        // Patients
        { parent: 'Patients', selector: '.charts', url: /charts/ },
        { parent: 'Patients', selector: '.workflowpatientTasks', url: /workflowpatientTasks/ },
        { parent: 'Patients', selector: '.patientReferrals', url: /patientReferrals/ },

        // Collaborators
        { parent: 'Collaborators', url: /collaborators/ },

        // Insurance
        { parent: '.side-menu .patientInsuranceClaim', link: 'Claims', url: /insurance\/claims/ },
        { parent: '.side-menu .patientInsuranceClaim', link: 'Bulk Payments', url: /insurance\/bulkpayments/ },

        // Financial - Invoices
        { parent: '#sidebar .setFileName', menu: 'Invoices', link: 'Paid Invoices', url: /invoices/ },
        { parent: '#sidebar .setFileName', menu: 'Invoices', link: 'Outstanding Invoices', url: /invoices\/outstandingInvoices/ },
        { parent: '#sidebar .setFileName', menu: 'Invoices', link: 'Deleted Invoices', url: /invoices\/deletedInvoices/ },
        { parent: '#sidebar .setFileName', menu: 'Invoices', link: 'Adjusted Invoices', url: /invoices\/adjustedInvoices/ },

        // Financial - Transactions
        { parent: '#sidebar .setFileName', menu: 'Transactions', link: 'All Transactions', url: /transactions\/allTransactions/ },
        { parent: '#sidebar .setFileName', menu: 'Transactions', link: 'Recurring Transactions', url: /transactions\/recurringTransactions/ },
        { parent: '#sidebar .setFileName', menu: 'Transactions', link: 'Failed Transactions', url: /transactions\/failedtransactions/ },

        // Messages
        { parent: 'Messages', url: /messages/ },

        // Forms
        { parent: '#sidebar .Forms', selector: '.completedForm', url: /Forms\/completedForm/ },
        { parent: '#sidebar .Forms', selector: '.sendFormDetail', url: /Forms\/sendFormDetail/ },

        // Reporting - Financial
        { parent: '#sidebar .practiceReports', menu: 'Financial', selector: '.arReports', url: /practiceReports\/arReports/ },
        { parent: '#sidebar .practiceReports', menu: 'Financial', selector: '.productionCollectionReports', url: /practiceReports\/productionCollectionReports/ },
        { parent: '#sidebar .practiceReports', menu: 'Financial', selector: '.practiceReports .paymentreports', url: /practiceReports\/paymentreports/ },
        { parent: '#sidebar .practiceReports', menu: 'Financial', selector: '.practiceReports .adjustmentReports', url: /practiceReports\/adjustmentReports/ },
        { parent: '#sidebar .practiceReports', menu: 'Financial', selector: '.practiceReports .transactionReports', url: /reports\/transactionReports/ },
        { parent: '#sidebar .practiceReports', menu: 'Financial', selector: '.practiceReports .customReports', url: /reports\/customReports/ },
        { parent: '#sidebar .practiceReports', menu: 'Financial', selector: '.practiceReports .transactionSummary', url: /reports\/transactionSummary/ },

        // Reporting - Schedule
        { parent: '#sidebar .practiceReports', menu: '.practiceReports .subMenuschedule_s1', link: 'Appointments Scheduled', url: /practiceReports\/appointmentScheduleReports/ },
        { parent: '#sidebar .practiceReports', menu: '.practiceReports .subMenuschedule_s1', link: 'Cancelations', url: /practiceReports\/cancelationsReports/ },
        { parent: '#sidebar .practiceReports', menu: '.practiceReports .subMenuschedule_s1', link: 'Appointment Messages', url: /practiceReports\/appointmentMessagesReports/ },

        // Reporting - Patients
        { parent: '#sidebar .practiceReports', menu: '.practiceReports .subMenupatients', link: 'Registered', url: /practiceReports\/patientsRegistered/ },
        { parent: '#sidebar .practiceReports', menu: '.practiceReports .subMenupatients', link: 'Account Status', url: /practiceReports\/accountStatusReport/ },
        { parent: '#sidebar .practiceReports', menu: '.practiceReports .subMenupatients', link: 'Materials Search', url: /practiceReports\/materialsSearch/ },
        { parent: '#sidebar .practiceReports', menu: '.practiceReports .subMenupatients', link: 'Charges Entered', url: /practiceReports\/appointmentChargesReport/ },
        { parent: '#sidebar .practiceReports', menu: '.practiceReports .subMenupatients', link: 'Materials Usage', url: /practiceReports\/materialsUsageReport/ },
        { parent: '#sidebar .practiceReports', menu: '.practiceReports .subMenupatients', selector: '.practiceReports .reportOrg', url: /reportChart\/reportOrg\/actions\/emailText/ },

        // Reporting - Referral
        { parent: '#sidebar .practiceReports', menu: '.practiceReports .subMenureferral', selector: '.practiceReports .referralPracticeReport', url: /practiceReports\/referralPracticeReport/ },
        { parent: '#sidebar .practiceReports', menu: '.practiceReports .subMenureferral', selector: '.practiceReports .referralReport', url: /practiceReports\/referralReport/ },

        // Reporting - Insurance
        { parent: '#sidebar .practiceReports', menu: '.practiceReports .subMenuinsurance_reports', selector: '.practiceReports .claimSummaryByCarrier', url: /practiceReports\/claimSummaryByCarrier/ },

        // Practice Setup - Images
        { parent: '#sidebar .setPracticeName', selector: '.setPracticeName .imagecategory', url: /imagecategory/ },

        // Practice Setup - Billing
        { parent: '#sidebar .setPracticeName', menu: '.setPracticeName [data-menu="billing"]', selector: '.setPracticeName .category', url: /category/ },
        { parent: '#sidebar .setPracticeName', menu: '.setPracticeName [data-menu="billing"]', selector: '.setPracticeName .discount', url: /discount/ },
        { parent: '#sidebar .setPracticeName', menu: '.setPracticeName [data-menu="billing"]', selector: '.setPracticeName .adjustments', url: /adjustmentCodes/ },

        // Practice Setup - Forms
        { parent: '#sidebar .setPracticeName', menu: '.setPracticeName [data-menu="forms_s3"]', selector: '.setPracticeName .listForms', url: /Forms\/listForms/ },
        { parent: '#sidebar .setPracticeName', menu: '.setPracticeName [data-menu="forms_s3"]', selector: '.setPracticeName .listRegistration', url: /registrationForms\/listRegistration/ },

        // Practice Setup - Providers
        { parent: '#sidebar .setPracticeName', selector: '.setPracticeName .providers', url: /practiceSetup\/providers/ },

        // Practice Setup - Messaging
        { parent: '#sidebar .setPracticeName', menu: '.setPracticeName [data-menu="messaging"]', selector: '.setPracticeName .notifications', url: /notifications/ },

        // Practice Setup - Schedule
        { parent: '#sidebar .setPracticeName', menu: '.setPracticeName [data-menu="schedule"]', selector: '.setPracticeName .messageTemplate', url: /appointment_messages_template/ },
        { parent: '#sidebar .setPracticeName', menu: '.setPracticeName [data-menu="schedule"]', selector: '.setPracticeName .index', url: /appointment\/index/ },
        { parent: '#sidebar .setPracticeName', menu: '.setPracticeName [data-menu="schedule"]', selector: '.setPracticeName .dependencies', url: /appointment\/dependencies/ },
        { parent: '#sidebar .setPracticeName', menu: '.setPracticeName [data-menu="schedule"]', selector: '.setPracticeName .status', url: /appointment\/status/ },
        { parent: '#sidebar .setPracticeName', menu: '.setPracticeName [data-menu="schedule"]', selector: '.setPracticeName .changeReason', url: /appointment\/changeReason/ },
        { parent: '#sidebar .setPracticeName', menu: '.setPracticeName [data-menu="schedule"]', selector: '.setPracticeName .locationDayProvider', url: /scheduleSetUp\/locationDayProvider/ },
        { parent: '#sidebar .setPracticeName', menu: '.setPracticeName [data-menu="schedule"]', selector: '.setPracticeName .dailyAvailability', url: /scheduleSetUp\/dailyAvailability/ },

        // Practice Setup - EMR
        { parent: '#sidebar .setPracticeName', menu: '.setPracticeName [data-menu="emr"]', selector: '.setPracticeName .patientEmrView', url: /patientEmr\/patientEmrView/ },
        { parent: '#sidebar .setPracticeName', menu: '.setPracticeName [data-menu="emr"]', selector: '.setPracticeName .tx_treatmentPlans', url: /patientEmr\/tx_treatmentPlans/ },
        { parent: '#sidebar .setPracticeName', menu: '.setPracticeName [data-menu="emr"]', selector: '.setPracticeName .narratives', url: /narratives/ },
        { parent: '#sidebar .setPracticeName', menu: '.setPracticeName [data-menu="emr"]', selector: '.setPracticeName .materials', url: /materialsCategory/ },
        { parent: '#sidebar .setPracticeName', menu: '.setPracticeName [data-menu="emr"]', selector: '.setPracticeName .anesthesiaForm', url: /anesthesia/ },

        // Practice Setup - Work Flow
        { parent: '#sidebar .setPracticeName', menu: '.setPracticeName [data-menu="workflow_s2"]', selector: '.setPracticeName .templates', url: /workflow\/workflowTemplates/ },
        { parent: '#sidebar .setPracticeName', menu: '.setPracticeName [data-menu="workflow_s2"]', selector: '.setPracticeName .task', url: /workflow\/taskTemplates/ },

        // Practice Setup - Instructions, Referrals, Referral Form, Request Form
        { parent: '#sidebar .setPracticeName', selector: '.setPracticeName .instructions', url: /instructions/ },
        { parent: '#sidebar .setPracticeName', selector: '.setPracticeName .Referral', url: /Referral/ },
        { parent: '#sidebar .setPracticeName', selector: '.setPracticeName .referralForm', url: /referralForm/ },
        { parent: '#sidebar .setPracticeName', selector: '.setPracticeName .requestForm', url: /practiceSetup\/requestForm/ },

        // Practice Setup - Fee Schedules
        { parent: '#sidebar .setPracticeName', menu: '.setPracticeName [data-menu="feeSchedule"]', selector: '.setPracticeName .codeSelection', url: /practiceSetup\/codeSelection/ },
        { parent: '#sidebar .setPracticeName', menu: '.setPracticeName [data-menu="feeSchedule"]', selector: '.setPracticeName .createFeeSchedule', url: /practiceSetup\/createFeeSchedule/ },

        // Practice Setup - Insurance
        { parent: '#sidebar .setPracticeName', menu: '.setPracticeName [data-menu="Insurance"]', selector: '.setPracticeName .payers', url: /practiceSetup\/payers/ },
        { parent: '#sidebar .setPracticeName', menu: '.setPracticeName [data-menu="Insurance"]', selector: '.setPracticeName .ucrschedules', url: /practiceSetup\/ucrschedules/ },
        { parent: '#sidebar .setPracticeName', menu: '.setPracticeName [data-menu="Insurance"]', selector: '.setPracticeName .ClaimCategory', url: /practiceSetup\/ClaimCategory/ },
        { parent: '#sidebar .setPracticeName', menu: '.setPracticeName [data-menu="Insurance"]', selector: '.setPracticeName .Types', url: /practiceSetup\/Types/ },

        // Practice Setup - Departments, Users, Office Settings, Practice Settings
        { parent: '#sidebar .setPracticeName', selector: '.setPracticeName .departments', url: /practiceSetup\/departments/ },
        { parent: '#sidebar .setPracticeName', selector: '.setPracticeName .Users', url: /settings\/listUsers/ },
        { parent: '#sidebar .setPracticeName', selector: '.setPracticeName .locationSettings', url: /settings\/listMerchants/ },
        { parent: '#sidebar .setPracticeName', selector: '.setPracticeName .practiceSettings', url: /practiceSetup\/practiceSettings/ },

        // Practice Setup - Billing Payments
        { parent: '#sidebar .setPracticeName', menu: '.setPracticeName [data-menu="billingPayments"]', selector: '.setPracticeName .paymentMethods', url: /customerBilling\/paymentMethods/ },
        { parent: '#sidebar .setPracticeName', menu: '.setPracticeName [data-menu="billingPayments"]', selector: '.setPracticeName .bills', url: /customerBilling\/bills/ },
        { parent: '#sidebar .setPracticeName', menu: '.setPracticeName [data-menu="billingPayments"]', selector: '.setPracticeName .customerPayments', url: /customerBilling\/payments/ },

        // Help Center
        { parent: 'Help Center', url: /help/ },
    ];

    for (const option of options) {
        const parent =
            option.parent.startsWith('.') || option.parent.startsWith('#')
                ? page.locator(option.parent)
                : page.locator('.side-menu').getByText(option.parent, { exact: true }).first();
        await expect(parent).toBeVisible();
        await parent.evaluate((el) =>
            el.scrollIntoView({ block: 'center', behavior: 'instant' })
        );
        await parent.click();

        if (option.menu) {
            let subMenu;
            if (option.menu.startsWith('.') || option.menu.startsWith('[')) {
                subMenu = page.locator(option.menu);
            } else if (option.parent === '#sidebar .practiceReports') {
                subMenu = page
                    .locator('.practiceReports')
                    .getByRole('listitem')
                    .filter({ hasText: option.menu });
            } else {
                subMenu = page.getByRole('listitem').filter({ hasText: option.menu }).nth(1);
            }
            await expect(subMenu).toBeVisible();
            await subMenu.evaluate((el) =>
                el.scrollIntoView({ block: 'center', behavior: 'instant' })
            );
            await subMenu.click();
        }

        if (option.link) {
            const scope =
                option.parent === '#sidebar .practiceReports'
                    ? page.locator('.practiceReports')
                    : page;
            const link = scope.getByRole('link', { name: option.link });
            await expect(link).toBeVisible();
            await link.evaluate((el) =>
                el.scrollIntoView({ block: 'center', behavior: 'instant' })
            );
            await link.click();
        } else if (option.selector) {
            const target = page.locator(option.selector);
            await expect(target).toBeVisible();
            await target.evaluate((el) =>
                el.scrollIntoView({ block: 'center', behavior: 'instant' })
            );
            await target.click();
        }

        await expect(page).toHaveURL(option.url);

        await page.waitForTimeout(4000);

        if (option.parent !== 'Dashboard') {
            await page.goBack({ waitUntil: 'domcontentloaded' });
        }
    }
});