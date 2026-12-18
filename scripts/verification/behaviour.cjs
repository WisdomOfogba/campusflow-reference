const { chromium } = require('playwright');
const U=process.env.BASE_URL || 'http://localhost:3000';
const results=[]; const ok=(name,cond,extra='')=>results.push(`${cond?'PASS':'FAIL'}  ${name}${extra?'  ('+extra+')':''}`);
(async()=>{const b=await chromium.launch(); const ctx=await b.newContext({viewport:{width:1280,height:900}}); const p=await ctx.newPage();
const errs=[]; p.on('console',m=>{if(m.type()==='error')errs.push(m.text())}); p.on('pageerror',e=>errs.push(String(e)));
await p.goto(U+'/tasks',{waitUntil:'networkidle'});
// first-time user sees sample tasks + note
ok('first visit seeds sample tasks', await p.getByText('Lab report draft').count()>0);
ok('sample-data notice shown', await p.getByText("You’re looking at sample tasks").isVisible());
// create: invalid then valid
await p.getByRole('button',{name:'Add task'}).first().click();
const dlg=p.getByRole('dialog',{name:'Add task'});
await dlg.getByRole('button',{name:'Add task'}).click();
ok('empty title blocked with error', await dlg.getByText('Enter a task title.').isVisible());
ok('focus moved to invalid field', await p.evaluate(()=>document.activeElement?.getAttribute('name'))==='title');
ok('aria-invalid set', await dlg.getByLabel('Title').getAttribute('aria-invalid')==='true');
await dlg.getByLabel('Title').fill('x'.repeat(130));
ok('over-long title error', await dlg.getByText(/Keep the title under 120/).isVisible());
await dlg.getByLabel('Title').fill('Workshop test task: write unit tests for BST');
await dlg.getByLabel(/Course/).selectOption({label:'CSC 205 · Data Structures'});
await dlg.getByLabel('Priority').selectOption('high');
await dlg.getByRole('button',{name:'Add task'}).click(); await p.waitForTimeout(400);
ok('task created and detail opened', await p.getByRole('heading',{name:'Workshop test task: write unit tests for BST'}).isVisible());
ok('announcement "Task added"', (await p.getByRole('status').allTextContents()).join(' ').includes('Task added'));
// subtask
await p.getByLabel('New subtask').fill('Write insert tests'); await p.getByLabel('New subtask').press('Enter'); await p.waitForTimeout(200);
ok('subtask added, progress 0 of 1', await p.locator('aside').getByText('0 of 1').isVisible());
await p.locator('aside').getByRole('checkbox',{name:'Write insert tests'}).check(); await p.waitForTimeout(200);
ok('subtask toggled, progress 1 of 1', await p.locator('aside').getByText('1 of 1').isVisible());
// edit
await p.locator('aside').getByRole('button',{name:'Edit'}).click();
const ed=p.getByRole('dialog',{name:'Edit task'});
await ed.getByLabel('Title').fill('Workshop test task (edited)'); await ed.getByRole('button',{name:'Save changes'}).click(); await p.waitForTimeout(300);
ok('edit saved', await p.getByRole('heading',{name:'Workshop test task (edited)'}).isVisible());
// complete from panel
await p.locator('aside').getByRole('button',{name:'Mark complete'}).click(); await p.waitForTimeout(300);
ok('completed status shown', await p.locator('aside').getByText('Completed').isVisible());
await p.keyboard.press('Escape'); await p.waitForTimeout(200);
ok('Escape closes panel', await p.locator('aside[aria-labelledby]').count()===0);
// reload persistence
await p.reload({waitUntil:'networkidle'});
await p.getByLabel('Status').selectOption('done'); await p.waitForTimeout(200);
ok('completed task persisted after reload', await p.getByText('Workshop test task (edited)').count()>0);
await p.getByLabel('Status').selectOption('open');
// filters
await p.getByLabel('Course').selectOption({label:'MTH 202'}); await p.getByLabel('Priority').selectOption('medium'); await p.waitForTimeout(200);
const titles=await p.locator('main ul > li').allTextContents();
ok('course+priority filter', titles.length===2 && titles.every(t=>/Problem set/.test(t)), `${titles.length} rows`);
await p.getByLabel('Priority').selectOption('low'); await p.waitForTimeout(200);
ok('no-matches state', await p.getByText('No tasks match these filters').isVisible());
await p.getByRole('button',{name:'Clear filters'}).first().click(); await p.waitForTimeout(200);
ok('clear filters resets', await p.getByLabel('Course').inputValue()==='all');
await p.getByLabel('Sort').selectOption('priority'); await p.waitForTimeout(200);
const first=await p.locator('main ul li').first().textContent();
ok('sort by priority puts high first', /High priority/.test(first||''));
await p.getByLabel('Sort').selectOption('due-asc');
// delete via row menu
await p.getByRole('button',{name:/More actions for “Book a study room/}).click();
await p.getByRole('button',{name:'Delete',exact:true}).click();
const conf=p.getByRole('dialog',{name:'Delete this task?'});
ok('delete asks for confirmation', await conf.isVisible());
ok('cancel focused by default', await p.evaluate(()=>document.activeElement?.textContent)==='Cancel');
await conf.getByRole('button',{name:'Delete task'}).click(); await p.waitForTimeout(300);
ok('task deleted', await p.getByText('Book a study room').count()===0);
// uncomplete via checkbox in completed group
// corrupt storage
await p.evaluate(()=>localStorage.setItem('campusflow:v1','{bad')); await p.reload({waitUntil:'networkidle'});
ok('corrupt storage: no crash, notice shown', await p.getByRole('alert').filter({hasText:'couldn’t be read'}).isVisible());
// wrong-shape data
await p.evaluate(()=>localStorage.setItem('campusflow:v1',JSON.stringify({version:1,tasks:[{id:1}]}))); await p.reload({waitUntil:'networkidle'});
ok('invalid shape rejected', await p.getByRole('alert').filter({hasText:'couldn’t be read'}).isVisible());
// empty store
await p.goto(U+'/settings',{waitUntil:'networkidle'});
await p.getByRole('button',{name:'Delete all tasks'}).click(); await p.getByRole('button',{name:'Delete all',exact:true}).click(); await p.waitForTimeout(300);
await p.goto(U+'/',{waitUntil:'networkidle'});
ok('empty state on Today', await p.getByText('No tasks yet').isVisible());
await p.reload({waitUntil:'networkidle'});
ok('empty store persists', await p.getByText('No tasks yet').isVisible());
await p.goto(U+'/settings',{waitUntil:'networkidle'}); await p.getByRole('button',{name:'Reset to sample tasks'}).click(); await p.getByRole('button',{name:'Reset tasks'}).click();
await p.goto(U+'/',{waitUntil:'networkidle'});
ok('reset to sample works', await p.getByText('Lab report draft').count()>0);
// long title layout at 375
await p.setViewportSize({width:375,height:812});
const of=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth); ok('no horizontal overflow at 375', !of);
ok('no console errors', errs.length===0, errs.slice(0,3).join(' | '));
console.log(results.join('\n')); await b.close();})();
