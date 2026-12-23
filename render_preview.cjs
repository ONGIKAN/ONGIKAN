const { chromium } = require('/home/user/Doubao/chats/38460964111388162/sites/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/local/bin/chromium', args: ['--no-sandbox'] });
  for (const mode of ['light', 'dark']) {
    const p = await b.newPage({ viewport: { width: 1100, height: 900 }, deviceScaleFactor: 2 });
    await p.goto('file:///tmp/preview_' + mode + '.html', { waitUntil: 'load' });
    await p.waitForTimeout(2500);
    await p.evaluate(() => document.querySelectorAll('details').forEach(d => d.open = true));
    await p.waitForTimeout(400);
    await p.screenshot({ path: `/home/user/Doubao/chats/38460964111388162/ongikan-profile/preview-README-${mode}.png`, fullPage: true });
    const info = await p.evaluate(() => ({
      height: document.body.scrollHeight,
      tables: document.querySelectorAll('table').length,
      rows: document.querySelectorAll('tbody tr').length,
      badgesLoaded: [...document.querySelectorAll('img')].map(i => i.complete && i.naturalWidth > 0),
    }));
    console.log(mode, JSON.stringify(info));
    await p.close();
  }
  await b.close();
})();
