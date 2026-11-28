// Old saved demo data (menu without newer posters, missing dish, edited price) is upgraded on load
const { chromium } = require('playwright'); const path = require('path');
const D = 'file://' + path.resolve(process.argv[2]) + '/';
(async () => { const b = await chromium.launch(); const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(D + 'guest.html'); await p.waitForTimeout(300); await p.click('[data-a=join]'); await p.waitForTimeout(200);
  await p.evaluate(() => { const S = JSON.parse(localStorage.getItem('resto.palatino.v8')); S.menu.forEach(m => { delete m.poster; delete m.explode; }); S.menu = S.menu.filter(m => m.id !== 'b3'); S.menu.find(m => m.id === 'a1').price = 99; localStorage.setItem('resto.palatino.v8', JSON.stringify(S)); });
  await p.reload(); await p.waitForTimeout(400);
  const r = await p.evaluate(() => [!!dish('d3').poster, !!dish('b3'), dish('a1').price, !!dish('z1').explode]);
  if (!(r[0] && r[1] && r[2] === 99 && r[3])) errs.push('sync ' + JSON.stringify(r));
  console.log(errs.join('\n') || 'OK'); await b.close(); })();
