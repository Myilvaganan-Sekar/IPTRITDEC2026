const { test } = require('@playwright/test');
const HomePage = require('../pages/home.page');
const ResultPage = require('../pages/result.page');

test('Flight Search', async ({ page }) => {

  const home = new HomePage(page);
  const result = new ResultPage(page);

  await page.goto('https://www.goibibo.com/flights/');

  await home.searchFlight();

  // ✅ WAIT FOR RESULT PAGE (CRITICAL FIX)
  await page.waitForLoadState('networkidle');

  await result.getLowestFlight();
});