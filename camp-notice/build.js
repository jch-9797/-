// 토요일·일요일 캠프 안내문(포스터)과 안내문자 이미지를 만든다.
// 사용법: node build.js   (images/sat.png, images/sun.png 필요)
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const ACCOUNT = '3333-26-2755796';
const CONTACT = '010-9797-4396';
const MONTH = '12월';
const img = (f) => 'data:image/png;base64,' + fs.readFileSync(path.join(__dirname, 'images', f)).toString('base64');

const SAT = { color: '#1f5f73', soft: '#eaf2f4', dark: '#16485a', image: 'sat.png' };
const SUN = { color: '#d9692b', soft: '#fbeadf', dark: '#b4521c', image: 'sun.png' };

const sunCommon = (price, who) => ({
  ...SUN,
  day: '일요일 캠프', name: '공존',
  tagline: '5세부터 20세까지, 함께 어울리는 통합 수업',
  price, priceNote: who ? `1회 · ${who}` : '1회',
  badge: who ? `일요일 캠프 · ${who}` : '일요일 캠프',
  lead: ['게으름에서 멀어지는 통합 수업입니다.', '5세부터 20세까지 한자리에서 함께합니다.'],
  datesTitle: `${MONTH} 일정`,
  dates: [['12월 6일', '일요일 12:00~13:30'], ['12월 20일', '일요일 12:00~13:30']],
  datesNote: '날짜마다 1회씩 따로 신청합니다. 원하는 날짜를 골라 신청해 주세요.',
  steps: [],
  tags: ['12:00~13:30 연강', '5~20세', '공놀이', '음식 나눠 먹기', '작은 미션 1개'],
  rulesTitle: '수업 안내',
  rules: [
    '<b>12:00~13:30, 쉬는 시간 없이 연강</b>으로 진행합니다.',
    "'공존'을 키워드로, 서로 다른 나이의 아이들이 함께 지냅니다.",
    '학교에서 공놀이를 하고, 음식을 나누어 먹습니다.',
    '작은 미션이 하나 있습니다. 일요일인 만큼 <b>무겁지 않게</b> 진행합니다.',
    `참가비는 <b>1회 ${price}</b>${who ? `(${who})` : ''}입니다. 두 날 모두 참여하면 2회분입니다.`,
    '보강으로 참여하는 경우 <b>반드시 사전에 이야기가 되어야</b> 합니다.',
  ],
  msg: [
    ['sec', '일요일 캠프 「공존」', `1회 ${price}`],
    ...(who ? [['row', `<b>${who}</b> 참가비 안내입니다.`]] : []),
    ['row', '일정: <b>12월 6일(일), 12월 20일(일)</b>'],
    ['row', '시간: <b>12:00~13:30 (쉬는 시간 없이 연강)</b>'],
    ['row', '날짜마다 1회씩 따로 신청합니다. 원하는 날짜를 골라 신청해 주세요. (두 날 모두 참여 시 2회분)'],
    ['row', "'공존'을 키워드로, 게으름에서 멀어지는 통합 수업입니다."],
    ['row', '5세~20세가 함께, 학교에서 공놀이를 하고 음식을 나누어 먹습니다.'],
    ['row', '작은 미션이 하나 있습니다. 일요일인 만큼 무겁지 않게 진행합니다.'],
    ['row', '보강으로 참여하는 경우 <b>반드시 사전에 이야기가 되어야</b> 합니다.'],
  ],
});

