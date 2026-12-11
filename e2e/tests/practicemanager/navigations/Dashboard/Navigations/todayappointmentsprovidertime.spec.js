// Description: Verify clicking an appointment time link in the 'Today's Appointments (provider dependent)' menu card navigates to the schedule view for that specific appointment.
// Command: npx playwright test todayappointmentsprovidertime.spec.js --headed

const { test, expect } = require('@playwright/test');

test("Today's Appointments (provider dependent) - Appointment Time", async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({has: page.getByRole('heading', { name: "Today's Appointments (provider dependent)", exact: true })}).locator('tbody').getByRole('link').first().click();

    await expect(page).toHaveURL(/appointment\/ScheduleView\/appointment_identifier/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});