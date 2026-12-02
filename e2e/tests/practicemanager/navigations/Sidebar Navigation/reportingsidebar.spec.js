// Description: Verify navigating through all Reporting sidebar options.
// Command: npx playwright test reportingsidebar.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Reporting', async ({ page }) => {
    test.setTimeout(0);

    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard', {
        waitUntil: 'domcontentloaded',
    });

    const options = [
        // Financial
        { menuText: 'Financial', selector: '.arReports', url: /practiceReports\/arReports/ },
        { menuText: 'Financial', selector: '.productionCollectionReports', url: /practiceReports\/productionCollectionReports/ },
        { menuText: 'Financial', selector: '.practiceReports .paymentreports', url: /practiceReports\/paymentreports/ },
        { menuText: 'Financial', selector: '.practiceReports .adjustmentReports', url: /practiceReports\/adjustmentReports/ },
        { menuText: 'Financial', selector: '.practiceReports .transactionReports', url: /reports\/transactionReports/ },
        { menuText: 'Financial', selector: '.practiceReports .customReports', url: /reports\/customReports/ },
        { menuText: 'Financial', selector: '.practiceReports .transactionSummary', url: /reports\/transactionSummary/ },

        // Schedule
        { menuSelector: '.subMenuschedule_s1', link: 'Appointments Scheduled', url: /practiceReports\/appointmentScheduleReports/ },
        { menuSelector: '.subMenuschedule_s1', link: 'Cancelations', url: /practiceReports\/cancelationsReports/ },
        { menuSelector: '.subMenuschedule_s1', link: 'Appointment Messages', url: /practiceReports\/appointmentMessagesReports/ },

        // Patients
        { menuSelector: '.subMenupatients', link: 'Registered', url: /practiceReports\/patientsRegistered/ },
        { menuSelector: '.subMenupatients', link: 'Account Status', url: /practiceReports\/accountStatusReport/ },
        { menuSelector: '.subMenupatients', link: 'Materials Search', url: /practiceReports\/materialsSearch/ },
        { menuSelector: '.subMenupatients', link: 'Charges Entered', url: /practiceReports\/appointmentChargesReport/ },
        { menuSelector: '.subMenupatients', link: 'Materials Usage', url: /practiceReports\/materialsUsageReport/ },
        { menuSelector: '.subMenupatients', selector: '.practiceReports .reportOrg', url: /reportChart\/reportOrg\/actions\/emailText/ },

        // Referral
        { menuSelector: '.subMenureferral', selector: '.practiceReports .referralPracticeReport', url: /practiceReports\/referralPracticeReport/ },
        { menuSelector: '.subMenureferral', selector: '.practiceReports .referralReport', url: /practiceReports\/referralReport/ },

        // Insurance
        { menuSelector: '.subMenuinsurance_reports', selector: '.practiceReports .claimSummaryByCarrier', url: /practiceReports\/claimSummaryByCarrier/ },
    ];

    for (const option of options) {
        const parent = page.locator('#sidebar').locator('.practiceReports');
        await expect(parent).toBeVisible();
        await parent.evaluate((el) =>
            el.scrollIntoView({ block: 'center', behavior: 'instant' })
        );
        await parent.click();

        const subMenu = option.menuText
            ? page.locator('.practiceReports').getByRole('listitem').filter({ hasText: option.menuText })
            : page.locator('.practiceReports').locator(option.menuSelector);
        await expect(subMenu).toBeVisible();
        await subMenu.evaluate((el) =>
            el.scrollIntoView({ block: 'center', behavior: 'instant' })
        );
        await subMenu.click();

        const target = option.link
            ? page.locator('.practiceReports').getByRole('link', { name: option.link })
            : page.locator(option.selector);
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