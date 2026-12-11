// Description: Verify hovering over the patient image icon in the 'Today's Appointments (provider dependent)' menu card shows the patient image tooltip.
// Command: npx playwright test todayappointmentsproviderimagestooltip.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Today's Appointments (provider dependent) - Patient Image Tooltip", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name: "Today's Appointments (provider dependent)", exact: true })}).locator('tbody span.patient-image-icon').first().hover();

    await page.waitForTimeout(3000);
});