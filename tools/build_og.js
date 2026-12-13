// Render tools/og.html menjadi img/og.png (1200x630). Perlu Playwright: npm i -D playwright
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.resolve(__dirname, 'og.html'));
  await page.waitForLoadState('load');
  await page.screenshot({ path: path.resolve(__dirname, '../img/og.png'), type: 'png' });
  await browser.close();
  console.log('img/og.png dibuat');
})();