const camps = [
  {
    ...SAT,
    file: '토요일캠프',
    day: '토요일 캠프', name: '실행', badge: '토요일 캠프',
    tagline: '계획하고, 직접 떠나는 또래 여행 수업',
    price: '20만 원', priceNote: '2회 과정',
    lead: ['한곳에 머물지 않는 수업입니다.', '또래와 이야기를 나누며 함께 떠나는 여행 수업입니다.'],
    datesTitle: '', dates: [], datesNote: '',
    steps: [['1회차 · 12월 5일(토)', '계획 수업', '12:30~13:20'], ['2회차 · 12월 19일(토)', '계획 실행', '12:30~17:30']],
    tags: [],
    rulesTitle: '참석 안내',
    rules: [
      '1회차는 아이들이 모두 모이면 바로 시작합니다. <b>12시 10분쯤 시작하는 경우도 있으니</b> 여유 있게 와 주세요.',
      '<b>2회 모두 참석</b>해야 합니다.',
      '1회차(계획)에 빠지면 <b>다른 날 보강</b>을 받아야 2회차에 참여할 수 있습니다.',
      '2회차(실행)는 여러 학생이 함께 움직여 <b>개별 보강이 어렵습니다.</b> 그 달에 꼭 참석해 주세요.',
      '공휴일 등이 겹치면 전체 일정을 옮기거나, 두 그룹으로 나누어 다른 날 진행할 수 있습니다.',
      '멀리 가는 캠프라 <b>혼자 버스를 탈 수 있는 초등 고학년부터</b> 참여할 수 있습니다.',
      '대기 학생이 많아 바로 등록은 어렵지만, <b>대기 신청</b>은 가능합니다.',
    ],
    msg: [
      ['sec', '토요일 캠프 「실행」', '2회 · 총 20만 원'],
      ['row', '1회차 <b>12월 5일(토) 12:30~13:20</b> 계획 수업'],
      ['row', '2회차 <b>12월 19일(토) 12:30~17:30</b> 계획 실행'],
      ['row', '1회차는 아이들이 모두 모이면 바로 시작합니다. 12시 10분쯤 시작하는 경우도 있으니 여유 있게 와 주세요.'],
      ['row', '한곳에 머물지 않는 수업입니다. 또래와 이야기를 나누며 함께 떠나는 여행 수업입니다.'],
      ['row', '멀리 가는 캠프라 <b>혼자 버스를 탈 수 있는 초등 고학년부터</b> 참여할 수 있습니다.'],
      ['note', '※ 참석 안내'],
      ['row', '<b>2회 모두 참석</b>해야 합니다.'],
      ['row', '1회차(계획)에 못 오시면 다른 날 보강을 받으셔야 2회차에 참여할 수 있습니다.'],
      ['row', '2회차(실행)는 개별 보강이 어려워 그 달에 꼭 참석해 주세요.'],
      ['row', '공휴일 등이 겹치면 전체 일정을 옮기거나, 두 그룹으로 나누어 다른 날 진행할 수 있습니다.'],
      ['row', '대기 학생이 많아 바로 등록은 어렵지만, 대기 신청은 가능합니다.'],
    ],
  },
  { file: '일요일캠프_15만원', ...sunCommon('15만 원', '') },
  { file: '일요일캠프_10만원_센터학생', ...sunCommon('10만 원', '센터 수업 학생') },
];

const baseCss = `
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: 'Pretendard', sans-serif; color: #2b2a28; word-break: keep-all; }
  b { font-weight: 700; }
`;

