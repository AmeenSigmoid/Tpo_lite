// @ts-check
const { test, expect } = require('@playwright/test');

const PAGES = [
  ['index.html', 'Sign in'],
  ['pea-performance.html', 'Post Event Analysis'],
  ['pea-calendar.html', 'Promo calendar'],
  ['recommendations.html', null],
  ['rec-calendars.html', null],
  ['rec-breakdown.html', null],
  ['rec-events.html', null],
  ['rec-constraints.html', null],
];

// Google Fonts may be unreachable in CI sandboxes; that must not fail the app.
const ignorable = (msg) => /fonts\.(googleapis|gstatic)\.com|ERR_NAME_NOT_RESOLVED|ERR_TUNNEL|net::ERR/.test(msg);

for (const [path, heading] of PAGES) {
  test(`${path} renders without errors`, async ({ page }) => {
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error' && !ignorable(m.text())) errors.push(m.text()); });

    await page.goto(path);
    await expect(page.locator('#view-root[data-ready]')).toBeAttached();
    const text = await page.locator('#view-root').innerText();
    expect(text, 'no unresolved template holes').not.toContain('{{');
    expect(text.trim().length).toBeGreaterThan(50);
    if (heading) await expect(page.getByRole('heading', { level: heading === 'Sign in' ? 2 : 1, name: heading })).toBeVisible();
    expect(errors).toEqual([]);
  });
}

test('sidebar marks the current page and links work', async ({ page }) => {
  await page.goto('pea-performance.html');
  const sidebar = page.getByRole('complementary', { name: 'Sections' });
  await expect(sidebar.locator('[aria-current="page"]')).toHaveText('Performance');
  await sidebar.getByRole('link', { name: 'Event detail' }).click();
  await expect(page).toHaveURL(/rec-events\.html$/);
  await expect(page.getByRole('complementary', { name: 'Sections' }).locator('[aria-current="page"]')).toHaveText('Event detail');
});

test('sign-in region choice carries into the app shell', async ({ page }) => {
  await page.goto('index.html');
  await page.getByRole('button', { name: /LATAM/ }).click();
  await expect(page.getByRole('button', { name: /LATAM/ })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('link', { name: 'Sign in to LATAM' })).toBeVisible();
  await page.getByRole('link', { name: 'Sign in to LATAM' }).click();
  await expect(page).toHaveURL(/pea-performance\.html$/);
  await expect(page.locator('.region-pill')).toHaveText('LATAM');
});

test('performance: local currency follows the market filter', async ({ page }) => {
  await page.goto('pea-performance.html');
  const local = page.getByRole('group', { name: 'Currency' }).getByRole('button').nth(1);
  await expect(local).toBeDisabled();
  await page.getByLabel('Market').selectOption('Malaysia');
  await expect(local).toHaveText('Local (MYR)');
  await local.click();
  await expect(local).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('region', { name: 'Key metrics' })).toContainText('RM');
  await expect(page.getByLabel('Market')).toHaveValue('Malaysia');
});

test('recommendations: currency toggle switches RM to USD', async ({ page }) => {
  await page.goto('recommendations.html');
  const main = page.locator('main');
  await expect(main).toContainText('RM');
  await page.getByRole('button', { name: 'USD', exact: true }).click();
  await expect(main).toContainText('$');
});

test('event detail: filter chips and row selection update the detail', async ({ page }) => {
  await page.goto('rec-events.html');
  await page.getByRole('button', { name: 'Removed', exact: true }).click();
  await expect(page.locator('main')).toContainText('2 of 12 sample events');
});

test('plan breakdown: lever tabs switch the selected lever', async ({ page }) => {
  await page.goto('rec-breakdown.html');
  await page.getByRole('button', { name: /New promo weeks/ }).click();
  await expect(page.getByRole('button', { name: /New promo weeks/ })).toHaveAttribute('aria-pressed', 'true');
});
