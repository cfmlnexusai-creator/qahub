// Description: Verify navigating through all Practice Setup sidebar options.
// Command: npx playwright test practicesetupsidebar.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Practice Setup', async ({ page }) => {
    test.setTimeout(0);

    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard', {
        waitUntil: 'domcontentloaded',
    });

    const options = [
        // Images
        { selector: '.imagecategory', url: /imagecategory/ },

        // Billing
        { menu: 'billing', selector: '.category', url: /category/ },
        { menu: 'billing', selector: '.discount', url: /discount/ },
        { menu: 'billing', selector: '.adjustments', url: /adjustmentCodes/ },

        // Forms
        { menu: 'forms_s3', selector: '.listForms', url: /Forms\/listForms/ },
        { menu: 'forms_s3', selector: '.listRegistration', url: /registrationForms\/listRegistration/ },

        // Providers
        { selector: '.providers', url: /practiceSetup\/providers/ },

        // Messaging
        { menu: 'messaging', selector: '.notifications', url: /notifications/ },

        // Schedule
        { menu: 'schedule', selector: '.messageTemplate', url: /appointment_messages_template/ },
        { menu: 'schedule', selector: '.index', url: /appointment\/index/ },
        { menu: 'schedule', selector: '.dependencies', url: /appointment\/dependencies/ },
        { menu: 'schedule', selector: '.status', url: /appointment\/status/ },
        { menu: 'schedule', selector: '.changeReason', url: /appointment\/changeReason/ },
        { menu: 'schedule', selector: '.locationDayProvider', url: /scheduleSetUp\/locationDayProvider/ },
        { menu: 'schedule', selector: '.dailyAvailability', url: /scheduleSetUp\/dailyAvailability/ },

        // EMR
        { menu: 'emr', selector: '.patientEmrView', url: /patientEmr\/patientEmrView/ },
        { menu: 'emr', selector: '.tx_treatmentPlans', url: /patientEmr\/tx_treatmentPlans/ },
        { menu: 'emr', selector: '.narratives', url: /narratives/ },
        { menu: 'emr', selector: '.materials', url: /materialsCategory/ },
        { menu: 'emr', selector: '.anesthesiaForm', url: /anesthesia/ },

        // Work Flow
        { menu: 'workflow_s2', selector: '.templates', url: /workflow\/workflowTemplates/ },
        { menu: 'workflow_s2', selector: '.task', url: /workflow\/taskTemplates/ },

        // Instructions, Referrals, Referral Form, Request Form
        { selector: '.instructions', url: /instructions/ },
        { selector: '.Referral', url: /Referral/ },
        { selector: '.referralForm', url: /referralForm/ },
        { selector: '.requestForm', url: /practiceSetup\/requestForm/ },

        // Fee Schedules
        { menu: 'feeSchedule', selector: '.codeSelection', url: /practiceSetup\/codeSelection/ },
        { menu: 'feeSchedule', selector: '.createFeeSchedule', url: /practiceSetup\/createFeeSchedule/ },

        // Insurance
        { menu: 'Insurance', selector: '.payers', url: /practiceSetup\/payers/ },
        { menu: 'Insurance', selector: '.ucrschedules', url: /practiceSetup\/ucrschedules/ },
        { menu: 'Insurance', selector: '.ClaimCategory', url: /practiceSetup\/ClaimCategory/ },
        { menu: 'Insurance', selector: '.Types', url: /practiceSetup\/Types/ },

        // Departments, Users, Office Settings, Practice Settings
        { selector: '.departments', url: /practiceSetup\/departments/ },
        { selector: '.Users', url: /settings\/listUsers/ },
        { selector: '.locationSettings', url: /settings\/listMerchants/ },
        { selector: '.practiceSettings', url: /practiceSetup\/practiceSettings/ },

        // Billing Payments
        { menu: 'billingPayments', selector: '.paymentMethods', url: /customerBilling\/paymentMethods/ },
        { menu: 'billingPayments', selector: '.bills', url: /customerBilling\/bills/ },
        { menu: 'billingPayments', selector: '.customerPayments', url: /customerBilling\/payments/ },
    ];

    for (const option of options) {
        const parent = page.locator('#sidebar').locator('.setPracticeName');
        await expect(parent).toBeVisible();
        await parent.evaluate((el) =>
            el.scrollIntoView({ block: 'center', behavior: 'instant' })
        );
        await parent.click();

        if (option.menu) {
            const subMenu = page
                .locator('.setPracticeName')
                .locator(`[data-menu="${option.menu}"]`);
            await expect(subMenu).toBeVisible();
            await subMenu.evaluate((el) =>
                el.scrollIntoView({ block: 'center', behavior: 'instant' })
            );
            await subMenu.click();
        }

        const target = page.locator('.setPracticeName').locator(option.selector);
        await expect(target).toBeVisible();
        await target.evaluate((el) =>
            el.scrollIntoView({ block: 'center', behavior: 'instant' })
        );
        await target.click();

        await expect(page).toHaveURL(option.url);

        await page.waitForTimeout(4000);

        await page.goBack({ waitUntil: 'domcontentloaded' });
    }
});