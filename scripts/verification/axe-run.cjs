const { chromium } = require('playwright'); const fs=require('fs');
const AXE=fs.readFileSync(process.env.AXE_PATH || require.resolve('axe-core/axe.min.js'),'utf8');
const U=process.env.BASE_URL || 'http://localhost:3000';
(async()=>{const b=await chromium.launch(); const out=[]; let serious=0;
async function scan(p,label){ await p.addScriptTag({content:AXE}); const r=await p.evaluate(async()=>await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}));
  for(const v of r.violations){ if(['serious','critical'].includes(v.impact)) serious++; out.push(`${label} | ${v.impact} | ${v.id} | ${v.nodes.length} | ${v.nodes.slice(0,2).map(n=>n.target.join(' ')).join(' ; ')} | ${v.help}`);} 
  if(r.violations.length===0) out.push(`${label} | — | none | 0 |`); }
for (const [vp,w,h] of [['desktop',1440,900],['mobile',375,812]]) for (const scheme of ['light','dark']){
  const ctx=await b.newContext({viewport:{width:w,height:h},colorScheme:scheme}); const p=await ctx.newPage();
  for (const r of ['/','/tasks','/schedule','/courses','/settings']){ await p.goto(U+r,{waitUntil:'networkidle'}); await p.waitForTimeout(300); await scan(p,`${vp}-${scheme} ${r}`); }
  await p.goto(U+'/',{waitUntil:'networkidle'}); await p.locator('main li button').filter({hasText:'Lab report'}).first().click(); await p.waitForTimeout(500); await scan(p,`${vp}-${scheme} / +detail`);
  await p.keyboard.press('Escape'); await p.waitForTimeout(300);
  await p.getByRole('button',{name:'Add task'}).first().click(); await p.waitForTimeout(400); await scan(p,`${vp}-${scheme} / +form`);
  await ctx.close(); }
console.log(out.join('\n')); console.log('SERIOUS+CRITICAL:',serious); await b.close();})();
