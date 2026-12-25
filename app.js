/* ---------- categories ---------- */
const DEFAULT_CATS = [
 {id:'groceries',n:'Groceries',e:'🥐',c:'#e6c23a',t:'e'},
 {id:'restaurant',n:'Restaurant',e:'🍴',c:'#e69a2e',t:'e'},
 {id:'stuff',n:'Stuff',e:'📦',c:'#b8743a',t:'e'},
 {id:'cosmetics',n:'Health',e:'💇',c:'#b25ad6',t:'e'},
 {id:'clothes',n:'Clothes',e:'👕',c:'#e0589a',t:'e'},
 {id:'entertainment',n:'Entertainment',e:'🎬',c:'#e0554a',t:'e'},
 {id:'sport',n:'Sport',e:'🏋️',c:'#d9566a',t:'e'},
 {id:'presents',n:'Presents',e:'🎁',c:'#c8661f',t:'e'},
 {id:'flat',n:'Flat',e:'🏠',c:'#7b7f89',t:'e'},
 {id:'internet',n:'Internet',e:'⚡',c:'#6e6a9a',t:'e'},
 {id:'transport',n:'Transport',e:'🚆',c:'#4a74b8',t:'e'},
 {id:'phone',n:'Phone Bill',e:'📱',c:'#3f8fd0',t:'e'},
 {id:'subs',n:'Subscriptions',e:'🎵',c:'#5a82c0',t:'e'},
 {id:'documents',n:'Documents',e:'💳',c:'#4a9be0',t:'e'},
 {id:'traveling',n:'Traveling',e:'✈️',c:'#d9663a',t:'e'},
 {id:'storing',n:'Storing',e:'🛡️',c:'#4f9a3f',t:'e'},
 {id:'savings',n:'Savings',e:'👛',c:'#a8764a',t:'e'},
 {id:'work',n:'Work',e:'👔',c:'#3fae6e',t:'i'},
 {id:'extra',n:'Extra Income',e:'💰',c:'#c2cf3a',t:'i'},
 // old categories: kept for history, hidden from the add screen
 {id:'father',n:'Father',e:'👨',c:'#8a7fb8',t:'i',h:1},
 {id:'studentship',n:'Studentship',e:'🎓',c:'#5fa8a0',t:'i',h:1},
];
let CATS=DEFAULT_CATS.map(c=>({...c}));
let CAT=Object.fromEntries(CATS.map(c=>[c.id,c]));
function setCats(a){CATS=a;CAT=Object.fromEntries(CATS.map(c=>[c.id,c]))}

/* ---------- language: English / Russian (stored on this phone, applied before the first screen) ---------- */
let lang='en';try{lang=localStorage.getItem('spend.lang')==='ru'?'ru':'en'}catch(e){}
const RU={
 'Transactions':'Транзакции','Overview':'Обзор','Settings':'Настройки','Cancel':'Отмена','New':'Новая','Edit':'Изменить','Save':'Сохранить',
 'Expense':'Расход','Income':'Доход','Note':'Заметка','Delete transaction':'Удалить транзакцию','Category':'Категория','Emoji':'Эмодзи','Name':'Название',
 'Colour':'Цвет','Hide from the add screen (history stays)':'Скрыть на экране добавления (история сохранится)','Delete category':'Удалить категорию','Loading…':'Загрузка…',
 'Search':'Поиск','Month':'Месяц','Year':'Год','All':'Все','All time':'Всё время','All categories':'Все категории','Expenses + Income':'Расходы + Доходы',
 'Expenses':'Расходы','Pinned':'Закреплённые','Balance':'Баланс','Nothing found':'Ничего не найдено','Delete':'Удалить','Pin':'Закрепить','Unpin':'Открепить',
 'Spent':'Потрачено','Earned':'Получено','No expenses in this period':'Нет расходов за этот период','No income in this period':'Нет доходов за этот период',
 'Spending by category':'Расходы по категориям','Income by category':'Доходы по категориям','Savings':'Сбережения','Saved in total':'Накоплено всего',
 'Categories':'Категории','Add category':'Добавить категорию','Data':'Данные','Language':'Язык','Starting balance (CZK)':'Начальный баланс (CZK)',
 '⬇︎ Back up data (JSON)':'⬇︎ Резервная копия (JSON)','⬆︎ Restore from backup (JSON)':'⬆︎ Восстановить из копии (JSON)','hidden':'скрыта',
 '{0} stored on this phone. {1} Back up regularly; iOS can clear web app storage in rare cases.':'Хранится на этом телефоне: {0}. {1} Делайте резервные копии: в редких случаях iOS может очистить данные веб-приложения.',
 'Last backup: {0}.':'Последняя копия: {0}.','never':'никогда','today':'сегодня','yesterday':'вчера','{0} days ago':'{0} дн. назад',
 'Delete this transaction?':'Удалить эту транзакцию?','Enter an amount above 0':'Введите сумму больше 0','Choose a category':'Выберите категорию',
 'Could not save on this phone. Try again, and make a backup if it keeps happening.':'Не удалось сохранить на телефоне. Попробуйте ещё раз и сделайте резервную копию, если повторится.',
 'Could not save. Try again.':'Не удалось сохранить. Попробуйте ещё раз.','Could not delete. Try again.':'Не удалось удалить. Попробуйте ещё раз.',
 'Replace current data with {0}?':'Заменить текущие данные на {0}?','({0} invalid entries will be skipped.)':'(Некорректных записей будет пропущено: {0}.)',
 'Could not read that file.':'Не удалось прочитать файл.','Edit category':'Изменить категорию','New expense category':'Новая категория расходов','New income category':'Новая категория доходов',
 '{0} transactions use this category. What should happen to them?':'Транзакций в этой категории: {0}. Что с ними сделать?','No transactions use this category.':'В этой категории нет транзакций.',
 'Keep them in history (hide the category)':'Оставить в истории (скрыть категорию)','Move them to {0}':'Перенести в «{0}»','Enter a name':'Введите название',
 'A category with this name already exists':'Категория с таким названием уже есть','Keep at least one category of this kind.':'Должна остаться хотя бы одна категория этого типа.',
 'Hide "{0}"? Its {1} transactions stay in your history, but it disappears from the add screen.':'Скрыть «{0}»? Её транзакции ({1}) останутся в истории, но категория пропадёт с экрана добавления.',
 'Delete "{0}" and move {1} transactions to "{2}"? This can\'t be undone.':'Удалить «{0}» и перенести транзакции ({1}) в «{2}»? Это нельзя отменить.',
 'Delete "{0}"? This can\'t be undone.':'Удалить «{0}»? Это нельзя отменить.'
};
const RU_CATS={groceries:'Продукты',restaurant:'Рестораны',stuff:'Вещи',cosmetics:'Здоровье',clothes:'Одежда',entertainment:'Развлечения',sport:'Спорт',presents:'Подарки',flat:'Жильё',internet:'Интернет',transport:'Транспорт',phone:'Телефон',subs:'Подписки',documents:'Документы',traveling:'Путешествия',storing:'Хранение',savings:'Сбережения',work:'Работа',extra:'Доп. доход',father:'Отец',studentship:'Стипендия'};
const EN_NAMES=Object.fromEntries(DEFAULT_CATS.map(c=>[c.id,c.n]));
const tr=(k,...a)=>(lang==='ru'&&RU[k]||k).replace(/\{(\d)\}/g,(_,i)=>a[i]);
const cn=c=>lang==='ru'&&RU_CATS[c.id]&&c.n===EN_NAMES[c.id]?RU_CATS[c.id]:c.n; // default categories show in Russian until you rename them
const nTx=n=>lang!=='ru'?n+' transactions':n+' '+(n%10===1&&n%100!==11?'транзакция':n%10>=2&&n%10<=4&&(n%100<12||n%100>14)?'транзакции':'транзакций');
let loc,dayFmt,dayWd,monShort;
function initLocale(){
  loc=lang==='ru'?'ru-RU':'en-GB';document.documentElement.lang=lang;
  dayFmt=new Intl.DateTimeFormat(loc,{weekday:'short',day:'numeric',month:'short',year:'numeric'});
  dayWd=new Intl.DateTimeFormat(loc,{weekday:'short'});
  monShort=new Intl.DateTimeFormat(loc,{month:'short'});
}
function applyLang(){ // static texts in index.html carry data-i (text) or data-ip (placeholder)
  document.querySelectorAll('[data-i]').forEach(e=>e.textContent=tr(e.dataset.i));
  document.querySelectorAll('[data-ip]').forEach(e=>e.placeholder=tr(e.dataset.ip));
}
function setLang(l){
  lang=l==='ru'?'ru':'en';try{localStorage.setItem('spend.lang',lang)}catch(e){}
  initLocale();applyLang();render();
}
initLocale();

