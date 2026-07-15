const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 1600 } });

  try {
    await page.goto('http://localhost:3000/sala', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);

    const debug = await page.evaluate(() => {
      const hero = document.querySelector('.av-hero');
      const filters = document.querySelector('.av-filters');
      const chipsContainer = Array.from(document.querySelectorAll('div')).find(div => {
        const child = div.querySelector('.av-chips');
        return child && div.style.maxWidth === '1320px';
      });
      const chipsDiv = document.querySelector('.av-chips');
      const chips = document.querySelectorAll('.chip');
      const firstChip = chips[0];
      const search = document.querySelector('.av-search');
      const grid = document.querySelector('.av-grid');
      const main = document.querySelector('.av-main');

      return {
        hero: hero ? { top: hero.getBoundingClientRect().top, height: hero.getBoundingClientRect().height } : null,
        filters: filters ? { top: filters.getBoundingClientRect().top, height: filters.getBoundingClientRect().height, display: window.getComputedStyle(filters).display } : null,
        search: search ? { top: search.getBoundingClientRect().top, height: search.getBoundingClientRect().height } : null,
        chipsContainer: chipsContainer ? { top: chipsContainer.getBoundingClientRect().top, height: chipsContainer.getBoundingClientRect().height, display: window.getComputedStyle(chipsContainer).display } : 'NOT_FOUND',
        chipsDiv: chipsDiv ? { top: chipsDiv.getBoundingClientRect().top, height: chipsDiv.getBoundingClientRect().height, display: window.getComputedStyle(chipsDiv).display, childCount: chipsDiv.children.length } : null,
        firstChip: firstChip ? { top: firstChip.getBoundingClientRect().top, height: firstChip.getBoundingClientRect().height, text: firstChip.textContent, display: window.getComputedStyle(firstChip).display } : null,
        grid: grid ? { top: grid.getBoundingClientRect().top, height: grid.getBoundingClientRect().height } : null,
        main: main ? { top: main.getBoundingClientRect().top, height: main.getBoundingClientRect().height } : null,
        viewportHeight: window.innerHeight,
        scrollY: window.scrollY
      };
    });

    console.log(JSON.stringify(debug, null, 2));

    await browser.close();
  } catch (err) {
    console.error('Error:', err);
    await browser.close();
  }
})();