function poster(c) {
  return `<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><style>${baseCss}
  body { width: 1240px; background: #f7f2e9; }
  .page { padding: 70px 80px 64px; }
  .hero { width: 100%; height: 720px; border-radius: 40px; overflow: hidden; position: relative; }
  .hero img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .badge { position: absolute; left: 36px; top: 36px; background: ${c.color}; color: #fff;
    font-size: 28px; font-weight: 700; padding: 12px 28px; border-radius: 999px; }
  .head { display: flex; justify-content: space-between; align-items: flex-end; margin-top: 52px; }
  h1 { font-size: 96px; font-weight: 800; letter-spacing: -0.03em; line-height: 1.05; }
  h1 em { font-style: normal; color: ${c.color}; }
  .tagline { font-size: 32px; font-weight: 600; color: #6b6355; margin-top: 18px; }
  .price { text-align: right; flex: none; }
  .price b { font-size: 72px; font-weight: 800; color: ${c.color}; letter-spacing: -0.02em; }
  .price small { display: block; font-size: 26px; font-weight: 600; color: #6b6355; margin-top: 4px; }
  .sorry { margin-top: 40px; font-size: 29px; font-weight: 600; color: #6b6355; background: #efe8db; border-radius: 22px; padding: 22px 32px; }
  .card { background: #fff; border-radius: 36px; margin-top: 48px; padding: 48px 52px 50px; }
  .lead { font-size: 34px; font-weight: 600; line-height: 1.55; }
  .steps, .dates { display: flex; gap: 20px; margin-top: 30px; }
  .step, .date { flex: 1; border-radius: 22px; padding: 26px 30px; background: ${c.soft}; }
  .step .n { font-size: 26px; font-weight: 700; color: ${c.color}; }
  .step .t { font-size: 40px; font-weight: 800; margin-top: 6px; }
  .step .tm { font-size: 34px; font-weight: 700; color: ${c.dark}; margin-top: 4px; }
  .date .d { font-size: 46px; font-weight: 800; color: ${c.dark}; letter-spacing: -0.01em; }
  .date .w { font-size: 30px; font-weight: 700; color: ${c.color}; margin-top: 4px; }
  .dnote { font-size: 27px; color: #6b6355; margin-top: 16px; }
  .tags { display: flex; gap: 14px; margin-top: 30px; flex-wrap: wrap; }
  .tag { font-size: 28px; font-weight: 700; color: ${c.dark}; background: ${c.soft}; border-radius: 999px; padding: 12px 26px; }
  .label { font-size: 26px; font-weight: 800; margin-top: 40px; color: ${c.color}; }
  ul { list-style: none; margin-top: 10px; }
  li { position: relative; padding-left: 30px; font-size: 29px; line-height: 1.6; color: #45423c; margin-top: 12px; }
  li::before { content: ""; position: absolute; left: 4px; top: 19px; width: 10px; height: 10px; border-radius: 50%; background: ${c.color}; }
  li b { color: #2b2a28; }
  .pay { margin-top: 40px; border-radius: 36px; background: #2b2a28; color: #fff; padding: 46px 52px; }
  .pay-top { display: flex; justify-content: space-between; align-items: center; }
  .k { font-size: 24px; font-weight: 600; color: #bdb5a6; letter-spacing: 0.04em; }
  .bank { font-size: 44px; font-weight: 800; margin-top: 8px; }
  .bank span { color: #f2d06b; margin-left: 10px; letter-spacing: 0.01em; }
  .holder { text-align: right; }
  .holder b { display: block; font-size: 48px; font-weight: 800; margin-top: 6px; }
  .pay-notes { margin-top: 32px; padding-top: 28px; border-top: 2px solid #4a4843; }
  .pn { font-size: 30px; font-weight: 500; line-height: 1.6; color: #e9e4da; }
  .pn + .pn { margin-top: 6px; }
  .pn b { color: #f2d06b; font-weight: 800; }
  .dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: #f2d06b; margin-right: 16px; vertical-align: middle; }
  .contact { margin-top: 28px; background: #fff; border-radius: 28px; padding: 30px 52px;
    display: flex; justify-content: space-between; align-items: center; }
  .contact .k { color: #8a7f6c; font-size: 28px; font-weight: 700; }
  .contact b { font-size: 44px; font-weight: 800; letter-spacing: 0.01em; }
  </style></head><body><div class="page">
    <div class="hero"><img src="${img(c.image)}"><div class="badge">${c.badge}</div></div>
    <div class="head">
      <div><h1>${c.day} <em>「${c.name}」</em></h1><p class="tagline">${c.tagline}</p></div>
      <div class="price"><b>${c.price}</b><small>${c.priceNote}</small></div>
    </div>
    <section class="card">
      <p class="lead">${c.lead.join('<br>')}</p>
      ${c.steps.length ? `<div class="steps">${c.steps.map(([n, t, tm]) => `<div class="step"><div class="n">${n}</div><div class="t">${t}</div><div class="tm">${tm}</div></div>`).join('')}</div>` : ''}
      ${c.dates.length ? `<div class="label">${c.datesTitle}</div><div class="dates" style="margin-top:14px">${c.dates.map(([d, w]) => `<div class="date"><div class="d">${d}</div><div class="w">${w}</div></div>`).join('')}</div><p class="dnote">${c.datesNote}</p>` : ''}
      ${c.tags.length ? `<div class="tags">${c.tags.map((t) => `<span class="tag">${t}</span>`).join('')}</div>` : ''}
      <div class="label">${c.rulesTitle}</div>
      <ul>${c.rules.map((r) => `<li>${r}</li>`).join('')}</ul>
    </section>
    <section class="pay">
      <div class="pay-top">
        <div><div class="k">입금 계좌</div><div class="bank">카카오뱅크 <span>${ACCOUNT}</span></div></div>
        <div class="holder"><div class="k">예금주</div><b>드러나다</b></div>
      </div>
      <div class="pay-notes">
        <div class="pn"><span class="dot"></span>입금자명은 <b>아이 이름</b>으로 해 주세요.</div>
        <div class="pn"><span class="dot"></span><b>입금이 확인되어야 등록이 완료됩니다.</b></div>
      </div>
    </section>
    <section class="contact"><span class="k">문의</span><b>${CONTACT}</b></section>
  </div></body></html>`;
}

