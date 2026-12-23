const { chromium } = require('/home/user/Doubao/chats/38460964111388162/sites/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/local/bin/chromium', args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1100, height: 1000 }, deviceScaleFactor: 2 });
  await p.goto('https://github.com/ONGIKAN/ONGIKAN', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await p.waitForTimeout(6000);
  const art = await p.$('article.markdown-body');
  if (art) await art.screenshot({ path: 'preview-README-live.png' });
  const info = await p.evaluate(() => {
    const a = document.querySelector('article.markdown-body');
    return {
      present: !!a,
      tables: a ? a.querySelectorAll('table').length : 0,
      rows: a ? a.querySelectorAll('tbody tr').length : 0,
      details: a ? a.querySelectorAll('details').length : 0,
      hasForkText: a ? a.innerText.includes('fork 自') : false,
      links: a ? [...a.querySelectorAll('a[href*="github.com/ONGIKAN/"]')].map(x => x.getAttribute('href')).filter(Boolean).length : 0,
      badgeOk: a ? [...a.querySelectorAll('img')].map(i => i.naturalWidth > 0) : [],
      height: a ? Math.round(a.getBoundingClientRect().height) : 0,
    };
  });
  console.log(JSON.stringify(info));
  await b.close();
})();
