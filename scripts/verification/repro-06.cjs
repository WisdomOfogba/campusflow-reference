// Reproduction for the Prompt 06 defect. Exit code 1 = defect present.
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch(); const p=await (await b.newContext()).newPage();
await p.goto((process.env.BASE_URL || 'http://localhost:3000')+'/tasks',{waitUntil:'networkidle'});
// 1. complete a known open task from its row checkbox
await p.getByRole('checkbox',{name:/Mark “Read chapter 4: Gauss's law” as done/}).click(); await p.waitForTimeout(200);
// evidence A: is it persisted?
const stored=await p.evaluate(()=>JSON.parse(localStorage.getItem('campusflow:v1')).tasks.find(t=>t.title.startsWith('Read chapter 4')).completedAt);
console.log('A. stored completedAt:', stored);
await p.reload({waitUntil:'networkidle'});
// 2. ask for completed tasks
await p.getByLabel('Status').selectOption('done'); await p.waitForTimeout(200);
const toggle=p.getByRole('button',{name:/^Completed/});
console.log('B. Completed group aria-expanded:', await toggle.getAttribute('aria-expanded'));
const visible=await p.getByText("Read chapter 4: Gauss's law").count();
console.log('C. completed task visible after choosing Status = Completed:', visible>0);
// control: fresh page that *starts* with status=done? not possible (no URL state) → compare: does expanding show it?
await toggle.click(); await p.waitForTimeout(150);
console.log('D. visible after manual expand:', await p.getByText("Read chapter 4: Gauss's law").count()>0);
await b.close(); process.exit(visible>0?0:1);})();