function message(c) {
  const lines = c.msg.map(([t, a, b]) =>
    t === 'sec' ? `<div class="sec">${a}<span>${b}</span></div>`
    : t === 'note' ? `<div class="note">${a}</div>`
    : `<div class="row">${a}</div>`).join('');
  return `<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><style>${baseCss}
  body { width: 1080px; background: #e9e6df; }
  .wrap { padding: 70px 60px 80px; }
  .top { display: flex; align-items: center; gap: 22px; margin-bottom: 34px; }
  .avatar { width: 84px; height: 84px; border-radius: 28px; background: #2b2a28; color: #f2d06b;
    display: flex; align-items: center; justify-content: center; font-size: 36px; font-weight: 800; }
  .who { font-size: 34px; font-weight: 700; }
  .meta { font-size: 24px; color: #8a8478; margin-top: 4px; }
  .bubble { background: #fff; border-radius: 10px 44px 44px 44px; overflow: hidden; }
  .bubble img { width: 100%; display: block; aspect-ratio: 3 / 2; object-fit: cover; }
  .txt { padding: 52px 58px 56px; font-size: 32px; line-height: 1.7; color: #2a2926; }
  .title { font-size: 42px; font-weight: 800; letter-spacing: -0.02em; margin-bottom: 22px; }
  .sec { font-size: 36px; font-weight: 800; margin-top: 40px; padding-bottom: 12px; color: ${c.color};
    border-bottom: 3px solid ${c.color}; display: flex; justify-content: space-between; align-items: baseline; }
  .sec span { font-size: 29px; font-weight: 700; }
  .row { margin-top: 8px; padding-left: 26px; text-indent: -26px; }
  .row::before { content: "·"; display: inline-block; width: 26px; text-indent: 0; font-weight: 800; }
  .note { font-size: 29px; font-weight: 700; margin-top: 24px; color: #555; }
  .pay { margin-top: 44px; background: #f6f3ec; border-radius: 24px; padding: 34px 38px; }
  .pay .k { font-size: 26px; font-weight: 700; color: #8a8478; }
  .pay .v { font-size: 36px; font-weight: 800; margin-top: 6px; }
  .pay .a { font-size: 40px; font-weight: 800; color: ${c.dark}; margin-top: 2px; letter-spacing: 0.01em; }
  .pay .warn { margin-top: 20px; padding-top: 18px; border-top: 2px dashed #d8d1c3; font-size: 30px; line-height: 1.65; }
  .pay .warn b { color: #c0392b; }
  .end { margin-top: 40px; }
  .end b { font-weight: 800; }
  </style></head><body><div class="wrap">
    <div class="top"><div class="avatar">드</div><div><div class="who">드러나다</div><div class="meta">${c.day} 안내</div></div></div>
    <div class="bubble">
      <img src="${img(c.image)}">
      <div class="txt">
        <div class="title">[${MONTH} ${c.day} 「${c.name}」 안내]</div>
        안녕하세요. ${MONTH} 안내가 늦어져 죄송합니다.<br>${MONTH} ${c.day} 일정을 안내드립니다.
        ${lines}
        <div class="pay">
          <div class="k">입금 계좌</div>
          <div class="v">카카오뱅크 · 예금주 드러나다</div>
          <div class="a">${ACCOUNT}</div>
          <div class="warn">· 입금자명은 <b>아이 이름</b>으로 해 주세요.<br>· <b>입금이 확인되어야 등록이 완료됩니다.</b></div>
        </div>
        <p class="end">문의: <b>${CONTACT}</b><br>감사합니다.</p>
      </div>
    </div>
  </div></body></html>`;
}

