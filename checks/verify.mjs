import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import vm from 'node:vm';

// Dependency-free rendering and interaction checks. These do not replace browser QA.
const elements = new Map();
let focusedElement = '';
function element(selector) {
  if (!elements.has(selector)) elements.set(selector, { innerHTML:'', value:'', textContent:'', disabled:false, listeners:{}, dataset:{}, style:{}, classList:{ add(){}, remove(){}, contains(){return false;}, toggle(){return true;} }, addEventListener(name, fn){this.listeners[name]=fn;}, setAttribute(){}, removeAttribute(){}, focus(){focusedElement=selector;}, click(){}, showModal(){}, close(){} });
  return elements.get(selector);
}
let downloadBlob;
const document = { querySelector:element, querySelectorAll(){return [];}, addEventListener(){}, createElement(){return element('download');}, body:{style:{}}, title:'' };
const context = vm.createContext({ document, location:{hash:''}, window:{addEventListener(){},scrollTo(){},print(){}}, URL:{createObjectURL(blob){downloadBlob=blob;return 'blob:test';},revokeObjectURL(){}}, Blob, setTimeout(fn){fn();}, console });
vm.runInContext(readFileSync('dist/app.js','utf8'),context);
const run = code => vm.runInContext(code,context);
const main = element('#main-content');
assert.match(main.innerHTML,/Passport Appointment System/);
const outputs=[];
for (const route of ['home','requirements','appointment','manage','locations','faq','payments','advisories']) {
  context.location.hash='#'+route; run('renderRoute(false)');
  assert.equal((main.innerHTML.match(/<h1[ >]/g)||[]).length,1,`${route}: single main heading`);
  assert.ok(!/undefined|NaN/.test(main.innerHTML),`${route}: no missing data`);
  outputs.push(main.innerHTML);
}
run("state.officeQuery='cebu';state.officeRegion='all'"); assert.equal(run('filteredOffices().length'),1); assert.equal(run('filteredOffices()[0].id'),'cebu');
run("state.officeQuery='';state.officeRegion='metro'"); assert.equal(run('filteredOffices().length'),3);
run("state.officeQuery='unmatched location'"); assert.equal(run('filteredOffices().length'),0); assert.match(run('officeResults()'),/Clear filters/);
run("state.faqQuery='reschedule'"); assert.ok(run('filteredQuestions().length')>0);
run("state.faqQuery='no such question xyz'"); assert.equal(run('filteredQuestions().length'),0);
assert.equal(run(`escapeText('<img src=x onerror="bad()">')`),'&lt;img src=x onerror=&quot;bad()&quot;&gt;');

// Exercise the acknowledgment, applicant choice, office selection, and review path.
context.location.hash='#appointment'; run('state.step=1;renderRoute(false)');
assert.match(main.innerHTML,/data-booking-type="Individual" disabled/);
main.listeners.change({target:{id:'preparation-agreement',checked:true,matches(){return false;}}});
assert.equal(run('state.accepted'),true);
main.listeners.click({target:{closest(selector){return selector==='[data-booking-type]' ? {dataset:{bookingType:'Group'}} : null;}}});
assert.equal(run('state.step'),2); assert.match(main.innerHTML,/Group appointment/);
main.listeners.submit({target:{id:'office-form',reportValidity(){return true;}},preventDefault(){}});
assert.equal(run('state.step'),2,'No office means no progression');
assert.match(main.innerHTML,/There is a problem/);
assert.match(main.innerHTML,/id="booking-region" required aria-invalid="true"/);
assert.match(main.innerHTML,/aria-describedby="region-help region-error"/);
assert.equal(focusedElement,'#booking-errors','Validation focuses the error summary');
main.listeners.change({target:{id:'booking-region',value:'visayas',matches(){return false;}}});
assert.match(main.innerHTML,/<option value="cebu"/); assert.doesNotMatch(main.innerHTML,/<option value="davao"/);
main.listeners.submit({target:{id:'office-form'},preventDefault(){}});
assert.match(main.innerHTML,/id="booking-office" required aria-invalid="true"/);
assert.match(main.innerHTML,/aria-describedby="office-help office-error"/);
main.listeners.change({target:{id:'booking-office',value:'cebu',matches(){return false;}}});
main.listeners.submit({target:{id:'office-form',reportValidity(){return true;}},preventDefault(){}});
assert.equal(run('state.step'),3); assert.match(main.innerHTML,/No appointment has been reserved/); assert.match(main.innerHTML,/DFA Cebu/);
outputs.push(main.innerHTML);
run("state.step=2;state.country='overseas';state.office='';renderRoute(false)");
main.listeners.submit({target:{id:'office-form',reportValidity(){return true;}},preventDefault(){}});
assert.match(main.innerHTML,/Find your embassy or consulate/);

for (const kind of ['new','renewal','minor']) {
  context.location.hash='#requirements';run(`state.application='${kind}';renderRoute(false)`);
  main.listeners.change({target:{dataset:{check:'0'},checked:true,matches(){return true;}}});
  assert.match(element('#check-count').textContent,/1 of 5/);
  run('downloadChecklist()'); const downloaded=await downloadBlob.text();
  assert.match(downloaded,/\[x\]/); assert.match(downloaded,/Current requirements: https:/);
  assert.equal(element('#action-status').textContent,'Checklist download started.');
  outputs.push(main.innerHTML);
}
context.location.hash='#does-not-exist';run('renderRoute(false)');assert.match(main.innerHTML,/Page not found/);
context.location.hash='#requirements';run('renderRoute()');assert.equal(focusedElement,'#page-title');
let skipPrevented=false;element('.skip-link').listeners.click({preventDefault(){skipPrevented=true;}});
assert.ok(skipPrevented);assert.equal(context.location.hash,'#requirements');assert.equal(focusedElement,'#page-title');
run('renderRoute(false)');assert.match(main.innerHTML,/Passport application preparation/);

const shell = readFileSync('dist/index.html','utf8');
for (const [,asset] of shell.matchAll(/(?:src|href)="([^"#]+\.(?:png|svg|css|js))"/g)) assert.ok(existsSync(resolve('dist',asset)),asset);
const iconIds = new Set([...shell.matchAll(/<symbol id="([^"]+)"/g)].map(m=>m[1]));
for (const output of [shell,...outputs]) for (const [,ref] of output.matchAll(/<use href="#([^"]+)"/g)) assert.ok(iconIds.has(ref),`Missing icon ${ref}`);
for (const output of outputs) for (const [,route] of output.matchAll(/<a[^>]*href="#([^"]+)"/g)) assert.ok(['home','requirements','appointment','manage','locations','faq','payments','advisories'].includes(route),`Unknown route ${route}`);
assert.ok(!readFileSync('dist/app.js','utf8').includes('fetch('),'Prototype must not submit application data');
console.log('PASS: 8 routes, internal links/assets, office and FAQ filters, safe text rendering, appointment preparation paths, and 3 downloadable checklists.');
