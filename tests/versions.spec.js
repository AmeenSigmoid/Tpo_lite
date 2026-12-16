// @ts-check
const { test, expect } = require('@playwright/test');

const ignorable = (msg) => /fonts\.(googleapis|gstatic)\.com|ERR_NAME_NOT_RESOLVED|ERR_TUNNEL|net::ERR/.test(msg);
const toggle = (page) => page.getByRole('navigation', { name: 'App version' });

test('version 2 renders without errors and shows the toggle', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !ignorable(m.text())) errors.push(m.text()); });
  for (const screen of ['Login', 'Main', 'PEACalendar', 'Recommendations', 'RecCalendars', 'RecBreakdown', 'RecEvents']) {
    await page.goto(`v2/#${screen}`);
    await expect(page.locator('#app')).not.toBeEmpty();
    expect(await page.locator('#app').innerText()).not.toContain('{{');
    await expect(toggle(page).getByRole('link', { name: 'Version 2' })).toHaveAttribute('aria-current', 'page');
  }
  expect(errors).toEqual([]);
});

test('every version 1 page shows the toggle with Version 1 selected', async ({ page }) => {
  for (const path of ['index.html', 'pea-performance.html', 'rec-constraints.html']) {
    await page.goto(path);
    await expect(toggle(page).getByRole('link', { name: 'Version 1' })).toHaveAttribute('aria-current', 'page');
  }
});

test('switching versions keeps the same screen, both ways', async ({ page }) => {
  await page.goto('rec-events.html');
  await toggle(page).getByRole('link', { name: 'Version 2' }).click();
  await expect(page).toHaveURL(/\/v2\/#RecEvents$/);
  await expect(page.locator('#app')).toContainText('Event detail');

  // Navigate inside v2, then switch back: lands on the matching v1 page.
  await page.goto('v2/#PEACalendar');
  await toggle(page).getByRole('link', { name: 'Version 1' }).click();
  await expect(page).toHaveURL(/\/pea-calendar\.html$/);
  await expect(page.locator('#view-root[data-ready]')).toBeAttached();
});

test('toggle does not overlap the top bar content on desktop', async ({ page }) => {
  for (const path of ['pea-performance.html', 'v2/#Main']) {
    await page.goto(path);
    const sw = await toggle(page).boundingBox();
    const items = page.locator('header > *');
    for (let i = 0; i < await items.count(); i++) {
      const b = await items.nth(i).boundingBox();
      if (!b || !sw) continue;
      const overlap = sw.x < b.x + b.width && b.x < sw.x + sw.width && sw.y < b.y + b.height && b.y < sw.y + sw.height;
      expect(overlap, `${path}: toggle overlaps header item ${i}`).toBe(false);
    }
  }
});
