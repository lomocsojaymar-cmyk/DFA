import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

// Test user preference behavior independently, including denied browser storage.
function createSettings(saved = null, denyStorage = false) {
  let storageValue = saved;
  let focused = '';
  const elements = new Map();
  const get = selector => {
    if (!elements.has(selector)) elements.set(selector,{listeners:{},checked:false,value:'',dataset:{},textContent:'',addEventListener(name,fn){this.listeners[name]=fn;},focus(){focused=selector;},showModal(){this.open=true;},close(){this.open=false;this.listeners.close?.();}});
    return elements.get(selector);
  };
  const radios = ['standard','large','largest'].map(value=>Object.assign(get('radio-'+value),{value}));
  const themes = ['republic','islands','sunrise','night'].map(value=>Object.assign(get('theme-'+value),{value}));
  const closes=[get('close'),get('done')];
  const root={dataset:{}};
  const document={documentElement:root,body:{style:{}},querySelector:get,querySelectorAll(selector){return selector.includes('text-size')?radios:selector.includes('color-theme')?themes:closes;}};
  const localStorage={getItem(){if(denyStorage)throw Error('Denied');return storageValue;},setItem(key,value){if(denyStorage)throw Error('Denied');storageValue=value;}};
  vm.runInNewContext(readFileSync('dist/display-options.js','utf8'),{document,localStorage});
  return {get,root,radios,themes,closes,document,getStored:()=>storageValue,getFocused:()=>focused};
}
const settings=createSettings();
assert.equal(settings.root.dataset.textSize,'standard');
assert.equal(settings.root.dataset.theme,'republic');
settings.get('#display-trigger').listeners.click();
assert.equal(settings.getFocused(),'#display-title');assert.equal(settings.get('#display-dialog').open,true);
settings.radios[2].checked=true;settings.radios[2].listeners.change();
assert.equal(settings.root.dataset.textSize,'largest');
settings.get('#high-contrast').checked=true;settings.get('#high-contrast').listeners.change();
assert.equal(settings.root.dataset.contrast,'high');assert.match(settings.get('#display-status').textContent,/enabled/);
settings.themes[2].checked=true;settings.themes[2].listeners.change();
assert.equal(settings.root.dataset.theme,'sunrise');assert.match(settings.get('#display-status').textContent,/Sunrise theme selected/);
settings.themes[1].checked=true;settings.themes[1].listeners.change();assert.equal(settings.root.dataset.theme,'islands');
settings.themes[3].checked=true;settings.themes[3].listeners.change();assert.equal(settings.root.dataset.theme,'night');
settings.themes[2].checked=true;settings.themes[2].listeners.change();
const restored=createSettings(settings.getStored());assert.equal(restored.root.dataset.textSize,'largest');assert.equal(restored.root.dataset.contrast,'high');
assert.equal(restored.root.dataset.theme,'sunrise');
settings.closes[1].listeners.click();assert.equal(settings.getFocused(),'#display-trigger');assert.equal(settings.document.body.style.overflow,'');
settings.get('#reset-display').listeners.click();assert.equal(settings.root.dataset.textSize,'standard');assert.equal(settings.root.dataset.contrast,undefined);
assert.equal(settings.root.dataset.theme,'republic');
const denied=createSettings(null,true);denied.radios[1].checked=true;denied.radios[1].listeners.change();assert.equal(denied.root.dataset.textSize,'large');assert.match(denied.get('#display-status').textContent,/storage is unavailable/);
assert.equal(createSettings('{bad json').root.dataset.textSize,'standard');
assert.equal(createSettings('{"size":"bad","contrast":"bad"}').root.dataset.textSize,'standard');
assert.equal(createSettings('{"size":"large","contrast":false,"theme":"invalid"}').root.dataset.theme,'republic');
const themesCss=readFileSync('dist/themes.css','utf8');
for (const theme of ['islands','sunrise','night']) assert.match(themesCss,new RegExp(`html\\[data-theme="${theme}"\\]`));

// Numeric checks for the authored palette; not a computed-style or WCAG audit.
const css=readFileSync('dist/accessibility.css','utf8');
const rootRule=css.match(/:root\{([^}]+)\}/)[1];
const color=name=>rootRule.match(new RegExp(`${name}:#([a-f0-9]{6})`))[1];
const luminance=hex=>hex.match(/../g).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0);
const ratio=(a,b)=>{const [light,dark]=[luminance(a),luminance(b)].sort((x,y)=>y-x);return(light+.05)/(dark+.05);};
assert.ok(ratio('ffffff','064c58')>=4.5,'Islands primary card contrast');
assert.ok(ratio('ffffff','713029')>=4.5,'Sunrise primary card contrast');
assert.ok(ratio('ffffff','274c7c')>=4.5,'Night primary card contrast');
const cases=[['Primary button',color('--blue'),'ffffff',4.5],['Link',color('--blue-dark'),'ffffff',4.5],['Secondary text',color('--muted'),'ffffff',4.5],['Form borders',color('--control-border'),'ffffff',3],['Focus outline','142b49','ffffff',3],['High-contrast button','073f83','ffffff',4.5],['High-contrast text','111111','ffffff',7]];
const modernCss=readFileSync('dist/modern.css','utf8');
const cardBlue=modernCss.match(/--card-blue:#([a-f0-9]{6})/)[1];
cases.push(['Modern primary card','ffffff',cardBlue,4.5],['Modern primary card description','e0ecff',cardBlue,4.5],['Masthead description','e0ecff','1b57a1',4.5],['White navigation','344b65','ffffff',4.5]);
for(const [name,fg,bg,minimum] of cases)assert.ok(ratio(fg,bg)>=minimum,`${name}: ${ratio(fg,bg).toFixed(2)}`);
const html=readFileSync('dist/index.html','utf8');
assert.match(html,/<dialog id="display-dialog" aria-labelledby="display-title" aria-describedby="display-description">/);
assert.match(html,/<fieldset><legend>Text size<\/legend>/);
assert.match(html,/<fieldset><legend>Color theme<\/legend>/);
assert.match(html,/themes.css/);
assert.match(themesCss,/philippine-flag-watermark\.svg/);
assert.match(html,/id="new-tab-description"/);
assert.match(css,/@media\(forced-colors:active\)/);
assert.match(css,/@media\(prefers-reduced-motion:reduce\)/);
assert.match(css,/min-height:44px/);
console.log(`PASS: display controls, preference persistence/reset/storage fallback, focus restoration, and ${cases.length} palette contrast checks. Primary button: ${ratio(color('--blue'),'ffffff').toFixed(2)}:1.`);
