const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  try {
    await page.goto('http://localhost:3000/sala', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);

    // Get computed styles of the first chip
    const chipInfo = await page.evaluate(() => {
      const chip = document.querySelector('.chip');
      if (!chip) return { error: 'No chip found' };

      const styles = window.getComputedStyle(chip);
      const rect = chip.getBoundingClientRect();

      return {
        text: chip.textContent,
        display: styles.display,
        visibility: styles.visibility,
        opacity: styles.opacity,
        color: styles.color,
        background: styles.background,
        x: rect.x,
        y: rect.y,
        width: rect.width,
        height: rect.height,
        offsetParent: chip.offsetParent ? chip.offsetParent.className : 'none',
        parentDisplay: window.getComputedStyle(chip.parentElement).display,
        parentVisibility: window.getComputedStyle(chip.parentElement).visibility
      };
    });

    console.log('Chip info:', JSON.stringify(chipInfo, null, 2));

    // Also check the av-chips container
    const chipsContainer = await page.evaluate(() => {
      const container = document.querySelector('.av-chips');
      if (!container) return { error: 'av-chips not found' };

      const styles = window.getComputedStyle(container);
      const rect = container.getBoundingClientRect();

      return {
        display: styles.display,
        flexWrap: styles.flexWrap,
        gap: styles.gap,
        x: rect.x,
        y: rect.y,
        width: rect.width,
        height: rect.height,
        childrenCount: container.querySelectorAll('.chip').length
      };
    });

    console.log('\nChips container info:', JSON.stringify(chipsContainer, null, 2));

  } catch (err) {
    console.error('Error:', err);
  } finally {
    await browser.close();
  }
})();