/* ---------- helpers ---------- */
const $=s=>document.querySelector(s);
const nf=new Intl.NumberFormat('cs-CZ',{style:'currency',currency:'CZK',minimumFractionDigits:0,maximumFractionDigits:2});
const fmt=n=>nf.format(n);
const pad=n=>String(n).padStart(2,'0');
const today=()=>{const d=new Date();return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const monthName=(y,m)=>new Date(y,m,1).toLocaleDateString(loc,{month:'long',year:'numeric'});
const icon=c=>`<div class="ic" style="background:${c.c}33">${c.e}</div>`;
// day header: "Sat, 5" in a month, "Sat, 5 Dec" in a year, the full date for all time
const dayLabel=d=>{const dt=new Date(d+'T00:00');return per==='all'?dayFmt.format(dt):dayWd.format(dt)+', '+dt.getDate()+(per==='y'?' '+monShort.format(dt):'')};
const cmp=(a,b)=>a.date<b.date?1:a.date>b.date?-1:((a.ts||'')<(b.ts||'')?1:(a.ts||'')>(b.ts||'')?-1:(a.id<b.id?1:-1));

/* ---------- data hygiene: nothing broken gets into (or out of) storage ---------- */
const r2=x=>Math.round(x*100)/100;          // money is kept to 2 decimals, so totals never drift
function cleanTxs(list){
  const seen=new Set(),out=[];let bad=0;
  for(const t of Array.isArray(list)?list:[]){
    const amount=t&&Number(t.amount);
    if(!t||!(amount>0)||!isFinite(amount)||!/^\d{4}-\d{2}-\d{2}$/.test(t.date)||(t.type!=='e'&&t.type!=='i')||typeof t.cat!=='string'){bad++;continue}
    let id=typeof t.id==='string'&&t.id?t.id:uid();while(seen.has(id))id=uid();seen.add(id);
    out.push({id,ts:typeof t.ts==='string'?t.ts:t.date+'T00:00:00Z',type:t.type,cat:t.cat,amount:r2(amount),date:t.date,note:typeof t.note==='string'?t.note:'',...(t.pin?{pin:1}:{})});
  }
  return {out,bad};
}
function cleanCats(list){
  if(!Array.isArray(list))return [];
  const seen=new Set(),out=[];
  for(const c of list){
    if(!c||typeof c.id!=='string'||!c.id||seen.has(c.id)||typeof c.n!=='string'||(c.t!=='e'&&c.t!=='i'))continue;
    seen.add(c.id);
    const o={id:c.id,n:c.n.slice(0,40),e:typeof c.e==='string'&&c.e?c.e:'🏷️',c:/^#[0-9a-f]{6}$/i.test(c.c)?c.c:'#6b7cff',t:c.t};
    if(c.h)o.h=1;out.push(o);
  }
  return out;
}
const lc=new Map();                          // id -> lower-case note, so search doesn't redo it for every key press
function noteLower(t){let v=lc.get(t.id);if(v===undefined){v=(t.note||'').toLowerCase();lc.set(t.id,v)}return v}
function markBackup(){try{localStorage.setItem('spend.lastBackup',String(Date.now()))}catch(e){}}
function lastBackupText(){
  let v=0;try{v=+localStorage.getItem('spend.lastBackup')}catch(e){}
  if(!v)return tr('Last backup: {0}.',tr('never'));
  const d=Math.floor((Date.now()-v)/864e5);
  return tr('Last backup: {0}.',d<1?tr('today'):d===1?tr('yesterday'):tr('{0} days ago',d));
}

/* ---------- storage: IndexedDB (falls back to localStorage) ---------- */
const LS_KEY='spend.v1';
const store=(()=>{
  let idb=null;
  const req=r=>new Promise((res,rej)=>{r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
  const done=tx=>new Promise((res,rej)=>{tx.oncomplete=res;tx.onerror=tx.onabort=()=>rej(tx.error)});
  const lsGet=()=>{try{return JSON.parse(localStorage.getItem(LS_KEY)||'null')}catch(e){return null}};
  const lsSet=d=>{try{localStorage.setItem(LS_KEY,JSON.stringify(d))}catch(e){}};
  let mirror=null; // used only by the localStorage fallback
  return {
    async load(){
      try{
        idb=await new Promise((res,rej)=>{const o=indexedDB.open('spend',1);
          o.onupgradeneeded=()=>{o.result.createObjectStore('txs',{keyPath:'id'});o.result.createObjectStore('meta')};
          o.onsuccess=()=>res(o.result);o.onerror=()=>rej(o.error)});
        const t=idb.transaction(['txs','meta']);
        const rt=t.objectStore('txs').getAll(),rs=t.objectStore('meta').get('startBalance'),rc=t.objectStore('meta').get('cats');
        const [txs,sb,cats]=await Promise.all([req(rt),req(rs),req(rc)]);
        if(!txs.length&&sb==null){ // migrate data saved by v1 (localStorage)
          const old=lsGet();
          if(old&&old.txs&&old.txs.length){await this.replaceAll(old.txs,old.startBalance||0);return {txs:old.txs,startBalance:old.startBalance||0}}
        }
        return {txs,startBalance:sb||0,cats};
      }catch(e){idb=null;const d=lsGet()||{txs:[],startBalance:0};mirror=d;return {txs:d.txs,startBalance:d.startBalance||0,cats:d.cats}}
    },
    async put(t){
      if(idb){const x=idb.transaction('txs','readwrite');x.objectStore('txs').put(t);return done(x)}
      if(mirror){const i=mirror.txs.findIndex(a=>a.id===t.id);if(i<0)mirror.txs.push(t);else mirror.txs[i]=t;lsSet(mirror)}
    },
    async del(id){
      if(idb){const x=idb.transaction('txs','readwrite');x.objectStore('txs').delete(id);return done(x)}
      if(mirror){mirror.txs=mirror.txs.filter(a=>a.id!==id);lsSet(mirror)}
    },
    async setStart(v){
      if(idb){const x=idb.transaction('meta','readwrite');x.objectStore('meta').put(v,'startBalance');return done(x)}
      if(mirror){mirror.startBalance=v;lsSet(mirror)}
    },
    async setCats(cats){
      if(idb){const x=idb.transaction('meta','readwrite');x.objectStore('meta').put(cats,'cats');return done(x)}
      if(mirror){mirror.cats=cats;lsSet(mirror)}
    },
    async putMany(arr){
      if(idb){const x=idb.transaction('txs','readwrite');const s=x.objectStore('txs');arr.forEach(t=>s.put(t));return done(x)}
      if(mirror)lsSet(mirror);
    },
    async replaceAll(txs,start,cats){
      if(idb){const x=idb.transaction(['txs','meta'],'readwrite');const s=x.objectStore('txs');s.clear();txs.forEach(t=>s.put(t));const ms=x.objectStore('meta');ms.put(start,'startBalance');if(cats)ms.put(cats,'cats');return done(x)}
      mirror={txs:txs.slice(),startBalance:start,cats};lsSet(mirror);
    }
  };
})();
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();

/* ---------- in-memory model with cached totals ---------- */
let txs=[],startBalance=0;
let byId=new Map();          // id -> tx
let months=new Map();        // 'YYYY-MM' -> {inc,exp,cat:{id:amount}}
let tot={inc:0,exp:0};       // all-time totals (for balance)
let sorted=[];               // all txs, newest first

function monthOf(k){let m=months.get(k);if(!m){m={inc:0,exp:0,cat:{}};months.set(k,m)}return m}
function applyTx(t,s){       // s = +1 add, -1 remove
  const m=monthOf(t.date.slice(0,7)),a=t.amount*s;
  if(t.type==='i'){m.inc=r2(m.inc+a);tot.inc=r2(tot.inc+a)}else{m.exp=r2(m.exp+a);tot.exp=r2(tot.exp+a)}
  m.cat[t.cat]=r2((m.cat[t.cat]||0)+a);
}
function rebuild(){
  byId=new Map();months=new Map();tot={inc:0,exp:0};lc.clear();
  for(const t of txs){byId.set(t.id,t);applyTx(t,1)}
  sorted=txs.slice().sort(cmp);
}
function insertSorted(t){let lo=0,hi=sorted.length;while(lo<hi){const mid=(lo+hi)>>1;if(cmp(sorted[mid],t)<0)lo=mid+1;else hi=mid}sorted.splice(lo,0,t)}
// disk first, memory second: if the write fails nothing changes on screen
async function addTx(t){await store.put(t);txs.push(t);byId.set(t.id,t);applyTx(t,1);insertSorted(t)}
async function editTx(t,rec){
  await store.put({...t,...rec});
  applyTx(t,-1);Object.assign(t,rec);applyTx(t,1);lc.delete(t.id);
  sorted.splice(sorted.indexOf(t),1);insertSorted(t);
}
async function removeTx(t){await store.del(t.id);applyTx(t,-1);txs.splice(txs.indexOf(t),1);byId.delete(t.id);lc.delete(t.id);sorted.splice(sorted.indexOf(t),1)}

/* ---------- state ---------- */
let tab='tx';
let ovType='e'; // overview chart: 'e' expenses, 'i' income
let per='m';          // date range: 'm' month, 'y' year, 'all'
let anchor=today();   // any day inside the selected range
let q={text:'',type:'all',cat:'all'};
let sp='main';        // settings page: 'main' | 'cats'
const hasStrip=()=>per!=='all'&&(tab==='overview'||tab==='tx');

/* ---------- date range + slider ---------- */
const periodKey=()=>per==='m'?anchor.slice(0,7):per==='y'?anchor.slice(0,4):'all';
function periodRange(){
  if(per==='all')return null;
  if(per==='m')return [anchor.slice(0,7)+'-01',anchor.slice(0,7)+'-31'];
  return [anchor.slice(0,4)+'-01-01',anchor.slice(0,4)+'-12-31'];
}
function periodList(){ // [{k,a,l}] oldest -> newest, from the first transaction to today
  const now=today(),old=sorted.length?sorted[sorted.length-1].date:now;
  const first=old<now?old:now,last=sorted.length&&sorted[0].date>now?sorted[0].date:now;
  const out=[];
  if(per==='y'){for(let y=+first.slice(0,4);y<=+last.slice(0,4);y++)out.push({k:''+y,a:y===+now.slice(0,4)?now:y+'-01-01',l:''+y})}
  else if(per==='m'){
    let y=+first.slice(0,4),m=+first.slice(5,7);const ly=+last.slice(0,4),lm=+last.slice(5,7);
    while(y<ly||(y===ly&&m<=lm)){const k=`${y}-${pad(m)}`;out.push({k,a:k===now.slice(0,7)?now:k+'-01',l:monShort.format(new Date(y,m-1,1))+' '+y});m++;if(m>12){m=1;y++}}
  }
  return out;
}
function stripHtml(){
  const k0=periodKey();
  return `<div id="mstrip">${periodList().map(p=>`<button class="pill${p.k===k0?' on':''}" data-k="${p.k}" data-a="${p.a}">${p.l}</button>`).join('')}</div>`;
}
const perSeg=()=>`<div class="seg sm" id="perSeg">${[['m','Month'],['y','Year'],['all','All']].map(([k,l])=>`<button data-per="${k}" class="${per===k?'on':''}">${tr(l)}</button>`).join('')}</div>`;
function centerStrip(smooth){
  const s=$('#mstrip');if(!s)return;const p=s.querySelector('.pill.on');if(!p)return;
  const left=p.offsetLeft-(s.clientWidth-p.offsetWidth)/2;
  if(smooth&&s.scrollTo)s.scrollTo({left,behavior:'smooth'});else s.scrollLeft=left;
}
function pickPeriod(p,tap){
  if(p.dataset.k===periodKey()){if(tap)centerStrip(true);return}
  anchor=p.dataset.a;
  document.querySelectorAll('#mstrip .pill').forEach(x=>x.classList.toggle('on',x===p));
  if(tap)centerStrip(true);
  renderBody();
}

const TABS=['tx','overview','more'];
function moveHi(){const n=$('nav');if(n&&!n.classList.contains('drag'))n.style.setProperty('--i',TABS.indexOf(tab))}

/* ---------- render ---------- */
const bodyHtml=()=>tab==='overview'?viewOverview():tab==='tx'?viewTxShell():viewMore();
function render(){
  document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.tab===tab));moveHi();
  $('#fab').style.display=tab==='more'?'none':'flex';
  const m=$('#main');m.onscroll=null;
  m.innerHTML=(tab==='overview'?perSeg():'')+(hasStrip()?stripHtml():'')+`<div id="mbody">${bodyHtml()}</div>`;
  centerStrip(false);bindBody();
  if(tab==='tx')refreshList(true);
}
function renderBody(){ // keeps the month slider in place
  const m=$('#main');m.onscroll=null;
  $('#mbody').innerHTML=bodyHtml();bindBody();
  if(tab==='tx')refreshList(true);
  m.scrollTop=0;
}

/* ---------- overview ---------- */
function periodAgg(){ // uses the cached monthly totals
  const out={inc:0,exp:0,cat:{}};
  if(per==='m')return months.get(anchor.slice(0,7))||out;
  const y=per==='y'?anchor.slice(0,4):null;
  for(const [k,m] of months){if(y&&!k.startsWith(y))continue;out.inc+=m.inc;out.exp+=m.exp;for(const c in m.cat)out.cat[c]=(out.cat[c]||0)+m.cat[c]}
  return out;
}

function viewOverview(){
  const mo=periodAgg();
  const total=ovType==='e'?mo.exp:mo.inc;
  const rows=Object.entries(mo.cat).filter(r=>r[1]>0&&CAT[r[0]]?.t===ovType).sort((a,b)=>b[1]-a[1]);
  let donut='',off=0;const R=70,C=2*Math.PI*R;
  rows.forEach(([id,v])=>{const f=v/total;donut+=`<circle r="${R}" cx="90" cy="90" fill="none" stroke="${CAT[id]?.c||'#888'}" stroke-width="26" stroke-dasharray="${f*C} ${C}" stroke-dashoffset="${-off*C}" transform="rotate(-90 90 90)"/>`;off+=f});
  const donutSvg=rows.length?`<svg viewBox="0 0 180 180" width="190" height="190" style="display:block;margin:0 auto">${donut}<text x="90" y="86" text-anchor="middle" fill="#8e93a0" font-size="11">${tr(ovType==='e'?'Spent':'Earned')}</text><text x="90" y="106" text-anchor="middle" fill="#fff" font-size="16" font-weight="600">${fmt(total)}</text></svg>`:`<div class="empty">${tr(ovType==='e'?'No expenses in this period':'No income in this period')}</div>`;
  const legend=rows.map(([id,v])=>{const c=CAT[id]||{n:id,e:'?',c:'#888'};return `<div class="item" data-cat="${id}">${icon(c)}<div class="t"><div>${esc(cn(c))}</div><div class="bar"><i style="width:${v/rows[0][1]*100}%;background:${c.c}"></i></div></div><div style="text-align:right"><div>${fmt(v)}</div><div class="mut small">${Math.round(v/total*100)}%</div></div></div>`}).join('');
  return `<div class="seg" id="ovSeg"><button data-ov="e" class="${ovType==='e'?'on':''}">${tr('Expenses')}</button><button data-ov="i" class="${ovType==='i'?'on':''}">${tr('Income')}</button></div>
  <div class="card"><b>${tr(ovType==='e'?'Spending by category':'Income by category')}</b><div style="margin:12px 0">${donutSvg}</div><div class="leg">${legend}</div></div>${savingsCard(mo)}`;
}

function savingsCard(mo){
  const c=CAT.savings;if(!c)return '';
  let all=0;for(const m of months.values())all+=m.cat.savings||0;
  const here=mo.cat.savings||0,lbl=per==='m'?monthName(+anchor.slice(0,4),+anchor.slice(5,7)-1):per==='y'?anchor.slice(0,4):tr('All time');
  return `<div class="piggy" data-sav="1"><div class="pig">🐷</div><div class="pt"><div class="mut small">${tr('Savings')}</div><div class="pv">${fmt(r2(all))}</div><div class="mut small">${per==='all'?tr('Saved in total'):esc(lbl)+': '+fmt(r2(here))}</div></div><span class="mut chev">›</span></div>`;
}

const PIN='<svg class="pin" viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path d="M14.5 3l6.5 6.5-2 1-2.2-.2-3.6 3.6.4 3.2-1.4 1.4-3.8-3.8L4 20.5 3.5 20l4.6-4.7-3.8-3.8 1.4-1.4 3.2.4 3.6-3.6-.2-2.2z" fill="#0a84ff"/></svg>';

/* ---------- transactions: static shell + virtualized list ---------- */
const H_DAY=40,H_ITEM=62,OVERSCAN=600; // px
let vrows=[],vtops=[],vtotal=0,vfrom=-1,vto=-1;

function viewTxShell(){
  if(q.cat!=='all'&&!CAT[q.cat])q.cat='all';
  const catOpts=`<option value="all">${tr('All categories')}</option>`+CATS.filter(c=>q.type==='all'||c.t===q.type).map(c=>`<option value="${c.id}" ${q.cat===c.id?'selected':''}>${esc(cn(c))}</option>`).join('');
  return `<div class="sbox"><svg class="mg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg><input id="qText" placeholder="${tr('Search')}" value="${esc(q.text)}" autocomplete="off" autocorrect="off" enterkeyhint="search"><button class="sx" id="qClear" aria-label="Clear search" style="display:${q.text?'block':'none'}"><svg viewBox="0 0 10 10" width="8" height="8"><path d="M1.5 1.5l7 7M8.5 1.5l-7 7" stroke="#000" stroke-width="1.8" stroke-linecap="round"/></svg></button></div>
  <div class="filters"><select id="qScope" style="flex:.7">${[['m','Month'],['y','Year'],['all','All time']].map(([k,l])=>`<option value="${k}" ${per===k?'selected':''}>${tr(l)}</option>`).join('')}</select>
  <select id="qCat" style="flex:1.25">${catOpts}</select>
  <select id="qType" style="flex:1.45"><option value="all">${tr('Expenses + Income')}</option><option value="e" ${q.type==='e'?'selected':''}>${tr('Expenses')}</option><option value="i" ${q.type==='i'?'selected':''}>${tr('Income')}</option></select></div>
  <div class="bal"><span class="mut">${tr('Balance')}</span><b id="qBal"></b></div>
  <div id="vspace"><div id="vwin"></div></div>`;
}

function filtered(){
  const rg=periodRange();
  const s=q.text.trim().toLowerCase();
  const cm=s?new Set(CATS.filter(c=>c.n.toLowerCase().includes(s)||cn(c).toLowerCase().includes(s)).map(c=>c.id)):null;
  const out=[];
  for(const t of sorted){
    if(rg){if(t.date>rg[1])continue;if(t.date<rg[0])break}
    if(q.type!=='all'&&t.type!==q.type)continue;
    if(q.cat!=='all'&&t.cat!==q.cat)continue;
    if(s&&!(noteLower(t).includes(s)||cm.has(t.cat)||String(t.amount).includes(s)))continue;
    out.push(t);
  }
  return out;
}

function refreshList(resetScroll){
  const a=filtered();
  vrows=[];vtops=[];let y=0,last='';
  const pins=a.filter(t=>t.pin);
  if(pins.length){vrows.push({d:'pin'});vtops.push(y);y+=H_DAY;for(const t of pins){vrows.push(t);vtops.push(y);y+=H_ITEM}}
  for(const t of a){if(t.pin)continue;
    if(t.date!==last){last=t.date;vrows.push({d:t.date});vtops.push(y);y+=H_DAY}
    vrows.push(t);vtops.push(y);y+=H_ITEM;
  }
  vtotal=y;vfrom=vto=-1;
  const bal=$('#qBal');if(bal)bal.textContent=fmt(startBalance+tot.inc-tot.exp);
  const sp=$('#vspace');
  sp.style.height=vtotal+'px';
  const m=$('#main');
  if(!a.length){sp.style.height='auto';$('#vwin').style.position='static';$('#vwin').style.transform='none';$('#vwin').innerHTML=`<div class="empty">${tr('Nothing found')}</div>`;m.onscroll=null;return}
  $('#vwin').style.position='absolute';
  if(resetScroll)m.scrollTop=0;
  m.onscroll=()=>{if(!ticking){ticking=true;requestAnimationFrame(()=>{ticking=false;paint()})}};
  paint();
}
let ticking=false;
function paint(){
  const m=$('#main'),sp=$('#vspace');if(!m||!sp||!vrows.length)return;
  const top=m.scrollTop-sp.offsetTop-OVERSCAN,bot=m.scrollTop+m.clientHeight-sp.offsetTop+OVERSCAN;
  let lo=0,hi=vrows.length-1;
  while(lo<hi){const mid=(lo+hi)>>1;if(vtops[mid]+(vrows[mid].d?H_DAY:H_ITEM)<top)lo=mid+1;else hi=mid}
  let from=lo,to=from;
  while(to<vrows.length&&vtops[to]<bot)to++;
  if(from===vfrom&&to===vto)return;
  vfrom=from;vto=to;
  let h='';
  for(let i=from;i<to;i++){
    const r=vrows[i];
    if(r.d){h+=`<div class="day"><span>${r.d==='pin'?tr('Pinned'):dayLabel(r.d)}</span></div>`}
    else{const c=CAT[r.cat]||{n:r.cat,e:'?',c:'#888'};
      const pv=vrows[i-1],nx=vrows[i+1],pos=(pv&&pv.d?'f ':'')+(!nx||nx.d?'l':'');
      h+=`<div class="sw ${pos}"><div class="swpb">${tr(r.pin?'Unpin':'Pin')}</div><div class="swbg">${tr('Delete')}</div><div class="item" data-id="${r.id}">${icon(c)}<div class="t"><div>${esc(cn(c))}${r.pin?PIN:''}</div>${r.note?`<div class="mut small" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(r.note)}</div>`:''}</div><div class="amt ${r.type==='i'?'green':''}">${r.type==='i'?'+':'−'}${fmt(r.amount)}</div></div></div>`}
  }
  const w=$('#vwin');w.style.transform=`translateY(${vtops[from]}px)`;w.innerHTML=h;
}

/* ---------- swipe left to delete (pointer events; rows allow vertical scroll only) ---------- */
let sw=null,lastSwipe=0;const EDGE=32;
function bindSwipe(){
  const w=$('#vwin');if(!w)return;
  w.onpointerdown=e=>{const it=e.target.closest('.item[data-id]');if(!it||e.clientX>innerWidth-EDGE)return;sw={it,x:e.clientX,y:e.clientY,dx:0,on:false}};
  w.onpointermove=e=>{
    if(!sw)return;const dx=e.clientX-sw.x,dy=e.clientY-sw.y;
    if(!sw.on){
      if(Math.abs(dx)>8&&Math.abs(dx)>Math.abs(dy)*1.5){sw.on=true;sw.it.style.transition='none';try{sw.it.setPointerCapture(e.pointerId)}catch(_){}}
      else return;
    }
    const W=sw.it.offsetWidth;sw.dx=Math.min(W,Math.max(-W,dx));sw.it.parentNode.dataset.dir=sw.dx>0?'r':'l';sw.it.style.transform=`translateX(${sw.dx}px)`;
  };
  const end=async e=>{
    if(!sw)return;const s=sw;sw=null;if(!s.on)return;
    lastSwipe=Date.now();s.it.style.transition='transform .2s';
    if(s.dx>90&&e.type==='pointerup'){ // swipe right = pin / unpin
      s.it.style.transform='translateX(0)';
      const t=byId.get(s.it.dataset.id);
      try{await editTx(t,{pin:t.pin?0:1})}catch(_){alert(tr('Could not save. Try again.'))}
      refreshList(false);return;
    }
    const full=s.it.offsetWidth*0.6;
    if(s.dx<-full&&e.type==='pointerup'){ // swiped all the way: delete at once, no question
      s.it.style.transform=`translateX(-${s.it.offsetWidth}px)`;
      await new Promise(r=>setTimeout(r,180));
      try{await removeTx(byId.get(s.it.dataset.id))}catch(_){alert(tr('Could not delete. Try again.'));s.it.style.transform='translateX(0)';return}
      refreshList(false);return;
    }
    if(s.dx<-90&&e.type==='pointerup'){
      s.it.style.transform='translateX(-110px)';
      await new Promise(r=>setTimeout(r,60));
      if(confirm(tr('Delete this transaction?'))){await removeTx(byId.get(s.it.dataset.id));refreshList(false);return}
    }
    s.it.style.transform='translateX(0)';
    setTimeout(()=>{if(s.it.parentNode)s.it.parentNode.dataset.dir=''},220);
  };
  w.onpointerup=end;w.onpointercancel=end;
}

/* ---------- settings ---------- */
function catRows(type){
  return CATS.filter(c=>c.t===type).map(c=>`<div class="item crow" data-editcat="${c.id}">${icon(c)}<div class="t"><div>${esc(cn(c))}</div></div>${c.h?`<span class="mut small">${tr('hidden')}</span>`:''}<span class="mut chev">›</span></div>`).join('');
}
function viewMore(){
  if(sp==='cats')return `<div class="back" data-sp="main">‹ ${tr('Settings')}</div><h1>${tr('Categories')}</h1>
  <div class="sec">${tr('Expenses')}</div>
  <div class="card">${catRows('e')}<button class="btn add" data-addcat="e"><span class="plus">+</span>${tr('Add category')}</button></div>
  <div class="sec">${tr('Income')}</div>
  <div class="card">${catRows('i')}<button class="btn add" data-addcat="i"><span class="plus">+</span>${tr('Add category')}</button></div>`;
  return `<h1>${tr('Settings')}</h1>
  <div class="card"><div class="item crow" data-sp="cats"><div class="ic" style="background:#6b7cff33">🏷️</div><div class="t"><div>${tr('Categories')}</div></div><span class="mut chev">›</span></div></div>
  <div class="sec">${tr('Language')}</div>
  <div class="seg" id="langSeg"><button data-lang="en" class="${lang==='en'?'on':''}">English</button><button data-lang="ru" class="${lang==='ru'?'on':''}">Русский</button></div>
  <div class="sec">${tr('Data')}</div>
  <div class="card"><div class="mut small">${tr('Starting balance (CZK)')}</div><input id="startBal" type="number" inputmode="decimal" value="${startBalance}" style="margin-top:8px"></div>
  <button class="btn" data-act="exportJson">${tr('⬇︎ Back up data (JSON)')}</button>
  <button class="btn" data-act="importJson">${tr('⬆︎ Restore from backup (JSON)')}</button>
  <input type="file" id="file" accept=".json,application/json" style="display:none">
  <p class="mut small">${tr('{0} stored on this phone. {1} Back up regularly; iOS can clear web app storage in rare cases.',nTx(txs.length),lastBackupText())}</p>`;
}
function download(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}

/* ---------- events ---------- */
$('#main').onclick=e=>{
  const lg=e.target.closest('[data-lang]');if(lg){setLang(lg.dataset.lang);return}
  const pill=e.target.closest('.pill');if(pill){pickPeriod(pill,true);return}
  const pe=e.target.closest('[data-per]');if(pe){per=pe.dataset.per;render();return}
  const sg=e.target.closest('[data-sp]');if(sg){sp=sg.dataset.sp;render();$('#main').scrollTop=0;return}
  const ec=e.target.closest('[data-editcat]');if(ec){openCat(ec.dataset.editcat);return}
  const ac=e.target.closest('[data-addcat]');if(ac){openCat(null,ac.dataset.addcat);return}
  const ov=e.target.closest('[data-ov]');if(ov){ovType=ov.dataset.ov;renderBody();return}
  const act=e.target.closest('[data-act]');
  if(act){
    const a=act.dataset.act;
    if(a==='exportJson'){download(`spend-backup-${today()}.json`,JSON.stringify({txs,startBalance,cats:CATS}),'application/json');markBackup();render()}
    else if(a==='importJson'){const f=$('#file');f.value='';f.click()}
    return;
  }
  const it=e.target.closest('.item[data-id]');if(it){if(Date.now()-lastSwipe>400)openSheet(it.dataset.id);return}
  if(e.target.closest('[data-sav]')){q={text:'',type:'e',cat:'savings'};per='all';tab='tx';render();return}
  const ct=e.target.closest('.item[data-cat]');if(ct){q={text:'',type:ovType,cat:ct.dataset.cat};tab='tx';render()}
};
let searchTimer=0;
function noTabStops(){ // fewer focusable fields -> iOS shows fewer arrows in its keyboard bar
  document.querySelectorAll('#mbody select,#mbody button,#mbody input:not(#qText),#mstrip button,#sheet input,#sheet textarea,#csheet input,#csheet select').forEach(e=>e.tabIndex=-1);
}
function bindBody(){
  noTabStops();
  const f=$('#file');
  if(f)f.onchange=async()=>{
    const file=f.files[0];if(!file)return;
    try{
      const d=JSON.parse(await file.text());if(!Array.isArray(d.txs))throw 0;
      const {out,bad}=cleanTxs(d.txs);
      if(!out.length&&d.txs.length)throw 0;
      if(!confirm(tr('Replace current data with {0}?',nTx(out.length))+(bad?' '+tr('({0} invalid entries will be skipped.)',bad):'')))return;
      const cats=cleanCats(d.cats),sb=Number(d.startBalance)||0;
      await store.replaceAll(out,sb,cats.length?cats:CATS);
      txs=out;startBalance=sb;if(cats.length)setCats(cats);rebuild();render();
    }catch(e){alert(tr('Could not read that file.'))}
  };
  const sb=$('#startBal');if(sb)sb.onchange=()=>{startBalance=parseFloat(sb.value)||0;store.setStart(startBalance)};
  const qt=$('#qText');
  if(qt){
    const clr=$('#qClear');
    qt.oninput=()=>{clr.style.display=qt.value?'block':'none';clearTimeout(searchTimer);searchTimer=setTimeout(()=>{q.text=qt.value;refreshList(true)},150)};
    qt.onkeydown=e=>{if(e.key==='Enter')qt.blur()};
    clr.onpointerdown=e=>e.preventDefault(); // keep the keyboard open
    clr.onclick=()=>{qt.value='';clr.style.display='none';clearTimeout(searchTimer);q.text='';refreshList(true);qt.focus()};
    $('#qScope').onchange=e=>{per=e.target.value;render()};
    $('#qCat').onchange=e=>{q.cat=e.target.value;refreshList(true)};
    $('#qType').onchange=e=>{q.type=e.target.value;if(q.cat!=='all'&&q.type!=='all'&&CAT[q.cat].t!==q.type)q.cat='all';renderBody()};
    bindSwipe();
  }
}

/* ---------- add / edit sheet with calculator keypad ---------- */
let S={id:null,type:'e',cat:null};
let expr='',saving=false;
const OPS='+−×÷',isOp=c=>OPS.includes(c);
const lastSeg=s=>s.split(/[+−×÷]/).pop();
function evalExpr(s){ // "120+35×2" -> 190 (× ÷ before + −, trailing operator ignored); NaN if invalid
  s=s.replace(/[+−×÷]+$/,'');
  const t=s.replace(/,/g,'.').match(/\d+\.?\d*|\.\d+|[+−×÷]/g);
  if(!t||t.length%2===0||isOp(t[0]))return NaN;
  const out=[parseFloat(t[0])];
  for(let i=1;i<t.length;i+=2){
    const op=t[i],n=parseFloat(t[i+1]);
    if(!isOp(op)||isNaN(n))return NaN;
    if(op==='×')out[out.length-1]*=n;
    else if(op==='÷'){if(n===0)return NaN;out[out.length-1]/=n}
    else out.push(op,n);
  }
  let r=out[0];
  for(let i=1;i<out.length;i+=2)r=out[i]==='+'?r+out[i+1]:r-out[i+1];
  return isFinite(r)?r2(r):NaN;
}
function showKp(v){
  $('#sheet').classList.toggle('kp',v);
  if(v&&document.activeElement&&document.activeElement.blur)document.activeElement.blur(); // hide the iOS keyboard
}
function drawAmt(){
  const e=$('#sExpr');
  e.innerHTML=`<span class="${expr?'':'z'}">${esc(expr?expr.replace(/([+−×÷])/g,' $1 '):'0')}</span><span class="cur"> Kč</span>`;
  e.className=expr.length>14?'long':'';
  const live=/[+−×÷]/.test(expr)&&!isOp(expr.slice(-1));
  const r=live?evalExpr(expr):NaN;
  $('#sRes').textContent=isNaN(r)?'':'= '+fmt(r);
  const act=$('#kAct');act.textContent=live?'=':tr('Save');act.dataset.mode=live?'eq':'save';
}
function press(k){
  const seg=lastSeg(expr);
  if(k==='⌫')expr=expr.slice(0,-1);
  else if(isOp(k)){if(!expr)expr='0';expr=isOp(expr.slice(-1))?expr.slice(0,-1)+k:expr+k}
  else if(k===','){if(seg.includes(','))return;expr+=seg===''?'0,':','}
  else{
    const dec=seg.split(',')[1];
    if(dec!==undefined&&dec.length>=2)return;      // CZK: two decimals at most
    if(seg.replace(',','').length>=12)return;
    expr=seg==='0'?expr.slice(0,-1)+k:expr+k;
  }
  if(expr.length>40)expr=expr.slice(0,40);
  drawAmt();
}
let bsTimer=0;
$('#kp').addEventListener('pointerdown',e=>{
  const b=e.target.closest('button[data-k]');if(!b)return;
  e.preventDefault();                                  // no focus change, no text selection
  press(b.dataset.k);
  if(b.dataset.k==='⌫')bsTimer=setTimeout(()=>{expr='';drawAmt()},500); // hold to clear everything
});
['pointerup','pointercancel','pointerleave'].forEach(t=>$('#kp').addEventListener(t,()=>clearTimeout(bsTimer)));
$('#kAct').onclick=()=>{
  if($('#kAct').dataset.mode==='eq'){const r=evalExpr(expr);if(r>0){expr=String(r).replace('.',',');drawAmt()}}
  else saveTx();
};
$('#sAmt').onclick=()=>showKp(true);
$('#sheet').addEventListener('focusin',e=>{
  if(!e.target.matches('#sDate,#sNote'))return;
  showKp(false);
  if(e.target.id==='sNote'){ // lift the note to the top so the iOS keyboard doesn't cover it
    $('#sheet').classList.add('typing');
    [60,350,700].forEach(ms=>setTimeout(fitNote,ms)); // again while the keyboard slides up
  }
});
$('#sheet').addEventListener('focusout',e=>{if(e.target.id==='sNote')setTimeout(()=>{if(document.activeElement!==$('#sNote')){const s=$('#sheet');s.classList.remove('typing');s.style.bottom=''}},50)});
function fitNote(){ // lift the sheet by the keyboard height so the note sits right above the keyboard
  const s=$('#sheet');if(!s.classList.contains('typing'))return;
  const vv=window.visualViewport,kb=vv?Math.max(0,Math.round(innerHeight-vv.height-vv.offsetTop)):0;
  s.style.bottom=kb+'px';$('#sNote').scrollIntoView({block:'end'});
}
if(window.visualViewport){visualViewport.addEventListener('resize',fitNote);visualViewport.addEventListener('scroll',fitNote)}

function drawCats(){
  $('#sCats').innerHTML=CATS.filter(c=>c.t===S.type&&(!c.h||c.id===S.cat)).map(c=>`<div data-c="${c.id}" class="${S.cat===c.id?'on':''}">${icon(c)}<span>${esc(cn(c))}</span></div>`).join('');
}
$('#sCats').onclick=e=>{const d=e.target.closest('div[data-c]');if(d){if(S.cat===d.dataset.c){S.cat=null;drawCats();showKp(false)}else{S.cat=d.dataset.c;drawCats();showKp(true)}}};
function setType(t){S.type=t;document.querySelectorAll('#sType button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));if(!S.cat||CAT[S.cat].t!==t)S.cat=null;drawCats()}
function openSheet(id){
  const t=id?byId.get(id):null;
  S={id:id||null,type:t?t.type:'e',cat:t?t.cat:null};
  $('#sTitle').textContent=tr(t?'Edit':'New');
  expr=t?String(t.amount).replace('.',','):'';drawAmt();showKp(false);
  $('#sDate').value=t?t.date:today();
  $('#sNote').value=t?t.note||'':'';
  $('#sDel').style.display=t?'block':'none';
  setType(S.type);
  $('#sheet').classList.add('open');
}
document.querySelectorAll('#sType button').forEach(b=>b.onclick=()=>setType(b.dataset.t));
$('#sCancel').onclick=()=>$('#sheet').classList.remove('open');
async function saveTx(){
  if(saving)return;
  const amount=evalExpr(expr);
  if(!(amount>0))return alert(tr('Enter an amount above 0'));
  if(!S.cat)return alert(tr('Choose a category'));
  const date=$('#sDate').value||today();
  const rec={type:S.type,cat:S.cat,amount,date,note:$('#sNote').value.trim()};
  saving=true;
  try{
    if(S.id)await editTx(byId.get(S.id),rec);else await addTx({id:uid(),ts:new Date().toISOString(),...rec});
  }catch(e){saving=false;return alert(tr('Could not save on this phone. Try again, and make a backup if it keeps happening.'))}
  saving=false;
  if(per!=='all')anchor=date;
  $('#sheet').classList.remove('open');render();
}
$('#sSave').onclick=saveTx;
$('#sDel').onclick=async()=>{if(confirm(tr('Delete this transaction?'))){await removeTx(byId.get(S.id));$('#sheet').classList.remove('open');render()}};
$('#fab').onclick=()=>openSheet();

/* ---------- navigation: tabs, swipes, scroll to top ---------- */
function goTab(t){tab=t;if(t==='more')sp='main';render();$('#main').scrollTop=0}
function resetTx(){ // double tap on Transactions: default filters, latest month
  q={text:'',type:'all',cat:'all'};per='m';
  anchor=sorted.length&&sorted[0].date>today()?sorted[0].date:today();
  render();$('#main').scrollTop=0;
}
let lastNav=0,navDragEnd=0;
{ // liquid-glass tab bar: drag the glass pill sideways, it snaps to the nearest tab
  const nav=$('nav');let nd=null;
  nav.addEventListener('pointerdown',e=>{nd={x:e.clientX,on:false,i0:TABS.indexOf(tab),f:TABS.indexOf(tab)}});
  nav.addEventListener('pointermove',e=>{
    if(!nd)return;const dx=e.clientX-nd.x;
    if(!nd.on){if(Math.abs(dx)<8)return;nd.on=true;nav.classList.add('drag');try{nav.setPointerCapture(e.pointerId)}catch(_){}}
    nd.f=Math.min(2,Math.max(0,nd.i0+dx/((nav.clientWidth-8)/3)));nav.style.setProperty('--i',nd.f);
  });
  const end=()=>{
    if(!nd)return;const s=nd;nd=null;if(!s.on)return;
    nav.classList.remove('drag');navDragEnd=Date.now();
    const i=Math.round(s.f);
    if(TABS[i]!==tab)goTab(TABS[i]);else nav.style.setProperty('--i',s.i0);
  };
  nav.addEventListener('pointerup',end);nav.addEventListener('pointercancel',end);
}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{
  if(Date.now()-navDragEnd<300)return;
  const t=b.dataset.tab,now=Date.now(),same=t===tab;
  if(same&&t==='tx'&&now-lastNav<350){lastNav=0;resetTx();return}
  lastNav=now;
  if(same&&t==='more'&&sp==='cats'){sp='main';render();return}
  if(same){$('#main').scrollTo({top:0,behavior:'smooth'});return}
  goTab(t);
});
function onSwipe(el,fn,rightOnly){ // calls fn(dx,start) after a clear horizontal swipe
  let s=null;
  el.addEventListener('touchstart',e=>{const t=e.touches[0];s=e.touches.length===1?{x:t.clientX,y:t.clientY,el:e.target}:null},{passive:true});
  el.addEventListener('touchend',e=>{
    if(!s)return;const t=e.changedTouches[0],dx=t.clientX-s.x,dy=t.clientY-s.y,st=s;s=null;
    if(Math.abs(dx)<80||Math.abs(dx)<Math.abs(dy)*2||(rightOnly&&dx<0))return;
    if(st.el.closest&&st.el.closest('input,select,textarea'))return;
    fn(dx,st);
  },{passive:true});
}
onSwipe($('#main'),(dx,st)=>{
  if(Date.now()-lastSwipe<500||st.el.closest('#mstrip'))return;
  if(st.el.closest('.sw')&&st.x<innerWidth-EDGE)return; // on a row, left swipe = delete (start at the right edge to change screen)
  if(tab==='more'&&sp==='cats'){if(dx>0){sp='main';render();$('#main').scrollTop=0}return}
  if(dx<0&&tab==='tx')goTab('overview');else if(dx>0&&tab==='overview')goTab('tx');
});
onSwipe($('#sheet'),()=>$('#sCancel').click(),true);   // swipe right = Cancel
onSwipe($('#csheet'),()=>$('#cCancel').click(),true);

/* ---------- category editor (Settings) ---------- */
const PALETTE=['#e6c23a','#e69a2e','#c8661f','#e0554a','#d9566a','#e0589a','#b25ad6','#6e6a9a','#4a74b8','#3f8fd0','#4a9be0','#5fa8a0','#3fae6e','#4f9a3f','#c2cf3a','#a8764a'];
let CE={id:null,type:'e',color:PALETTE[0]};
function firstEmoji(s){
  if(!s)return '';
  if(window.Intl&&Intl.Segmenter){const r=new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(s)[Symbol.iterator]().next();return r.value?r.value.segment:''}
  return Array.from(s)[0]||'';
}
function drawSw(){
  $('#cSw').innerHTML=PALETTE.map(c=>`<button class="swc${c.toLowerCase()===CE.color.toLowerCase()?' on':''}" data-col="${c}" style="background:${c}" aria-label="${c}"></button>`).join('');
  drawPrev();
}
function drawPrev(){const e=firstEmoji($('#cEmoji').value.trim())||'🏷️';$('#cPrev').innerHTML=e;$('#cPrev').style.background=CE.color+'33'}
function openCat(id,type){
  const cat=id?CAT[id]:null;
  CE={id:id||null,type:cat?cat.t:type,color:cat?cat.c:PALETTE[0]};
  $('#cTitle').textContent=tr(cat?'Edit category':CE.type==='e'?'New expense category':'New income category');
  $('#cEmoji').value=cat?cat.e:'';$('#cName').value=cat?cn(cat):'';$('#cHide').checked=!!(cat&&cat.h);
  drawSw();
  const box=$('#cDelBox');box.style.display=cat?'block':'none';
  if(cat){
    const used=txs.filter(t=>t.cat===cat.id).length;
    $('#cUsed').textContent=used?tr('{0} transactions use this category. What should happen to them?',used):tr('No transactions use this category.');
    const others=CATS.filter(x=>x.t===cat.t&&x.id!==cat.id);
    const mv=$('#cMove');mv.style.display=used?'block':'none';
    mv.innerHTML=`<option value="">${tr('Keep them in history (hide the category)')}</option>`+others.map(x=>`<option value="${x.id}">${esc(tr('Move them to {0}',cn(x)))}</option>`).join('');
  }
  $('#csheet').classList.add('open');
}
async function saveCats(){setCats(CATS);await store.setCats(CATS);$('#csheet').classList.remove('open');render()}
$('#cCancel').onclick=()=>$('#csheet').classList.remove('open');
$('#cEmoji').oninput=drawPrev;
$('#cSw').onclick=e=>{const b=e.target.closest('[data-col]');if(b){CE.color=b.dataset.col;drawSw()}};
$('#cSave').onclick=async()=>{
  const n=$('#cName').value.trim(),e=firstEmoji($('#cEmoji').value.trim())||'🏷️',h=$('#cHide').checked;
  if(!n)return alert(tr('Enter a name'));
  if(CATS.some(c=>c.t===CE.type&&c.id!==CE.id&&c.n.toLowerCase()===n.toLowerCase()))return alert(tr('A category with this name already exists'));
  if(CE.id){const cat=CAT[CE.id];if(n!==cn(cat))cat.n=n;cat.e=e;cat.c=CE.color;if(h)cat.h=1;else delete cat.h}
  else{const cat={id:'c'+uid(),n,e,c:CE.color,t:CE.type};if(h)cat.h=1;CATS.push(cat)}
  await saveCats();
};
$('#cDel').onclick=async()=>{
  const cat=CAT[CE.id];if(!cat)return;
  if(CATS.filter(c=>c.t===cat.t).length<=1)return alert(tr('Keep at least one category of this kind.'));
  const used=txs.filter(t=>t.cat===cat.id),mv=$('#cMove').value;
  if(used.length&&!mv){
    if(!confirm(tr('Hide "{0}"? Its {1} transactions stay in your history, but it disappears from the add screen.',cn(cat),used.length)))return;
    cat.h=1;
  }else{
    if(!confirm(used.length?tr('Delete "{0}" and move {1} transactions to "{2}"? This can\'t be undone.',cn(cat),used.length,cn(CAT[mv])):tr('Delete "{0}"? This can\'t be undone.',cn(cat))))return;
    if(used.length){for(const t of used){applyTx(t,-1);t.cat=mv;applyTx(t,1)}await store.putMany(used)}
    CATS=CATS.filter(c=>c.id!==cat.id);
  }
  await saveCats();
};

/* ---------- boot ---------- */
store.load().then(d=>{
  txs=d.txs;startBalance=d.startBalance;
  if(Array.isArray(d.cats)&&d.cats.length){
    setCats(d.cats);
    let fixed=false; // Father / Studentship were once saved as expenses; they are income
    for(const id of ['father','studentship']){const c=CAT[id];if(c&&c.t!=='i'){c.t='i';fixed=true}}
    if(fixed)store.setCats(CATS);
  }
  rebuild();applyLang();render();
});
if('serviceWorker' in navigator){
  const had=!!navigator.serviceWorker.controller;let reloaded=false;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!had||reloaded||$('#sheet').classList.contains('open')||$('#csheet').classList.contains('open'))return;reloaded=true;location.reload()});
  setTimeout(()=>navigator.serviceWorker.register('sw.js').then(r=>setTimeout(()=>r.update().catch(()=>{}),2000)).catch(()=>{}),1200); // after the first screen is up
}