// 기존 학생용: 두 수업을 한 장에, 금액 없이 "지난달과 같은 금액" 안내
function existing() {
  const S = camps[0], U = camps[1];
  const card = (c, rows, extra) => `
    <section class="card">
      <div class="photo"><img src="${img(c.image)}"><div class="badge" style="background:${c.color}">${c.day}</div></div>
      <div class="body">
        <h2>${c.day} <em style="color:${c.color}">「${c.name}」</em></h2>
        <p class="tagline">${c.tagline}</p>
        ${extra}
        <ul>${rows.map((r) => `<li style="--c:${c.color}">${r}</li>`).join('')}</ul>
      </div>
    </section>`;
  const satExtra = `<div class="boxes">${S.steps.map(([n, t, tm]) => `
    <div class="box" style="background:${S.soft}"><div class="n" style="color:${S.color}">${n}</div><div class="t">${t}</div><div class="tm" style="color:${S.dark}">${tm}</div></div>`).join('')}</div>`;
  const sunExtra = `<div class="boxes">${U.dates.map(([d]) => `
    <div class="box" style="background:${U.soft}"><div class="n" style="color:${U.color}">일요일</div><div class="t">${d}</div><div class="tm" style="color:${U.dark}">12:00~13:30 연강</div></div>`).join('')}</div>`;
  const satRows = [
    '1회차는 아이들이 모두 모이면 바로 시작합니다. <b>12시 10분쯤 시작하는 경우도 있으니</b> 여유 있게 와 주세요.',
    '<b>2회 모두 참석</b>해야 합니다. 1회차(계획)에 빠지면 다른 날 보강을 받아야 2회차에 참여할 수 있습니다.',
    '2회차(실행)는 여러 학생이 함께 움직여 <b>개별 보강이 어렵습니다.</b> 그 달에 꼭 참석해 주세요.',
    '공휴일 등이 겹치면 전체 일정을 옮기거나, 두 그룹으로 나누어 다른 날 진행할 수 있습니다.',
  ];
  const sunRows = [
    '<b>쉬는 시간 없이 연강</b>으로 진행합니다.',
    '날짜마다 1회씩 따로 신청합니다. 원하는 날짜를 골라 알려 주세요.',
    '5세~20세가 함께, 학교에서 공놀이를 하고 음식을 나누어 먹습니다.',
    '작은 미션이 하나 있습니다. 일요일인 만큼 <b>무겁지 않게</b> 진행합니다.',
    '보강으로 참여하는 경우 <b>반드시 사전에 이야기가 되어야</b> 합니다.',
  ];
  return `<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><style>${baseCss}
  body { width: 1240px; background: #f7f2e9; }
  .page { padding: 76px 80px 64px; }
  .eyebrow { display: inline-block; font-size: 24px; font-weight: 700; color: #8a7f6c; border: 2px solid #cfc5b2; border-radius: 999px; padding: 8px 22px; }
  h1 { font-size: 92px; font-weight: 800; letter-spacing: -0.03em; margin-top: 24px; line-height: 1.1; }
  .thanks { margin-top: 30px; background: #fff; border-radius: 30px; padding: 34px 44px; font-size: 32px; line-height: 1.6; font-weight: 500; color: #45423c; }
  .thanks b { font-weight: 800; color: #2b2a28; }
  .card { background: #fff; border-radius: 36px; margin-top: 36px; overflow: hidden; }
  .photo { height: 430px; position: relative; }
  .photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .badge { position: absolute; left: 32px; top: 32px; color: #fff; font-size: 26px; font-weight: 700; padding: 10px 26px; border-radius: 999px; }
  .body { padding: 40px 48px 46px; }
  h2 { font-size: 60px; font-weight: 800; letter-spacing: -0.02em; }
  h2 em { font-style: normal; }
  .tagline { font-size: 29px; font-weight: 600; color: #6b6355; margin-top: 8px; }
  .boxes { display: flex; gap: 18px; margin-top: 28px; }
  .box { flex: 1; border-radius: 22px; padding: 22px 28px; }
  .box .n { font-size: 24px; font-weight: 700; }
  .box .t { font-size: 38px; font-weight: 800; margin-top: 4px; }
  .box .tm { font-size: 32px; font-weight: 700; margin-top: 2px; }
  ul { list-style: none; margin-top: 18px; }
  li { position: relative; padding-left: 28px; font-size: 28px; line-height: 1.6; color: #45423c; margin-top: 10px; }
  li::before { content: ""; position: absolute; left: 4px; top: 18px; width: 10px; height: 10px; border-radius: 50%; background: var(--c); }
  li b { color: #2b2a28; }
  .pay { margin-top: 40px; border-radius: 36px; background: #2b2a28; color: #fff; padding: 46px 52px; }
  .fee { font-size: 40px; font-weight: 800; line-height: 1.4; }
  .fee span { color: #f2d06b; }
  .feenote { font-size: 27px; color: #cfc8ba; margin-top: 10px; line-height: 1.55; }
  .acct { margin-top: 30px; padding-top: 28px; border-top: 2px solid #4a4843; display: flex; justify-content: space-between; align-items: center; }
  .k { font-size: 24px; font-weight: 600; color: #bdb5a6; }
  .bank { font-size: 42px; font-weight: 800; margin-top: 6px; }
  .bank span { color: #f2d06b; margin-left: 10px; }
  .holder { text-align: right; }
  .holder b { display: block; font-size: 44px; font-weight: 800; margin-top: 6px; }
  .pn { font-size: 29px; line-height: 1.6; color: #e9e4da; margin-top: 8px; }
  .pn b { color: #f2d06b; font-weight: 800; }
  .dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: #f2d06b; margin-right: 16px; vertical-align: middle; }
  .notes { margin-top: 24px; }
  .contact { margin-top: 28px; background: #fff; border-radius: 28px; padding: 30px 52px; display: flex; justify-content: space-between; align-items: center; }
  .contact .k { color: #8a7f6c; font-size: 28px; font-weight: 700; }
  .contact b { font-size: 44px; font-weight: 800; }
  </style></head><body><div class="page">
    <div class="eyebrow">함께해 주시는 가정께</div>
    <h1>${MONTH} 수업 안내</h1>
    <div class="thanks"><b>늘 믿고 함께해 주셔서 진심으로 감사드립니다.</b><br>${MONTH} 토요일·일요일 수업 일정을 안내드립니다.</div>
    ${card(S, satRows, satExtra)}
    ${card(U, sunRows, sunExtra)}
    <section class="pay">
      <div class="fee">회비는 <span>지난달과 같은 금액</span>으로<br>입금해 주세요.</div>
      <div class="feenote">그동안 각 가정의 상황에 맞춰 정해 온 회비 그대로 입금해 주시면 됩니다.</div>
      <div class="acct">
        <div><div class="k">입금 계좌</div><div class="bank">카카오뱅크 <span>${ACCOUNT}</span></div></div>
        <div class="holder"><div class="k">예금주</div><b>드러나다</b></div>
      </div>
      <div class="notes">
        <div class="pn"><span class="dot"></span>입금자명은 <b>아이 이름</b>으로 해 주세요.</div>
        <div class="pn"><span class="dot"></span><b>입금이 확인되어야 등록이 완료됩니다.</b></div>
      </div>
    </section>
    <section class="contact"><span class="k">문의</span><b>${CONTACT}</b></section>
  </div></body></html>`;
}

(async () => {
  for (const f of fs.readdirSync(__dirname)) if (f.endsWith('.png')) fs.unlinkSync(path.join(__dirname, f));
  {
    const b = await chromium.launch();
    const page = await b.newPage({ viewport: { width: 1240, height: 800 } });
    await page.setContent(existing(), { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const out = path.join(__dirname, `${MONTH}_수업안내_기존학생.png`);
    await page.screenshot({ path: out, fullPage: true });
    console.log('saved', out);
    await b.close();
  }
  const browser = await chromium.launch();
  for (const c of camps) {
    for (const [kind, fn, width] of [['안내문', poster, 1240], ['안내문자', message, 1080]]) {
      const page = await browser.newPage({ viewport: { width, height: 800 } });
      await page.setContent(fn(c), { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      const out = path.join(__dirname, `${c.file}_${kind}.png`);
      await page.screenshot({ path: out, fullPage: true });
      console.log('saved', out);
      await page.close();
    }
  }
  await browser.close();
})();
