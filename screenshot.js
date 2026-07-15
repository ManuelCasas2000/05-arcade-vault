const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 1400 } });

  // Create .playwright-screenshots directory if it doesn't exist
  const screenshotDir = path.join(process.cwd(), '.playwright-screenshots');
  if (!fs.existsSync(screenshotDir)) {
    fs.mkdirSync(screenshotDir, { recursive: true });
  }

  try {
    // Screenshot 1: /sala - WITH CHIPS VISIBLE
    console.log('Taking screenshot 1 of /sala (hero + search + chips)...');
    await page.goto('http://localhost:3000/sala', { waitUntil: 'networkidle' });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(1000);
    // Capture from top to show hero + search + chips (about 550px needed)
    await page.screenshot({
      path: path.join(screenshotDir, '05-sala-con-chips.png'),
      clip: { x: 0, y: 0, width: 1280, height: 800 }
    });
    console.log('✓ Screenshot saved: 05-sala-con-chips.png');

    // Screenshot 2: /salon - WITH TABS VISIBLE
    console.log('Taking screenshot 2 of /salon (hero + podio + tabs)...');
    await page.goto('http://localhost:3000/salon', { waitUntil: 'networkidle' });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(1000);
    // Capture full view to show tabs (they're below hero)
    await page.screenshot({
      path: path.join(screenshotDir, '06-salon-con-tabs.png'),
      clip: { x: 0, y: 0, width: 1280, height: 900 }
    });
    console.log('✓ Screenshot saved: 06-salon-con-tabs.png');

    console.log('\n✅ New screenshots with chips and tabs saved!');
    await browser.close();
    process.exit(0);
  } catch (err) {
    console.error('Error:', err);
    await browser.close();
    process.exit(1);
  }
})();
