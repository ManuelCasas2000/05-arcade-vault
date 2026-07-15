const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 1600 } });

  const screenshotDir = path.join(process.cwd(), '.playwright-screenshots');
  if (!fs.existsSync(screenshotDir)) {
    fs.mkdirSync(screenshotDir, { recursive: true });
  }

  try {
    await page.goto('http://localhost:3000/salon', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1500);

    // Take full screenshot
    await page.screenshot({
      path: path.join(screenshotDir, '10-salon-full.png'),
      fullPage: false
    });

    console.log('✓ Salon full screenshot saved');

    // Zoom on tabs area
    await page.screenshot({
      path: path.join(screenshotDir, '11-salon-tabs-zoom.png'),
      clip: { x: 0, y: 200, width: 1280, height: 400 }
    });

    console.log('✓ Salon tabs zoom saved');
    await browser.close();
  } catch (err) {
    console.error('Error:', err);
    await browser.close();
    process.exit(1);
  }
})();
