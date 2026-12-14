// @ts-check
const { test, expect } = require('@playwright/test');

for (const path of ['index.html', 'pea-performance.html', 'rec-calendars.html']) {
  test(`${path} has no page-level horizontal scroll on a phone`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('#view-root[data-ready]')).toBeAttached();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  });
}
