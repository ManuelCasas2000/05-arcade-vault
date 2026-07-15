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
    await page.goto('http://localhost:3000/sala', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1500);

    // Take screenshot without scrolling - show everything in viewport
    await page.screenshot({
      path: path.join(screenshotDir, '08-full-viewport.png'),
      fullPage: false
    });

    console.log('✓ Full viewport screenshot saved to 08-full-viewport.png');
    await browser.close();
  } catch (err) {
    console.error('Error:', err);
    await browser.close();
    process.exit(1);
  }
})();
