// Description: Enable Dashboard Drag & Drop and drag all 22 menu cards in a single test case, retrying up to 3 times per card if a drag attempt fails.
// Command: npx playwright test dashboarddraganddrop.spec.js --headed

const { test, expect } = require('@playwright/test');

const DASHBOARD_URL = 'https://practicemanager-e1.developmentmanagemy.care/dashboard';
const MAX_DRAG_ATTEMPTS = 3;

const MENU_CARDS = [
    'Appointment Charges Dashboard',
    'Appointment Calendar Dashboard',
    'Appointments Missing Clinical Note',
    'Appointments No Charges',
    'Appointment Request',
    'Claim Denials',
    'Collaborator Messages',
    'Incoming Referrals',
    'Patient Reviews',
    'Oldest Invoices',
    'Open Claim Attachments',
    'Provider Call List',
    'Queued Letters',
    'Request For Reviews',
    'Rx Messages',
    'Tasks',
    "Today's Appointments (all)",
    "Today's Appointments (provider dependent)",
    'Treatment Plans',
    'Unlocked Anesthesia',
    'Unlocked Notes',
    'Unread Messages',
];

const container = (page) => page.locator('.dashboards-container');
const widgets = (page) => page.locator('.dashboards-container > .dashboard-sortable-widget');
const cardByHeading = (page, heading) =>
    widgets(page).filter({ has: page.getByRole('heading', { name: heading, exact: true }) });

async function getCardOrder(page) {
    return widgets(page).evaluateAll((els) =>
        els.map((el) => el.getAttribute('data-dashboard-id'))
    );
}

async function restoreDashboardOrder(page, orderIds) {
    if (!orderIds || orderIds.length === 0 || page.isClosed()) {
        return;
    }

    try {
        const currentOrder = await getCardOrder(page);
        if (JSON.stringify(currentOrder) === JSON.stringify(orderIds)) {
            return;
        }

        await page.evaluate(async (ids) => {
            await window.jQuery.post('/uidashboard/updateDashboardOrder', {
                dashboardIds: ids,
            });
        }, orderIds.join(','));
    } catch {
        // Ignore cleanup errors if the page or context already closed.
    }
}

async function dragWidgetToTarget(page, sourceWidget, targetWidget) {
    const sourceHeading = sourceWidget.locator('h2').first();
    await sourceHeading.evaluate((el) =>
        el.scrollIntoView({ block: 'center', behavior: 'instant' })
    );

    const srcWidgetBox = await sourceWidget.boundingBox();
    const srcBox = await sourceHeading.boundingBox();
    const tgtBox = await targetWidget.boundingBox();
    if (!srcWidgetBox || !srcBox || !tgtBox) {
        throw new Error('Unable to resolve bounding boxes for drag and drop');
    }

    const startX = srcBox.x + Math.min(40, srcBox.width / 2);
    const startY = srcBox.y + srcBox.height / 2;

    const sameRow = Math.abs(tgtBox.y - srcWidgetBox.y) <= 20;
    const endX =
        tgtBox.x > srcWidgetBox.x + 20
            ? tgtBox.x + tgtBox.width * 0.75
            : tgtBox.x < srcWidgetBox.x - 20
              ? tgtBox.x + tgtBox.width * 0.25
              : tgtBox.x + tgtBox.width * 0.5;

    const endY = sameRow
        ? tgtBox.y + Math.min(120, tgtBox.height * 0.4)
        : tgtBox.y > srcWidgetBox.y
          ? tgtBox.y + Math.min(140, tgtBox.height * 0.5)
          : tgtBox.y + Math.min(100, tgtBox.height * 0.4);

    await page.mouse.move(startX, startY);
    await page.mouse.down();
    await page.mouse.move(startX + 10, startY + 5, { steps: 3 });
    await page.mouse.move(endX, endY, { steps: 15 });
    await page.waitForTimeout(50);
    await page.mouse.up();
}

async function dragCardWithRetry(page, heading, maxAttempts = MAX_DRAG_ATTEMPTS) {
    const sourceCard = cardByHeading(page, heading);
    const sourceId = await sourceCard.getAttribute('data-dashboard-id');
    let lastError;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        const currentOrder = await getCardOrder(page);
        const sourceIndex = currentOrder.indexOf(sourceId);
        expect(sourceIndex).toBeGreaterThanOrEqual(0);

        const targetIndex =
            sourceIndex % 2 === 0
                ? sourceIndex + 1 < currentOrder.length
                    ? sourceIndex + 1
                    : sourceIndex - 1
                : sourceIndex - 1;

        try {
            const responsePromise = page.waitForResponse(
                (res) =>
                    res.url().includes('/uidashboard/updateDashboardOrder') &&
                    res.request().method() === 'POST',
                { timeout: 10000 }
            );

            await dragWidgetToTarget(
                page,
                widgets(page).nth(sourceIndex),
                widgets(page).nth(targetIndex)
            );

            const response = await responsePromise;
            expect(response.status()).toBe(200);
            const body = await response.json();
            expect(body.success === true || body.SUCCESS === true).toBeTruthy();

            await expect(page.locator('.toast-alert.bg-success')).toContainText(
                'The dashboard order has been updated successfully.'
            );
            await expect(container(page)).not.toHaveClass(/ui-sortable-disabled/);

            const updatedOrder = await getCardOrder(page);
            expect(updatedOrder.indexOf(sourceId)).toBe(targetIndex);
            expect(await container(page).getAttribute('data-dashboard-order')).toBe(
                updatedOrder.join(',')
            );
            return;
        } catch (error) {
            lastError = error;
            await expect(container(page)).not.toHaveClass(/ui-sortable-disabled/);
            await page.waitForTimeout(300);
        }
    }

    throw new Error(
        `Failed to drag and reorder "${heading}" after ${maxAttempts} attempts: ${lastError?.message}`
    );
}

test('Dashboard - Enable Drag & Drop and reorder all menu cards', async ({ page }) => {
    test.setTimeout(0);

    await page.goto(DASHBOARD_URL, { waitUntil: 'networkidle' });
    const initialOrder = await getCardOrder(page);

    try {
        for (const heading of MENU_CARDS) {
            await expect(cardByHeading(page, heading)).toBeVisible();
        }

        const toggle = page.locator('#dashboardDragToggle');
        await toggle.check();
        await expect(toggle).toBeChecked();
        await expect(container(page)).toHaveClass(/drag-enabled/);
        await expect(container(page)).not.toHaveClass(/ui-sortable-disabled/);

        for (const heading of MENU_CARDS) {
            await dragCardWithRetry(page, heading, MAX_DRAG_ATTEMPTS);
        }

        expect(await getCardOrder(page)).toEqual(initialOrder);
    } finally {
        await restoreDashboardOrder(page, initialOrder);
    }
});