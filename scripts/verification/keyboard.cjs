const { chromium } = require('playwright');
const U=process.env.BASE_URL || 'http://localhost:3000'; const res=[]; const ok=(n,c,x='')=>res.push(`${c?'PASS':'FAIL'}  ${n}${x?'  ('+x+')':''}`);
(async()=>{const b=await chromium.launch();
// desktop keyboard
let ctx=await b.newContext({viewport:{width:1280,height:900},reducedMotion:'reduce'}); let p=await ctx.newPage();
await p.goto(U+'/',{waitUntil:'networkidle'});
await p.keyboard.press('Tab');
ok('first Tab = skip link (visible)', await p.evaluate(()=>document.activeElement.textContent)==='Skip to main content' && await p.getByText('Skip to main content').isVisible());
await p.keyboard.press('Enter'); ok('skip link moves focus to main', await p.evaluate(()=>document.activeElement.id)==='main');
// focus ring visible on a nav link
await p.getByRole('link',{name:/^Tasks/}).focus(); await p.keyboard.press('Shift+Tab'); await p.keyboard.press('Tab');
const outline=await p.evaluate(()=>getComputedStyle(document.activeElement).outlineStyle+' '+getComputedStyle(document.activeElement).outlineWidth);
ok('visible focus outline on keyboard focus', outline.startsWith('solid'), outline);
// open detail by keyboard
const row=p.locator('main li button').filter({hasText:'Lab report'}).first(); await row.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(200);
ok('Enter opens detail; focus moves to its heading', await p.evaluate(()=>document.activeElement.tagName)==='H2');
await p.keyboard.press('Escape'); await p.waitForTimeout(200);
ok('Escape closes; focus returns to the row', await p.evaluate(()=>document.activeElement.textContent.includes('Lab report')));
// row overflow menu by keyboard
await p.getByRole('button',{name:/More actions for “Lab report/}).focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
const menuOpen=await p.locator('[popover]:popover-open').count(); ok('overflow menu opens with Enter', menuOpen===1);
await p.keyboard.press('Escape'); ok('Escape closes overflow menu', await p.locator('[popover]:popover-open').count()===0);
// Activity: open menu then navigate away and back
await p.getByRole('button',{name:/More actions for “Lab report/}).click();
await p.goto(U+'/tasks'); await p.getByRole('link',{name:/^Today/}).click(); await p.waitForTimeout(400);
ok('menu closed after navigating away and back', await p.locator('[popover]:popover-open').count()===0);
// detail closes on route change
await p.locator('main li button').filter({hasText:'Lab report'}).first().click(); await p.waitForTimeout(200);
await p.getByRole('link',{name:/^Schedule/}).click(); await p.waitForTimeout(400);
ok('detail panel not carried to another route', await p.locator('aside[aria-labelledby]').count()===0);
await p.getByRole('link',{name:/^Today/}).click(); await p.waitForTimeout(400);
ok('detail not reopened when returning', await p.locator('aside[aria-labelledby]').count()===0);
// sidebar collapse
await p.getByRole('button',{name:'Collapse sidebar'}).click(); await p.waitForTimeout(200);
const w=await p.locator('nav[aria-label="Main"]').first().evaluate(e=>e.getBoundingClientRect().width);
ok('sidebar collapses to rail', Math.round(w)===64, `${w}px`);
for(let i=0;i<12;i++){ await p.keyboard.press('Tab'); if(await p.evaluate(()=>document.activeElement.getAttribute('href')==='/courses')) break; }
await p.waitForTimeout(300); ok('rail tooltip visible on keyboard focus', await p.evaluate(()=>{const t=[...document.activeElement.querySelectorAll('span[aria-hidden]')].pop(); return getComputedStyle(t).opacity==='1';}));
ok('rail link keeps accessible name', (await p.getByRole('link',{name:'Courses'}).count())>0);
await p.getByRole('button',{name:'Expand sidebar'}).click();
// reduced motion respected
const dur=await p.evaluate(()=>getComputedStyle(document.querySelector('nav a')).transitionDuration);
ok('reduced motion shortens transitions', parseFloat(dur)<0.01, dur);
await ctx.close();
// mobile sheet focus containment
ctx=await b.newContext({viewport:{width:375,height:812}}); p=await ctx.newPage();
await p.goto(U+'/',{waitUntil:'networkidle'});
await p.locator('main li button').filter({hasText:'Lab report'}).first().click(); await p.waitForTimeout(400);
ok('mobile: detail opens as modal dialog', await p.getByRole('dialog').isVisible());
let inside=true; for(let i=0;i<25;i++){ await p.keyboard.press('Tab'); inside=inside&&await p.evaluate(()=>!!document.activeElement.closest('dialog')||document.activeElement===document.body); }
ok('mobile: Tab stays inside the sheet (25 presses)', inside);
await p.keyboard.press('Escape'); await p.waitForTimeout(300);
ok('mobile: Escape closes sheet', await p.getByRole('dialog').count()===0 || !(await p.getByRole('dialog').isVisible()));
const tt=await p.evaluate(()=>[...document.querySelectorAll('nav[aria-label="Main"] a, button')].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();return Math.min(r.width,r.height)}).filter(x=>x<44).length);
ok('mobile: visible buttons/nav links ≥ 44 px (count below)', tt===0, `${tt} below 44px`);
await ctx.close();
console.log(res.join('\n')); await b.close();})();
