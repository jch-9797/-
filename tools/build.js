// 수업안(실전사회성/수업안/*.html)을 site/programs/ 아래 웹 페이지와 A4 PDF로 만든다.
// 새 수업안을 추가하려면 programs.json에 한 줄 넣고: cd tools && node build.js
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'site', 'programs');
const FONTS = path.join(__dirname, 'node_modules', '@fontsource');
const list = JSON.parse(fs.readFileSync(path.join(__dirname, 'programs.json'), 'utf8'));

const shell = (head, body) =>
  `<!doctype html><html lang="ko"><head><meta charset="utf-8">` +
  `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">${head}` +
  `<style>body{margin:0}img{max-width:100%}[hidden]{display:none!important}` +
  `.back{display:inline-block;margin:16px max(16px,env(safe-area-inset-left,0px)) 0;font:600 14px "IBM Plex Sans KR",sans-serif;color:inherit}` +
  `@media print{.back{display:none}}</style></head><body>${body}</body></html>`;

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  for (const p of list) {
    const src = fs.readFileSync(path.join(ROOT, p.src), 'utf8');
    // 웹용: 원본 그대로 + 목록으로 돌아가는 링크
    fs.writeFileSync(path.join(OUT, p.slug + '.html'),
      shell('', `<a class="back" href="../programs.html">← 수업 기록</a>` + src));
    // 인쇄용: 글꼴을 로컬 파일로 바꿔 PDF로
    const fonts = ['black-han-sans/400.css', 'ibm-plex-sans-kr/400.css', 'ibm-plex-sans-kr/500.css', 'ibm-plex-sans-kr/600.css']
      .map(f => `<link rel="stylesheet" href="file://${FONTS}/${f}">`).join('');
    const tmp = path.join(OUT, '_print.html');
    fs.writeFileSync(tmp, shell(fonts, src.replace(/<link[^>]*fonts\.googleapis[^>]*>/, '')));
    const page = await browser.newPage();
    await page.goto('file://' + tmp);
    await page.evaluate(() => document.fonts.ready);
    if (!await page.evaluate(() => document.fonts.check('16px "IBM Plex Sans KR"', '가')))
      throw new Error('한글 글꼴을 불러오지 못했습니다: ' + p.slug);
    await page.pdf({ path: path.join(OUT, p.slug + '.pdf'), preferCSSPageSize: true, printBackground: true });
    await page.close(); fs.unlinkSync(tmp);
    console.log('만듦', p.slug);
  }
  await browser.close();
  const data = list.map(({ src, ...rest }) => rest);
  fs.writeFileSync(path.join(ROOT, 'site', 'programs-data.js'),
    '// tools/build.js가 만든 파일입니다. 직접 고치지 말고 tools/programs.json을 고치세요.\nwindow.PROGRAMS = ' + JSON.stringify(data, null, 2) + ';\n');
})().catch(e => { console.error(e); process.exit(1); });
