const { chromium } = require('playwright');
const U=process.env.BASE_URL||'http://localhost:3000'; const R=[]; const ok=(n,c,x='')=>R.push(`${c?'PASS':'FAIL'}  ${n}${x?'  ('+x+')':''}`);
const T="Read chapter 4: Gauss's law";
(async()=>{const b=await chromium.launch(); const ctx=await b.newContext({viewport:{width:1280,height:900}}); const p=await ctx.newPage();
const errs=[]; p.on('console',m=>{if(m.type()==='error')errs.push(m.text())}); p.on('pageerror',e=>errs.push(String(e)));
await p.goto(U+'/',{waitUntil:'networkidle'});
const dueToday=p.locator('section',{has:p.getByRole('heading',{name:/^Due today/})});
const doneToday=()=>p.getByRole('button',{name:/^Completed today/});
const countOf=async loc=>Number((await loc.textContent()).match(/(\d+)\s*$/)?.[1]);
const beforeDone=await countOf(doneToday()); const beforeDue=await countOf(dueToday.getByRole('heading').first());
const status0=await p.locator('header p').first().textContent();
// complete from the row checkbox
const cb=dueToday.getByRole('checkbox',{name:new RegExp(`Mark “${T.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}” as done`)});
const cbh=await cb.elementHandle(); await cbh.click();
const anim=await cbh.evaluate(e=>getComputedStyle(e).animationName);
ok('checkbox plays pop animation on check', anim==='cf-check-pop', anim);
ok('task stays in Due today right after completing', await dueToday.locator('.cf-strike',{hasText:T}).count()===1);
ok('checkbox shows checked in place', await dueToday.getByRole('checkbox',{name:/as not done/}).count()===1);
ok('"Completed today" count updates immediately', await countOf(doneToday())===beforeDone+1, `${beforeDone}→${await countOf(doneToday())}`);
ok('"Due today" count drops to open tasks', await countOf(dueToday.getByRole('heading').first())===beforeDue-1, `${beforeDue}→${await countOf(dueToday.getByRole('heading').first())}`);
const status1=await p.locator('header p').first().textContent();
ok('status sentence counts open tasks', status0!==status1, status1.trim());
const stored=await p.evaluate(t=>JSON.parse(localStorage.getItem('campusflow:v1')).tasks.find(x=>x.title===t).completedAt,T);
ok('saved to storage immediately', !!stored);
ok('screen-reader announcement', (await p.getByRole('status').allTextContents()).join(' ').includes('Completed today'));
await p.waitForTimeout(1100);
const row=dueToday.locator('li',{hasText:T});
const bg=await row.evaluate(e=>getComputedStyle(e).backgroundColor);
ok('row darkens after the check', bg!=='rgba(0, 0, 0, 0)', bg);
const strike=await row.locator('.cf-strike').evaluate(e=>getComputedStyle(e).backgroundSize);
ok('strike line drawn across title', strike.startsWith('100%'), strike);
await doneToday().click(); await p.waitForTimeout(150);
ok('task also listed under Completed today', await p.locator('section',{has:doneToday()}).locator('.cf-strike',{hasText:T}).count()===1);
await doneToday().click();
// navigate away and back
await p.getByRole('link',{name:/^Tasks/}).first().click(); await p.waitForTimeout(400);
await p.getByRole('link',{name:/^Today/}).first().click(); await p.waitForTimeout(400);
ok('after returning: gone from Due today', await dueToday.locator('.cf-strike',{hasText:T}).count()===0);
await doneToday().click(); await p.waitForTimeout(150);
ok('after returning: present in Completed today', await p.locator('section',{has:doneToday()}).locator('.cf-strike',{hasText:T}).count()===1);
// complete and leave immediately
const T2='Lab report draft: recrystallisation of acetanilide';
await dueToday.getByRole('checkbox',{name:/Mark “Lab report draft/}).click();
await p.getByRole('link',{name:/^Schedule/}).first().click(); await p.waitForTimeout(300);
await p.getByRole('link',{name:/^Today/}).first().click(); await p.waitForTimeout(400);
ok('left immediately: not in Due today on return', await dueToday.locator('.cf-strike',{hasText:T2}).count()===0);
const cs=p.locator('section',{has:doneToday()});
if (await doneToday().getAttribute('aria-expanded')==='false') await doneToday().click(); await p.waitForTimeout(150);
ok('left immediately: in Completed today', await cs.locator('.cf-strike',{hasText:T2}).count()===1);
// reload
await p.reload({waitUntil:'networkidle'});
ok('after reload: not in Due today', await dueToday.locator('.cf-strike',{hasText:T}).count()===0 && await dueToday.locator('.cf-strike',{hasText:T2}).count()===0);
// uncheck from Completed today → back to open
if (await doneToday().getAttribute('aria-expanded')==='false') await doneToday().click();
await p.locator('section',{has:doneToday()}).getByRole('checkbox',{name:/Mark “Read chapter 4.*as not done/}).click(); await p.waitForTimeout(300);
ok('reopen: back in Due today', await dueToday.locator('.cf-strike',{hasText:T}).count()===1);
ok('reopen: removed from Completed today', await p.locator('section',{has:doneToday()}).locator('.cf-strike',{hasText:T}).count()===0);
// detail panel mark complete keeps row in place, dimmed
await dueToday.locator('li button').filter({hasText:'Read chapter 4'}).first().click(); await p.waitForTimeout(300);
await p.locator('aside').getByRole('button',{name:'Mark complete'}).click(); await p.waitForTimeout(1000);
ok('detail "Mark complete": row stays, darkened', await dueToday.locator('.cf-strike',{hasText:T}).count()===1 && (await dueToday.locator('li',{hasText:T}).evaluate(e=>getComputedStyle(e).backgroundColor))!=='rgba(0, 0, 0, 0)');
await p.keyboard.press('Escape');
// tasks page
await p.getByRole('link',{name:/^Tasks/}).first().click(); await p.waitForTimeout(400);
const todayGrp=p.locator('section',{has:p.getByRole('heading',{name:/^Next 7 days/})});
const sum0=await p.getByRole('status').filter({hasText:/tasks?$/}).first().textContent();
await todayGrp.getByRole('checkbox',{name:/as done/}).first().click(); await p.waitForTimeout(200);
const sum1=await p.getByRole('status').filter({hasText:/tasks?$/}).first().textContent();
ok('Tasks page: completed row stays in its group', await todayGrp.getByRole('checkbox',{name:/as not done/}).count()>=1);
ok('Tasks page: result count drops', sum0!==sum1, `${sum0} → ${sum1}`);
// reduced motion
const rm=await b.newContext({viewport:{width:1280,height:900},reducedMotion:'reduce'}); const q=await rm.newPage(); await q.goto(U+'/',{waitUntil:'networkidle'});
const c2=await q.locator('section',{has:q.getByRole('heading',{name:/^Due today/})}).getByRole('checkbox').first().elementHandle(); await c2.click();
const d=await c2.evaluate(e=>getComputedStyle(e).animationDuration); const t=await q.locator('.cf-strike').first().evaluate(e=>getComputedStyle(e).transitionDuration);
ok('reduced motion: animation effectively instant', parseFloat(d)<0.01, `animation ${d}, strike ${t}`);
ok('no console errors', errs.length===0, errs.slice(0,2).join(' | '));
console.log(R.join('\n')); await b.close();})();
