// 사용법: node render.js [계좌번호]
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const account = process.argv[2] || '계좌번호 입력';

(async () => {
  const browser = await chromium.launch();
  for (const name of ['poster', 'message']) {
    const html = fs.readFileSync(path.join(__dirname, `${name}.html`), 'utf8')
      .replace('{{ACCOUNT}}', account);
    const page = await browser.newPage({ viewport: { width: name === 'poster' ? 1240 : 1080, height: 800 } });
    await page.setContent(html);
    await page.evaluate(() => document.fonts.ready);
    const out = path.join(__dirname, name === 'poster' ? '주말캠프_안내문.png' : '주말캠프_안내문자.png');
    await page.screenshot({ path: out, fullPage: true });
    console.log('saved', out);
    await page.close();
  }
  await browser.close();
})();
