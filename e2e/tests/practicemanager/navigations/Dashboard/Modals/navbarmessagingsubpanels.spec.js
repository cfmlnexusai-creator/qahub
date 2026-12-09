// Description: Verify opening and closing Messaging sub-panels, message info modal, and Delete Group confirmation inside the Messaging window.
// Command: npx playwright test navbarmessagingsubpanels.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Navbar Messaging - Sub-panels and Modals', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('nav #chatappmodal').click();
    await expect(page.getByRole('heading', { name: 'Messaging', exact: true })).toBeVisible();

    await page.locator('#group-icon').click();
    await expect(page.locator('#grouppanel')).toBeVisible();
    await page.locator('#closeGroupPanel').click();
    await expect(page.locator('#grouppanel')).toBeHidden();

    const groupItem = page.locator('#chatList .group-item').first();
    if ((await groupItem.count()) > 0) {
        await groupItem.click();
        await page.locator('#groupMembersBtn').click();
        await expect(page.locator('#messageInfoModal')).toBeVisible();
        await page.locator('#messageInfoModal button.btn-close').click();
        await expect(page.locator('#messageInfoModal')).toBeHidden();

        await page.locator('#chatsettings').click();
        await expect(page.locator('#settingspanel')).toBeVisible();
        await page.locator('#closeSearchPanel').click();
        await expect(page.locator('#settingspanel')).toBeHidden();

        await page.locator('#chatsettings').click();
        if (await page.locator('#deletegrouplabel').isVisible()) {
            await page.locator('#deletegrouplabel').click();
            await expect(page.getByText('Do you want to delete this group?', { exact: true })).toBeVisible();
            await page.getByRole('button', { name: 'No', exact: true }).click();
        }
    }

    await page.locator('#closeChat').click();
});