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
    await page.waitForTimeout(1000);

    // Scroll to show chips area (they're at y: 647.5)
    await page.evaluate(() => window.scrollTo(0, 600));
    await page.waitForTimeout(500);

    // Take screenshot showing chips
    await page.screenshot({
      path: path.join(screenshotDir, '07-chips-visible.png'),
      fullPage: false
    });

    console.log('✓ Screenshot showing chips area saved');
    await browser.close();
  } catch (err) {
    console.error('Error:', err);
    await browser.close();
    process.exit(1);
  }
})();
