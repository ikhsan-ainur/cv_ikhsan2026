// Active-section/state tests; DOM boundaries are simulated, not viewport screenshots.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync('assets/js/main.js','utf8');
const start=source.indexOf('const jumpLinks ='),end=source.indexOf("window.addEventListener('scroll'",start);
let headerHeight=72; const savedStyles={};
function classes(initial=[]) { const set=new Set(initial);return {contains:x=>set.has(x),add:x=>set.add(x),toggle(x,state){if(state)set.add(x);else set.delete(x);},has:x=>set.has(x)}; }
const paths=['#profil','#pengalaman','#proyek-pilihan','#kompetisi','#kontak'];
const sections=[0,800,1400,2000,2400];
const links=paths.map(hash=>({hash,classList:classes(),attrs:{},setAttribute(k,v){this.attrs[k]=v},removeAttribute(k){delete this.attrs[k]}}));
const top={classList:classes(),addEventListener(){}};
const win={innerHeight:800,scrollY:0};
const doc={body:{classList:classes(['home-v2'])},activeElement:null,documentElement:{scrollHeight:3000,style:{setProperty:(k,v)=>savedStyles[k]=v}},querySelectorAll(){return links;},querySelector(selector){if(selector==='.back-to-profile')return top;const index=paths.indexOf(selector);return index<0?null:{getBoundingClientRect:()=>({top:sections[index]-win.scrollY})}}};
const context={Array,Math,document:doc,window:win,progress:{style:{}},header:{classList:classes(),getBoundingClientRect:()=>({height:headerHeight})},requestAnimationFrame:fn=>fn()};
vm.createContext(context);vm.runInContext(source.slice(start,end),context);
const update=()=>vm.runInContext('updateReadingProgress()',context);
update();assert.equal(links[0].attrs['aria-current'],'location');assert.equal(savedStyles['scroll-padding-top'],'88px');console.log('PASS profile active at top and offset follows actual header');
win.scrollY=800;update();assert.equal(links[1].attrs['aria-current'],'location');assert.equal(links[0].attrs['aria-current'],undefined);console.log('PASS one active section while scrolling');
win.scrollY=2200;update();assert.equal(links[4].attrs['aria-current'],'location');console.log('PASS contact active at document bottom');
headerHeight=100;update();assert.equal(savedStyles['scroll-padding-top'],'116px');console.log('PASS anchor offset recalculates after header resize');
win.scrollY=0;doc.activeElement=top;update();assert(top.classList.has('is-visible'));doc.activeElement=null;update();assert(!top.classList.has('is-visible'));console.log('PASS top control remains visible while focused');
const html=fs.readFileSync('index.html','utf8');assert(!html.includes('class="container home-jump-nav"'));for(const hash of paths)assert(html.includes('href="'+hash+'"'));assert.equal((html.match(/class="hero-social"/g)||[]).length,1);console.log('PASS one section navigation and real social links');
