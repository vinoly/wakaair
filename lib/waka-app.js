// Waka Air app UI, ported from the v2 prototype (single-file HTML) with live airport data added.
// It renders into the phone shell from app/shell.js. All pilots and flights are sample data for now.
let started=false;
export function start(){
if(started)return;started=true;

/* ---------- icons ---------- */
const P={home:'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z',pass:'M6 3h11a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6zM12 8a3 3 0 1 0 0 6a3 3 0 1 0 0-6zM9 17.5h6',book:'M5 4h11a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2zM5 18a2 2 0 0 1 2-2h11M9 8h6',user:'M12 12a4 4 0 1 0 0-8a4 4 0 1 0 0 8zM4 21a8 8 0 0 1 16 0',bell:'M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4',back:'M15 5l-7 7 7 7',x:'M6 6l12 12M18 6L6 18',chat:'M4 5h16v11H9l-5 4z',share:'M12 3v12M7 8l5-5 5 5M5 14v6h14v-6',check:'M5 12l5 5 9-10',lock:'M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3',globe:'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',users:'M9 11a3.5 3.5 0 1 0 0-7a3.5 3.5 0 1 0 0 7zM2 20a7 7 0 0 1 14 0M16 4a3.5 3.5 0 0 1 0 7M18 13a6 6 0 0 1 4 7',chev:'M9 5l7 7-7 7',greaser:'M2 8c7 0 10 5 12 10M11 18h11',view:'M3 19l6-9 4 6 3-4 5 7zM17 4a2 2 0 1 0 0 4a2 2 0 1 0 0-4z',bucket:'M5 21V4M5 4h11l-2 4 2 4H5',cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',target:'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18zM12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10zM12 11a1 1 0 1 0 0 2a1 1 0 1 0 0-2z',trophy:'M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v4M8 21h8',hangar:'M3 20V10l9-6 9 6v10M7 20v-6h10v6',dl:'M12 4v11M7 10l5 5 5-5M5 20h14',pin:'M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 8a2 2 0 1 0 0 4a2 2 0 1 0 0-4z',bulb:'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z',edit:'M4 20h4L19 9l-4-4L4 16zM13 7l4 4',clock:'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18zM12 7v5l3 2',cam:'M4 8h4l2-3h4l2 3h4v11H4zM12 10a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7z',spark:'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z',sim:'M3 5h18v11H3zM8 20h8M12 16v4',study:'M3 8l9-4 9 4-9 4zM7 10v5c3 2 7 2 10 0v-5',fuel:'M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h14M15 9h2a2 2 0 0 1 2 2v6a1.5 1.5 0 0 0 3 0V8l-3-3',food:'M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10M16 3c-2 0-3 3-3 7h3v11',car:'M4 16V11l2-5h12l2 5v5zM4 16v3M20 16v3M7 13h1M16 13h1',bed:'M3 20V8M3 14h18v6M21 14a3 3 0 0 0-3-3h-7v3M7 11a1.5 1.5 0 1 0 0 3',shield:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z'};
const F={flame:'M12 2C9 6 6 9 6 14a6 6 0 0 0 12 0c0-3-1.5-5-3-7-.6 2-1.6 3-2.6 3 .8-3 .2-6-.4-8z',plane:'M21 15.5v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0v5l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z',star:'M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21l1.5-7L2 9.3l7-.8z'};
const ic=(n,c='')=>F[n]?`<svg class="i f ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${F[n]}"/></svg>`:`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- sample data (all fictional) ---------- */
const AP={
KXMP:{n:'Kestrel Field',k:'Club field',kind:'club',x:118,y:168,nm:0,got:'Mar 4',c:'#0B6BFF',sc:'golden',base:12},
KXNA:{n:'Nettle Lake',k:'Lakeside, paved',kind:'lake',x:62,y:92,nm:24,got:'Apr 19',c:'#6366F1',sc:'clouds',base:5},
KXNB:{n:'Bramble Ridge',k:'Grass strip',kind:'grass',x:196,y:76,nm:31,got:'Nov 21',c:'#12B76A',sc:'grass',base:3},
KXND:{n:'Dunmore Valley',k:'$100 hamburger stop',kind:'food',x:168,y:246,nm:28,got:'Dec 2',c:'#F04438',sc:'sunrise',base:7},
KXNC:{n:'Cobalt Bay',k:'Coastal, paved',kind:'coast',x:292,y:190,nm:42,got:null,c:'#0E9384',sc:'coast',base:9},
KXNF:{n:'Fernhill Strip',k:'Grass strip',kind:'grass',x:262,y:38,nm:47,got:null,c:'#12B76A',sc:'grass',base:2},
KXNG:{n:'Gull Point',k:'Island field',kind:'coast',x:336,y:112,nm:58,got:null,c:'#0E9384',sc:'coast',base:1},
KXNE:{n:'Ember Mesa',k:'High desert',kind:'mesa',x:40,y:236,nm:39,got:null,c:'#D97706',sc:'dusk',base:4}};
const TIPS={food:['The Prop Wash Diner','Pie on Sundays, walk from the ramp'],fuel:['Self-serve 100LL','Card reader by the windsock'],car:['Courtesy car','Keys in the FBO lockbox, leave it fuelled'],bed:['Overnight tie-downs','Free first night, ropes provided']};
const PL={
maya:{n:'Maya R.',i:'MR',c:'#F04438',cert:'Private pilot · Instrument student',plane:'Cessna 172S',home:null,flights:48,stamps:14},
dev:{n:'Dev K.',i:'DK',c:'#6366F1',cert:'Private pilot',plane:'Piper PA-28',home:'KXMP',flights:31,stamps:9},
jo:{n:'Jo T.',i:'JT',c:'#12B76A',cert:'Student pilot',plane:'Cessna 152',home:'KXMP',flights:22,stamps:2},
kai:{n:'Kai M.',i:'KM',c:'#0E9384',cert:'Private pilot · Tailwheel',plane:'Citabria',home:'KXNA',flights:66,stamps:21},
priya:{n:'Priya N.',i:'PN',c:'#D97706',cert:'Commercial pilot',plane:'Cessna 182',home:'KXMP',flights:120,stamps:27},
sam:{n:'Sam W.',i:'SW',c:'#0B6BFF',cert:'Private pilot',plane:'Cirrus SR20',home:'KXNA',flights:40,stamps:11},
luis:{n:'Luis A.',i:'LA',c:'#DB2777',cert:'Student pilot',plane:'Piper PA-28',home:'KXMP',flights:9,stamps:1},
rosa:{n:'Rosa B.',i:'RB',c:'#5A6B7E',cert:'Flight instructor',plane:'Cessna 172',home:'KXMP',flights:300,stamps:33}};
const FL=[
{id:'f1',p:'maya',plane:'Cessna 172S',when:'Saturday 9:42 AM',r:['KXMP','KXNC','KXMP'],h:1.8,land:3,sc:'coast',cap:'Breakfast run to Cobalt Bay. Calm on the way out, bumpy coming home.',rx:[12,8,3],pv:'Followers',pts:[[70,205],[300,120],[70,205]],
 cm:[['dev','That coastline though.'],['priya','Cobalt Bay pancakes are elite.']],t:['9:42 AM','11:30 AM'],metar:'KXMP 120942Z 24006KT 10SM FEW045 11/03 A3004'},
{id:'f2',p:'dev',plane:'Piper PA-28',when:'Friday 5:10 PM',r:['KXMP','KXNB'],h:0.7,land:2,sc:'golden',cap:'Bramble Ridge grass is short and soft right now. Greaser on the second try.',rx:[8,4,1],pv:'Public',pts:[[60,215],[330,110]],cm:[['jo','Teach me your ways.']],t:['5:10 PM','5:52 PM'],metar:'KXMP 111710Z 30004KT 10SM CLR 09/01 A3011'},
{id:'f4',p:'kai',plane:'Citabria',when:'Thursday 8:05 AM',r:['KXNA','KXNF'],h:1.1,land:1,sc:'clouds',cap:'Clouds parted right over Fernhill. Worth the early alarm.',rx:[5,15,6],pv:'Public',pts:[[50,90],[340,190]],cm:[],t:['8:05 AM','9:11 AM'],metar:'KXNA 100805Z 00000KT 10SM SCT040 04/M01 A3020'},
{id:'f5',p:'priya',plane:'Cessna 182',when:'Wednesday 7:20 AM',r:['KXMP','KXND'],h:0.9,land:1,sc:'sunrise',cap:'The $100 hamburger was $14. Took two first-time passengers along.',rx:[9,11,4],pv:'Public',pts:[[80,120],[320,215]],cm:[['maya','Two new aviators!']],t:['7:20 AM','8:14 AM'],metar:'KXMP 090720Z 18005KT 10SM SKC 02/M03 A3016'},
{id:'m1',p:'me',plane:'Cessna 172',when:'Dec 2',r:['KXMP','KXND'],h:1.3,land:2,sc:'sunrise',cap:'Sunrise to Dunmore Valley. New stamp!',rx:[7,9,2],pv:'Followers',src:'Auto',pts:[[70,110],[320,210]],cm:[['maya','Look at that sky.']],t:['7:02 AM','8:20 AM'],metar:'KXMP 020702Z 20004KT 10SM CLR 01/M04 A3019'},
{id:'m2',p:'me',plane:'Cessna 172',when:'Nov 28',r:['KXMP','KXMP'],h:0.6,land:5,sc:'golden',cap:'Pattern work. Five landings, two greasers.',rx:[3,1,0],pv:'Only me',src:'Edited',pts:[[200,150],[200,150]],cm:[],t:['4:30 PM','5:06 PM'],metar:'KXMP 281630Z 27008KT 10SM FEW050 07/00 A3008'},
{id:'m3',p:'me',plane:'Cessna 172',when:'Nov 21',r:['KXMP','KXNB','KXMP'],h:1.4,land:3,sc:'grass',cap:'First grass strip landing. Bramble Ridge, you were kind to me.',rx:[14,6,3],pv:'Public',src:'Auto',pts:[[70,210],[310,100],[70,210]],cm:[['dev','Welcome to the grass club!'],['rosa','Nice soft-field technique.']],t:['10:15 AM','11:39 AM'],metar:'KXMP 211015Z 22007KT 10SM SCT060 09/02 A3001'},
{id:'m4',p:'me',plane:'Piper PA-28',when:'Nov 14',r:['KXMP','KXNA'],h:0.9,land:1,sc:'clouds',cap:'Imported from my old logbook.',rx:[2,3,0],pv:'Followers',src:'Imported',pts:[[300,200],[80,90]],cm:[],t:['1:00 PM','1:54 PM'],metar:'KXMP 141300Z 31010KT 10SM BKN055 06/M02 A3014'},
{id:'m5',p:'me',plane:'Cessna 172',when:'Nov 3',r:['KXMP','KXMP'],h:1.1,land:3,sc:'dusk',cap:'Night landings for currency. The town lights never get old.',rx:[4,10,1],pv:'Followers',src:'Edited',pts:[[200,140],[200,140]],cm:[],t:['6:10 PM','7:16 PM'],metar:'KXMP 031810Z 19005KT 10SM CLR 05/M01 A3010'}];
const fl=id=>FL.find(f=>f.id===id);

function mkAP(h){return {n:String(h.n).replace(/ (Airport|Airfield|Airpark)$/,'')||h.n,k:h.city?h.city+', '+(h.state||''):'Your home field',kind:'home',x:0,y:0,nm:0,got:'Home',c:'#0B6BFF',sc:'golden',base:1,real:true,city:h.city,state:h.state}}
const apName=n=>{const s=String(n||''),i=s.indexOf('/');return {city:i>0?title(s.slice(0,i)):'',n:title(i>0?s.slice(i+1):s)}};
async function findHome(q,then,act){q=String(q||'').trim();if(q.length<2){toast('Type an airport code or name');return}if(AP[q.toUpperCase()]){then(q.toUpperCase());return}
 st.homeBusy=true;st.homeRes=null;st.homeQ=q;rerenderHome();
 try{const r=await getJ(`/api/airports?q=${encodeURIComponent(q)}`);const res=r.results||[];const code=q.toUpperCase();
  const hit=res.find(a=>[a.id,a.faa,a.iata].includes(code)||a.id==='K'+code);
  if(hit&&/^[A-Za-z0-9]{3,4}$/.test(q)){st.homeBusy=false;await useHome(hit.id,then);return}
  if(!res.length)toast(`No airport found for "${q.slice(0,20)}"`);st.homeRes={act,list:res}}catch(e){toast('Search is not answering. Try again')}
 st.homeBusy=false;rerenderHome()}
async function useHome(id,then){st.homeBusy=true;rerenderHome();
 try{if(!AP[id]){const a=await getJ(`/api/airport/${id}`);const nm=apName(a.name);const h={id:a.id||id,n:nm.n,city:nm.city,state:a.state};AP[h.id]=mkAP(h);id=h.id}st.homeRes=null;st.homeBusy=false;then(id)}catch(e){st.homeBusy=false;toast(`Couldn't load ${id}`)}
 rerenderHome()}
function rerenderHome(){if(sheetOpen&&sheetOpen.querySelector('[data-f=home]'))sheet(S.home());else render(true)}
/* ---------- state ---------- */
const st={stack:[{v:'home'}],feed:'following',pass:'stamps',r:{},cong:false,rsvp:{},follow:{maya:1,dev:1,kai:1,priya:1},apFollow:{KXMP:1},streak:6,week:'open',hangar:2,quizDone:false,
 onb:{step:0,name:'Alex',home:'KXMP',hide:false,plane:'Cessna 172'},me:{name:'Alex',home:'KXMP',plane:'Cessna 172',hide:false,live:false,hideGames:false},
 contact:true,landed:null,q:{i:0,pick:null,checked:false,right:0},story:0,interest:{},onboarded:false,logQ:'',live:{}};
let saved={};try{saved=JSON.parse(localStorage.getItem('waka2')||'{}')}catch(e){}
if(saved.me)Object.assign(st.me,saved.me);if(st.me.homeAp&&!AP[st.me.homeAp.id])AP[st.me.homeAp.id]=mkAP(st.me.homeAp);if(!AP[st.me.home])st.me.home='KXMP';if(!AP[st.onb.home])st.onb.home='KXMP';if(saved.interest)st.interest=saved.interest;st.onboarded=!!saved.onboarded;
const save=()=>{try{localStorage.setItem('waka2',JSON.stringify({me:st.me,interest:st.interest,onboarded:st.onboarded}))}catch(e){}};
const cur=()=>st.stack[st.stack.length-1];
const R=(k,base)=>base+(st.r[k]?1:0);

/* ---------- illustrated "photos" ---------- */
let gid=0;
const SC={
sunrise:{s:['#6D7FD8','#FFC08A'],w:1,d:'<circle cx="280" cy="150" r="26" fill="#FFE9B8"/><path d="M0 172Q80 140 160 165T320 150T400 160V260H0Z" fill="#9A78B8"/><path d="M0 200Q100 176 200 196T400 186V260H0Z" fill="#6A529A"/><path d="M0 232Q200 212 400 230V260H0Z" fill="#433A78"/>'},
coast:{s:['#6EC1FF','#E2F4FF'],w:1,d:'<rect y="148" width="400" height="112" fill="#2F8BD8"/><rect y="148" width="400" height="10" fill="#7CC4F5"/><path d="M0 146Q60 138 112 160Q152 178 138 260H0Z" fill="#7FAF72"/><path d="M0 146Q60 138 112 160Q152 178 138 260" fill="none" stroke="#F3DFA2" stroke-width="6"/><ellipse cx="300" cy="176" rx="44" ry="10" fill="#7CC46F"/><ellipse cx="300" cy="172" rx="16" ry="6" fill="#5DA85A"/><g fill="#fff" opacity=".9"><ellipse cx="250" cy="70" rx="40" ry="10"/><ellipse cx="275" cy="62" rx="24" ry="10"/></g>'},
golden:{s:['#FFAE5A','#FFE3A3'],w:1,d:'<circle cx="92" cy="122" r="30" fill="#FFF3CC"/><path d="M0 160L400 150V260H0Z" fill="#C9B45A"/><path d="M0 182L182 170L150 260H0Z" fill="#A8A247"/><path d="M182 170L400 160V206L232 216Z" fill="#DCA84E"/><path d="M232 216L400 206V260H200Z" fill="#8F9A44"/><path d="M262 260L290 182L298 182L292 260Z" fill="#8a8f80"/>'},
clouds:{s:['#4FA8F0','#BFE3FF'],w:0,d:'<path d="M0 190L70 120L120 168L190 98L262 170L322 124L400 180V260H0Z" fill="#5D7FA8"/><path d="M190 98L210 118L198 122L182 108Z" fill="#fff"/><g fill="#fff" opacity=".95"><ellipse cx="60" cy="208" rx="80" ry="20"/><ellipse cx="190" cy="214" rx="90" ry="22"/><ellipse cx="330" cy="206" rx="90" ry="20"/><ellipse cx="120" cy="236" rx="140" ry="22"/><ellipse cx="320" cy="240" rx="120" ry="22"/></g>'},
grass:{s:['#79C7FF','#DDF1FF'],w:1,d:'<path d="M0 150Q200 140 400 152V260H0Z" fill="#86B66F"/><path d="M170 260L232 260L208 150L198 150Z" fill="#A7CC8A"/><g fill="#3F6E47"><circle cx="60" cy="160" r="14"/><circle cx="80" cy="156" r="11"/><circle cx="330" cy="160" r="14"/><circle cx="352" cy="164" r="10"/></g><g fill="#fff" opacity=".9"><ellipse cx="300" cy="64" rx="34" ry="9"/><ellipse cx="90" cy="84" rx="28" ry="8"/></g>'},
dusk:{s:['#2A2C68','#F0857A'],w:1,d:'<path d="M0 176Q120 160 220 172T400 168V260H0Z" fill="#1E1B45"/><g fill="#FFD46A">'+Array.from({length:40},(_,i)=>`<circle cx="${(i*53)%390+5}" cy="${186+(i*29)%66}" r="${i%3?1.4:2.2}"/>`).join('')+'</g>'}};
function scene(k){const s=SC[k]||SC.golden,id='g'+(++gid);
 return `<svg class="ph" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.s[0]}"/><stop offset="1" stop-color="${s.s[1]}"/></linearGradient><linearGradient id="${id}v" x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient></defs><rect width="400" height="260" fill="url(#${id})"/>${s.d}<rect width="400" height="260" fill="url(#${id}v)"/></svg>`}
function route(f){const p=f.pts,loop=p.length===2&&p[0][0]===p[1][0];
 let d=loop?`M${p[0][0]} ${p[0][1]}m-46 0a46 30 0 1 0 92 0a46 30 0 1 0 -92 0`:'M'+p.map(q=>q.join(' ')).join('L');
 return `<svg class="rt" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="${d}" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round"/>${p.map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="5.5" fill="#0B6BFF" stroke="#fff" stroke-width="2.5"/>`).join('')}</svg>`}
const photo=(f,extra='')=>`${scene(f.sc)}${route(f)}<span class="lbl">${f.r.join(' → ')}</span>${extra}`;

/* ---------- small builders ---------- */
const av=(id,cls='')=>{const p=id==='me'?{i:st.me.name.slice(0,2).toUpperCase()||'ME',c:'#0B6BFF'}:PL[id];return `<span class="av ${cls}" style="--c:${p.c}">${esc(p.i)}</span>`};
const who=id=>id==='me'?'You':PL[id].n;
const pvIcon=v=>ic(v==='Public'?'globe':v==='Followers'?'users':'lock');
const top=(title,right='')=>`<div class="top sub ${right?'r':''}"><button class="ib" data-a="back" aria-label="Back">${ic('back')}</button><h2>${title}</h2>${right}</div>`;
const streakPill=()=>st.me.hideGames?'':`<button class="pill ${st.week==='frozen'?'frozen':''}" data-a="streak" aria-label="Your streak">${st.week==='frozen'?ic('hangar'):ic('flame')}${st.streak}</button>`;
const reacts=f=>`<div class="reacts">${[['greaser','Greaser'],['view','Nice view'],['bucket','Bucket list']].map(([k,l],i)=>`<button class="re ${st.r[f.id+k]?'on':''}" data-a="react" data-x="${f.id}" data-y="${k}">${ic(k)}${l} <span>${R(f.id+k,f.rx[i])}</span></button>`).join('')}<button class="re" data-a="flight" data-x="${f.id}" aria-label="Comments">${ic('chat')}${f.cm.length}</button></div>`;
const post=f=>`<article class="post"><header><button data-a="${f.p==='me'?'tab':'pilot'}" data-x="${f.p==='me'?'me':f.p}">${av(f.p)}</button><div><b>${who(f.p)}</b><small>${f.plane} · ${f.when}</small></div><span class="mute" title="${f.pv}">${pvIcon(f.pv)}</span></header>
<button class="photo" data-a="flight" data-x="${f.id}" aria-label="Open flight">${photo(f,f.stamp?`<span class="new">New stamp: ${f.stamp}</span>`:'')}</button>
<p class="cap">${esc(f.cap)}</p><div class="facts"><span>${f.h.toFixed(1)} h in the air</span><span>${new Set(f.r).size} airport${new Set(f.r).size>1?'s':''}</span><span>${f.land} landing${f.land>1?'s':''}</span></div>${reacts(f)}</article>`;

/* ---------- views ---------- */
const V={};
V.home=()=>{const q=st.quizDone;
 const quiz=`<button class="quiz ${q?'done':''}" data-a="${q?'streak':'quiz'}"><span class="big">${ic(q?'check':'bulb')}</span><span><b style="font-size:18px;font-family:var(--ff)">${q?'Streak safe this week':'Daily quiz · 1 minute'}</b><br><span class="sm">${q?'Nice work. See you tomorrow for another one.':'Read the Kestrel Field METAR and keep your weekly streak.'}</span></span></button>`;
 const quest=`<button class="card mt" data-a="quest" style="width:100%;text-align:left;display:block"><div class="row">${ic('target')}<b class="grow">Friend quest: Pancake Pals</b><span class="xs mute">${st.questPlus?4:3} of 5</span></div><div class="bar mt" style="margin-top:10px"><i style="width:${st.questPlus?80:60}%"></i></div><p class="sm mute" style="margin:8px 0 0">5 new airports together this month with Maya and Dev.</p></button>`;
 const following=()=>{const own=FL.filter(f=>f.fresh);const list=[...own,fl('f1'),fl('f2')];
  return list.map(post).join('')+`<div class="ms"><div class="row"><span class="badge">${ic('star')}</span><div class="grow"><b style="font-size:20px;font-family:var(--ff)">Jo T. flew solo!</b><br><span class="sm">First solo at Kestrel Field · Sunday</span></div></div><div class="row mt"><button class="btn ${st.cong?'on':'sun'} sm" data-a="congrats">${st.cong?ic('check')+' Congratulated':'Congratulate'}</button><button class="btn ghost sm" data-a="milestone" data-x="jo" style="background:rgba(255,255,255,.2);color:#fff;box-shadow:none">See the moment</button></div></div>`+[fl('f4'),fl('f5')].map(post).join('')+`<p class="pad mute sm" style="text-align:center;padding:20px">You're all caught up. Sample data, fictional airports.</p>`};
 const around=()=>{const h=st.me.home,a=AP[h];return `<div class="pad"><button class="card" data-a="airport" data-x="${h}" style="width:100%;text-align:left;display:block;padding:0;overflow:hidden"><div class="photo" style="aspect-ratio:2/1">${scene(a.sc)}<span class="lbl">${h} · ${a.n}</span></div><div style="padding:14px 16px" class="row"><div class="grow"><b>Your home field</b><br><span class="sm mute">${a.real?`Live weather and runways · sample pilots`:`${a.base} pilots based here · 1 event this weekend`}</span></div>${ic('chev')}</div></button>
 ${a.real?'':` <div class="card mt"><div class="row">${ic('cal')}<div class="grow"><b>Pancake fly-in</b><br><span class="sm mute">Saturday Dec 12 · 8 to 11 AM · ${a.n}</span></div></div><div class="row mt"><button class="btn ${st.rsvp.KXMP?'on':''} sm" data-a="rsvp" data-x="KXMP">${st.rsvp.KXMP?ic('check')+' Going':'RSVP'}</button><span class="avs">${['maya','dev','luis','rosa'].map(p=>av(p)).join('')}</span><span class="sm mute">+${st.rsvp.KXMP?15:14} going</span></div></div>`}
 <div class="sect"><h3>Landed this week</h3></div>${[['sam','Arrived from Nettle Lake','Tuesday'],['priya','Back from Dunmore Valley','Wednesday'],['luis','Pattern work','Thursday']].map(([p,t,d])=>`<button class="li" data-a="pilot" data-x="${p}">${av(p)}<span class="grow"><b>${PL[p].n}</b><small>${t} · ${d} · ${PL[p].plane}</small></span>${ic('chev')}</button>`).join('')}
 <div class="sect"><h3>Pilots based here</h3><button class="link" data-a="airport" data-x="${h}">See all</button></div><div class="avs">${['maya','dev','jo','priya','luis','rosa'].map(p=>`<button data-a="pilot" data-x="${p}">${av(p)}</button>`).join('')}<span class="av" style="--c:var(--card2);color:var(--ink)">+6</span></div><div style="height:30px"></div></div>`};
 return `<div class="top"><div class="logo"><span class="mk">${ic('plane')}</span>Waka Air</div>${streakPill()}<button class="ib ${st.notifSeen?'':'dot'}" data-a="notifs" aria-label="Notifications">${ic('bell')}</button></div>
 <div class="pad">${quiz}${quest}<div class="seg mt"><button class="${st.feed==='following'?'on':''}" data-a="feed" data-x="following">Following</button><button class="${st.feed==='around'?'on':''}" data-a="feed" data-x="around">Around ${AP[st.me.home].n}</button></div></div><div class="mt">${st.feed==='following'?following():around()}</div>`};

V.flight=({id})=>{const f=fl(id),mine=f.p==='me';
 return top('Flight',`<button class="ib" data-a="soon" data-x="Share flight as a Story" aria-label="Share">${ic('share')}</button>`)+
 `<div class="photo">${photo(f,f.stamp?`<span class="new">New stamp: ${f.stamp}</span>`:'')}</div>
 <div class="pad"><div class="row mt"><button data-a="${mine?'tab':'pilot'}" data-x="${mine?'me':f.p}">${av(f.p)}</button><div class="grow"><b>${who(f.p)}</b><br><span class="sm mute">${f.plane} · ${f.when}</span></div></div><p>${esc(f.cap)}</p></div>${reacts(f)}
 <div class="pad"><div class="grid2 mt"><div class="stat"><b>${f.h.toFixed(1)} h</b><span>In the air</span></div><div class="stat"><b>${f.land}</b><span>Landings</span></div><div class="stat"><b>${f.t[0]}</b><span>Takeoff</span></div><div class="stat"><b>${f.t[1]}</b><span>Landing</span></div></div>
 <div class="card mt"><div class="row">${ic('spark')}<div class="grow"><b>Captured automatically</b><br><span class="sm mute">Phone GPS, saved offline first. ${mine?'Already in your logbook.':''}</span></div></div>${mine?`<div class="row mt"><button class="btn ghost sm" data-a="fix" data-x="${f.id}">${ic('clock')}Fix times</button><button class="btn ghost sm" data-a="soon" data-x="Split or merge legs">Split or merge legs</button></div>`:''}</div>
 <div class="sect"><h3>Weather at takeoff</h3></div><div class="metar">${f.metar}</div>
 <div class="sect"><h3>Who sees this</h3></div>${mine?`<div class="seg">${['Public','Followers','Only me'].map(v=>`<button class="${f.pv===v?'on':''}" data-a="pv" data-x="${f.id}" data-y="${v}">${v}</button>`).join('')}</div><p class="xs mute">Followers only see flights after landing. Your home airport stays ${st.me.hide?'hidden':'visible'} on the track.</p>`:`<p class="sm mute row">${pvIcon(f.pv)} ${f.pv==='Public'?'Anyone on Waka Air':'Only Maya\'s followers'}. Posted after landing.</p>`}
 <div class="sect"><h3>Comments</h3></div>${f.cm.map(([p,t])=>`<div class="row" style="align-items:flex-start;margin-bottom:12px">${av(p)}<div class="card grow" style="padding:10px 14px"><b class="sm">${who(p)}</b><br>${esc(t)}</div></div>`).join('')||'<p class="mute sm">No comments yet. Be the first.</p>'}
 <form class="row" data-f="comment" data-x="${f.id}" style="margin:6px 0 30px"><input class="tx" name="t" placeholder="Say something nice" aria-label="Comment" autocomplete="off"><button class="btn sm" type="submit">Send</button></form></div>`};

V.pilot=({id})=>{const p=PL[id],fs=FL.filter(f=>f.p===id),ms={jo:['First solo'],maya:['First passenger','100 hours','Night rating'],dev:['First grass strip','Checkride passed'],kai:['Tailwheel endorsement','20 airports'],priya:['Commercial checkride','25 airports'],sam:['First cross-country'],luis:['First lesson'],rosa:['500 students signed off']}[id]||[];
 return top(p.n)+`<div class="pad" style="text-align:center">${av(id,'lg')}<h2 class="mt">${p.n}</h2><p class="mute" style="margin:4px 0">${p.cert} · ${p.plane}</p><p class="sm mute" style="margin:0">${p.home?ic('pin')+' Based at '+AP[p.home].n:ic('lock')+' Home airport hidden'}</p>
 <button class="btn ${st.follow[id]?'on':''} w mt" data-a="follow" data-x="${id}">${st.follow[id]?ic('check')+' Following':'Follow'}</button>
 <div class="grid2 mt"><div class="stat"><b>${p.flights}</b><span>Flights</span></div><div class="stat"><b>${p.stamps}</b><span>Passport stamps</span></div></div></div>
 <div class="pad"><div class="sect"><h3>Milestones</h3></div><div style="display:flex;flex-wrap:wrap;gap:8px">${ms.map(m=>`<span class="chip">${ic('star')}${m}</span>`).join('')}</div>
 <div class="sect"><h3>Flights</h3></div>${fs.length?`<div class="grid2">${fs.map(f=>`<button class="photo" style="border-radius:16px;aspect-ratio:1" data-a="flight" data-x="${f.id}">${photo(f)}</button>`).join('')}</div>`:'<p class="mute sm">No public flights yet.</p>'}<div style="height:30px"></div></div>`};

V.milestone=({id})=>{const p=id==='me'?{n:'You'}:PL[id];setTimeout(confetti,250);
 return `<div class="full celebrate"><button class="ib" data-a="back" style="position:absolute;top:calc(14px + max(var(--st),env(safe-area-inset-top)));left:16px;background:rgba(255,255,255,.2);color:#fff" aria-label="Close">${ic('x')}</button><div class="bigbadge">${ic('star')}</div><h1>${id==='me'?'You flew solo!':esc(p.n.split(' ')[0])+' flew solo!'}</h1><p style="font-size:18px;margin:0 0 6px">First solo at Kestrel Field. Three laps of the pattern, three good landings.</p><p class="sm" style="opacity:.85">Signed off by Rosa B., flight instructor</p>
 <div style="width:100%;margin-top:26px">${id==='me'?'':`<button class="btn sun w" data-a="congrats">${st.cong?ic('check')+' You congratulated Jo':'Congratulate Jo'}</button>`}<p class="sm" style="opacity:.85;margin-top:14px">${st.cong?'You, ':''}Maya, Dev, Rosa and ${st.cong?20:19} others cheered</p></div></div>`};

V.quiz=()=>{const Q=[
 {q:'What is the wind at Kestrel Field right now?',m:'KXMP 081755Z 27012G18KT 10SM SCT050 08/M02 A3011',o:['270° at 12 knots, gusting 18','120° at 27 knots','Calm, visibility 18 miles'],a:0,e:'27012G18KT means from 270 degrees at 12 knots, gusts to 18.'},
 {q:'Bramble Ridge is a soft grass strip. On takeoff you want to…',m:'',o:['Keep weight off the nosewheel','Hold the brakes at full power first','Keep the nose pinned down until 80 knots'],a:0,e:'Soft-field technique: keep the nosewheel light and get out of ground effect gently.'},
 {q:'Ceiling 2,500 ft, your personal minimum is 3,000 ft. Your streak is about to break. What do you do?',m:'',o:['Use a hangar day. The streak waits for you.','Go anyway, it\'s a short hop','Fly lower to stay under it'],a:0,e:'Exactly. Hangar days freeze the streak so weather never pushes you to fly.'}];
 const s=st.q,c=Q[s.i];if(!c)return '';
 return `<div class="full"><div class="row" style="padding:16px"><button class="ib" data-a="back" aria-label="Close quiz">${ic('x')}</button><div class="prog"><i style="width:${(s.i+(s.checked?1:0))/Q.length*100}%"></i></div><span class="pill">${ic('flame')}${st.streak}</span></div>
 <div class="scr pad"><h2 style="margin:6px 0 14px">${c.q}</h2>${c.m?`<div class="metar" style="margin-bottom:16px">${c.m}</div>`:''}${c.o.map((o,i)=>`<button class="opt ${s.checked?(i===c.a?'right':i===s.pick?'wrong':''):(s.pick===i?'on':'')}" data-a="qpick" data-x="${i}" ${s.checked?'disabled':''}>${esc(o)}</button>`).join('')}<p class="xs mute">Questions written and checked by a flight instructor.</p></div>
 ${s.checked?`<div class="fb ${s.pick===c.a?'good':'bad'}"><b style="font-size:18px">${s.pick===c.a?'Nice!':'Not quite.'}</b><p style="margin:4px 0 12px">${c.e}</p><button class="btn ${s.pick===c.a?'ok':'coral'} w" data-a="qnext" data-x="${Q.length}">Continue</button></div>`:`<div style="padding:16px"><button class="btn ok w" data-a="qcheck" data-x="${c.a}" ${s.pick===null?'disabled style="opacity:.5"':''}>Check</button></div>`}</div>`};

V.passport=()=>{const got=Object.entries(AP).filter(([,a])=>a.got),todo=Object.entries(AP).filter(([,a])=>!a.got).sort((a,b)=>a[1].nm-b[1].nm);
 const map=`<div class="map"><svg viewBox="0 0 380 280" role="img" aria-label="Map of airports around Kestrel Field, ${got.length} stamped"><rect width="380" height="280" fill="#EEF1E8"/><path d="M250 0C240 60 280 90 260 140S300 230 270 280H380V0Z" fill="#B5DCF7"/><ellipse cx="62" cy="70" rx="34" ry="16" fill="#B5DCF7"/><ellipse cx="336" cy="112" rx="18" ry="12" fill="#EEF1E8"/><path d="M0 200Q60 180 90 220T150 280H0Z" fill="#F1E6D0"/><path d="M150 0Q180 40 230 30L240 0Z" fill="#D3E8C8"/>
 ${Object.entries(AP).filter(([,a])=>!a.real).map(([c,a])=>`<g><circle cx="${a.x}" cy="${a.y}" r="${a.got?13:9}" fill="${a.got?a.c:'#fff'}" stroke="${a.got?'#fff':'#5A6B7E'}" stroke-width="3" ${a.got?'':'stroke-dasharray="3 3"'}/>${a.got?`<path d="M${a.x-5} ${a.y}l4 4 7-8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`:''}<text x="${a.x}" y="${a.y+(a.y>250?-18:28)}" text-anchor="middle" font-size="12" font-weight="800" fill="#152233" font-family="Inter,system-ui,sans-serif">${c}</text></g>`).join('')}</svg></div>`;
 const cols=[['grass','Grass strips'],['coast','Coastal fields'],['food','$100 hamburger'],['lake','Lakeside']].map(([k,l])=>{const all=Object.values(AP).filter(a=>a.kind===k),n=all.filter(a=>a.got).length;return `<div class="stat"><b>${n}/${all.length}</b><span>${l}</span></div>`}).join('');
 const stampsView=`${map}<div class="grid4 mt" style="grid-template-columns:repeat(2,minmax(0,1fr))">${cols}</div>
 <div class="sect"><h3>Next to collect nearby</h3></div>${todo.slice(0,3).map(([c,a])=>`<button class="li" data-a="airport" data-x="${c}"><span class="stamp no" style="width:48px;padding:0;font-size:11px">?</span><span class="grow"><b>${a.n}</b><small>${a.k} · ${a.nm} nm from home</small></span>${ic('chev')}</button>`).join('')}
 <div class="sect"><h3>Your stamps</h3></div><div class="stamps">${got.map(([c,a],i)=>`<button class="stamp ${st.justStamped===c?'slam':''}" style="--c:${a.c};--r:${[-8,6,-3,9,-6][i%5]}deg" data-a="airport" data-x="${c}">${c}<small>${a.n}<br>${a.got}</small></button>`).join('')}${todo.map(([c])=>`<button class="stamp no" data-a="airport" data-x="${c}">${c}<small>Not yet</small></button>`).join('')}</div><div style="height:30px"></div>`;
 const q=st.apQ||'';const list=Object.entries(AP).filter(([c,a])=>(c+a.n+a.k).toLowerCase().includes(q.toLowerCase())).sort((a,b)=>a[1].nm-b[1].nm);
 const Q=q.trim().toUpperCase(),liveRow=/^[A-Z0-9]{3,4}$/.test(Q)&&!AP[Q]&&!list.length?`<button class="li" data-a="live" data-x="${Q}"><span class="code">${Q}</span><span class="grow"><b>Look up ${Q}</b><small>Live weather, runways and TFRs from FAA and NOAA</small></span>${ic('chev')}</button>`:'';
 const apView=`<input class="tx" data-i="apq" placeholder="Search, or type any real code like KSQL" value="${esc(q)}" aria-label="Search airports" autocapitalize="characters"><div class="mt">${liveRow}${list.map(([c,a])=>`<button class="li" data-a="airport" data-x="${c}"><span class="code">${c}</span><span class="grow"><b>${a.n}</b><small>${a.k} · ${a.nm?a.nm+' nm':'Your home field'} · ${a.base} pilots</small></span>${a.got?`<span class="tag Auto">Stamped</span>`:''}${ic('chev')}</button>`).join('')||(liveRow?'':'<p class="mute">No airports match. Type a real airport code, like KSQL, for live data.</p>')}</div>`;
 return `<div class="top big"><h2>Passport</h2>${streakPill()}</div><div class="pad"><div class="hero" style="display:flex;align-items:center;gap:14px"><div class="grow"><b style="font:800 34px var(--ff)">${got.length} stamps</b><br><span class="sm">${todo.length} more within 60 nm of ${AP[st.me.home].n}</span></div>${ic('pass','')}</div>
 <div class="seg mt"><button class="${st.pass==='stamps'?'on':''}" data-a="pass" data-x="stamps">Stamps</button><button class="${st.pass==='list'?'on':''}" data-a="pass" data-x="list">Airports</button></div><div class="mt">${st.pass==='stamps'?stampsView:apView}</div></div>`};

V.airport=({id})=>{if(AP[id]&&AP[id].real)return V.live({id});const a=AP[id],based=Object.entries(PL).filter(([,p])=>p.home===id).map(([k])=>k),ev={KXMP:['Pancake fly-in','Saturday Dec 12 · 8 to 11 AM'],KXNC:['Seafood Sunday','Sunday Dec 13 · lunch on the deck'],KXNB:['Grass strip clean-up','Saturday Dec 19 · bring gloves'],KXND:['Burger fly-out','Every Saturday · noon']}[id];
 const lw=FL.filter(f=>f.r.slice(1).includes(id)&&f.p!=='me').slice(0,3);
 return `<div style="position:relative"><div class="photo" style="aspect-ratio:16/10">${scene(a.sc)}</div><button class="ib" data-a="back" style="position:absolute;top:14px;left:16px" aria-label="Back">${ic('back')}</button></div>
 <div class="pad"><div class="row mt"><div class="grow"><span class="code">${id}</span><h1 style="margin-top:6px">${a.n}</h1><p class="mute" style="margin:4px 0 0">${a.k} · ${a.nm?a.nm+' nm from home':'Your home field'}</p></div>${a.got?`<span class="stamp" style="--c:${a.c};--r:-8deg;width:76px;font-size:13px">${id}<small>${a.got}</small></span>`:`<span class="stamp no" style="width:76px;font-size:12px">Stamp<small>not yet</small></span>`}</div>
 <div class="row mt"><button class="btn ${st.apFollow[id]?'on':''} sm" data-a="apfollow" data-x="${id}">${st.apFollow[id]?ic('check')+' Following':'Follow airport'}</button><button class="btn dark sm" data-a="soon" data-x="Plan a flight here">${ic('plane')}Plan a flight here</button></div>
 ${ev?`<div class="card mt"><div class="row">${ic('cal')}<div class="grow"><b>${ev[0]}</b><br><span class="sm mute">${ev[1]}</span></div><button class="btn ${st.rsvp[id]?'on':''} sm" data-a="rsvp" data-x="${id}">${st.rsvp[id]?ic('check')+' Going':'RSVP'}</button></div></div>`:''}
 <div class="sect"><h3>Pilots based here</h3><span class="sm mute">${a.base} pilots</span></div><div class="avs">${based.map(p=>`<button data-a="pilot" data-x="${p}">${av(p)}</button>`).join('')}<span class="av" style="--c:var(--card2);color:var(--ink)">+${Math.max(a.base-based.length,0)}</span></div>
 <div class="sect"><h3>Landed this week</h3></div>${lw.map(f=>`<button class="li" data-a="flight" data-x="${f.id}">${av(f.p)}<span class="grow"><b>${PL[f.p].n}</b><small>From ${AP[f.r[0]].n} · ${f.when.split(' ')[0]}</small></span>${ic('chev')}</button>`).join('')||'<p class="mute sm">Nobody you follow yet. Be the first this week.</p>'}
 <div class="sect"><h3>Local tips</h3></div><div class="grid2">${Object.entries(TIPS).map(([k,[t,d]])=>`<div class="stat">${ic(k)}<b style="font-size:16px;margin-top:6px">${t}</b><span>${d}</span></div>`).join('')}</div><div style="height:30px"></div></div>`};

V.live=({id})=>{const d=st.live[id];
 if(!d){loadLive(id);return top(id)+`<div class="pad" style="text-align:center;padding-top:60px"><div class="radar" style="width:120px;height:120px">${ic('globe')}</div><p class="mute">Fetching live data for ${esc(id)}…</p></div>`}
 if(d.err)return top(id)+`<div class="pad"><div class="card mt"><b>Couldn't load ${esc(id)}</b><p class="sm mute" style="margin:6px 0 12px">${esc(d.err)}</p><button class="btn sm" data-a="relive" data-x="${esc(id)}">Try again</button></div></div>`;
 const a=d.a,w=d.w||{},cat=w.category,cc={VFR:'Auto',MVFR:'Imported',IFR:'Edited',LIFR:'Edited'}[cat]||'',tf=(d.t&&d.t.tfrs)||[];
 return `<div style="position:relative"><div class="photo" style="aspect-ratio:16/9">${scene(['golden','clouds','coast','grass','sunrise'][id.charCodeAt(1)%5])}<span class="lbl">Live · FAA and NOAA data</span></div><button class="ib" data-a="back" style="position:absolute;top:14px;left:16px" aria-label="Back">${ic('back')}</button></div>
 <div class="pad"><div class="row mt"><div class="grow"><span class="code">${esc(a.id)}</span><h1 style="margin-top:6px">${esc(apName(a.name).n)}</h1><p class="mute" style="margin:4px 0 0">${[apName(a.name).city,a.state,a.country].filter(Boolean).map(esc).join(', ')}</p></div>${AP[id]&&AP[id].real?`<span class="stamp" style="--c:#0B6BFF;--r:-8deg;width:76px;font-size:13px">${esc(id)}<small>Home</small></span>`:`<span class="stamp no" style="width:76px;font-size:12px">Stamp<small>not yet</small></span>`}</div>
 <div class="row mt">${st.me.home===id?'':`<button class="btn ghost sm" data-a="sethome" data-x="${esc(id)}">${ic('pin')}Make home</button>`}<button class="btn ${st.apFollow[id]?'on':''} sm" data-a="apfollow2" data-x="${esc(id)}">${st.apFollow[id]?ic('check')+' Following':'Follow airport'}</button><button class="btn dark sm" data-a="soon" data-x="Plan a flight here">${ic('plane')}Plan a flight here</button></div>
 <div class="grid2 mt"><div class="stat"><b>${a.elevFt!=null?a.elevFt.toLocaleString()+' ft':'—'}</b><span>Elevation</span></div><div class="stat"><b>${cat||'—'}</b><span>Flight category</span></div><div class="stat"><b>${a.runways.length||'—'}</b><span>Runway${a.runways.length===1?'':'s'}</span></div><div class="stat"><b>${a.tower?'Towered':'Non-towered'}</b><span>Airport</span></div></div>
 <div class="sect"><h3>Weather now</h3>${cat?`<span class="tag ${cc}">${cat}</span>`:''}</div><div class="metar">${esc(w.metar||'No current METAR for this airport.')}</div>
 ${w.taf?`<div class="sect"><h3>Forecast</h3></div><div class="metar">${esc(w.taf)}</div>`:''}
 ${a.runways.length?`<div class="sect"><h3>Runways</h3></div>${a.runways.map(r=>`<div class="li"><span class="code">${esc(r.id)}</span><span class="grow"><b>${r.size?esc(r.size.replace('x',' × '))+' ft':'Size not listed'}</b><small>${esc(r.surface||'Surface not listed')}</small></span></div>`).join('')}`:''}
 ${a.freqs.length?`<div class="sect"><h3>Frequencies</h3></div><div style="display:flex;flex-wrap:wrap;gap:8px">${a.freqs.map(f=>`<span class="chip">${esc(f.type)} <span class="mute">${esc(f.mhz)}</span></span>`).join('')}</div>`:''}
 ${a.state?`<div class="sect"><h3>Flight restrictions</h3></div><div class="card row" style="${tf.length?'background:var(--sunt);box-shadow:none':''}">${ic('shield')}<span class="grow"><b>${tf.length?tf.length+' active TFR'+(tf.length===1?'':'s')+' in '+esc(a.state):'No active TFRs in '+esc(a.state)}</b><br><span class="sm mute">From the FAA TFR list. Check the details before you fly.</span></span></div>${tf.slice(0,4).map(t=>`<a class="li" href="${esc(t.link)}" target="_blank" rel="noopener" style="color:inherit;text-decoration:none"><span class="grow"><b>${esc(t.type||'TFR')}</b><small>${esc(t.description||t.id)}</small></span>${ic('chev')}</a>`).join('')}`:''}
 <p class="xs mute mt2" style="text-align:center">${esc(w.note||'For reference only, not for flight planning.')}</p><div style="height:30px"></div></div>`};
const title=s=>String(s||'').toLowerCase().replace(/\b[a-z]/g,c=>c.toUpperCase()).replace(/\b(Afb|Ab|Intl|Rgnl|Muni|Fld|Arpt|Mem|Co)\b/g,m=>({Afb:'AFB',Ab:'AB',Intl:'International',Rgnl:'Regional',Muni:'Municipal',Fld:'Field',Arpt:'Airport',Mem:'Memorial',Co:'County'})[m]);
async function loadLive(id){if(st.live[id]!==undefined)return;st.live[id]=undefined;const busy=st.liveBusy||(st.liveBusy={});if(busy[id])return;busy[id]=1;
 try{const a=await getJ(`/api/airport/${id}`),wid=a.id||id,w=await getJ(`/api/weather?ids=${wid}`).catch(()=>null);
  const t=a.state?await getJ(`/api/tfr?state=${encodeURIComponent(a.state)}`).catch(()=>null):null;
  st.live[id]={a,w:w&&w.airports?{...w.airports[wid],note:w.note}:null,t}}catch(e){st.live[id]={err:e.message||'Network error'}}
 delete busy[id];const c=cur();if((c.v==='live'||c.v==='airport')&&c.id===id)render(true)}
async function getJ(u){const r=await fetch(u);let j={};try{j=await r.json()}catch(e){}if(!r.ok)throw new Error(j.error||'The data service is not answering right now.');return j}
const homeSearch=act=>`<form class="row" data-f="home" data-y="${act}"><input class="tx" name="code" value="${esc(st.homeQ||'')}" placeholder="Code or name, like SBA or Santa Barbara" aria-label="Home airport code or name" autocomplete="off" maxlength="60"><button class="btn sm" type="submit" ${st.homeBusy?'disabled style="opacity:.6"':''}>${st.homeBusy?'Finding…':'Find'}</button></form>${st.homeRes&&st.homeRes.act===act&&st.homeRes.list.length?`<div class="mt">${st.homeRes.list.map(a=>`<button class="li" data-a="pickhome" data-x="${esc(a.id)}" data-y="${act}"><span class="code">${esc(a.faa||a.id)}</span><span class="grow"><b>${esc(title(a.name))}</b><small>${esc([a.city,a.state].filter(Boolean).join(', '))}</small></span>${ic('chev')}</button>`).join('')}</div>`:''}`;
V.record=()=>`<div class="top big"><h2>Record</h2>${streakPill()}</div><div class="pad" style="text-align:center">
 <div class="radar" id="radar" aria-label="Auto-detect status">${ic('plane')}</div>
 <h2>Auto-detect is on</h2><p class="mute" style="margin:6px 0 16px">We start logging when you take off and post nothing until you land. Fly the plane, we've got the log.</p>
 <button class="btn coral w" data-a="takeoff">${ic('plane')}Start flight manually</button></div>
 <div class="pad mt2"><div class="card"><div class="row">${ic('shield')}<div class="grow" style="text-align:left"><b>Safety contact</b><br><span class="sm mute">Text Jamie at takeoff and landing, with a live link only they can open.</span></div><button class="toggle ${st.contact?'on':''}" data-a="contact" aria-label="Safety contact texts"></button></div></div>
 <div class="card mt"><div class="row">${ic('users')}<div class="grow"><b>Followers see it after you land</b><br><span class="sm mute">Live position goes only to friends you pick.</span></div></div></div>
 <div class="card mt"><div class="row">${ic('dl')}<div class="grow"><b>Works offline</b><br><span class="sm mute">Saved on your phone first, synced later.</span></div></div></div><div style="height:30px"></div></div>`;

V.fly=()=>`<div class="full fly"><div style="padding:20px 20px 0;text-align:center"><span class="chip" style="background:rgba(255,255,255,.12);color:#fff">${ic('spark')}Recording · saved on phone</span><div class="timer" id="timer">0:00</div><p style="opacity:.75;margin:6px 0">Kestrel Field → Cobalt Bay</p></div>
 <div style="flex:1;position:relative;margin:10px 20px;border-radius:24px;overflow:hidden;background:#12283f"><svg viewBox="0 0 300 300" style="position:absolute;inset:0;width:100%;height:100%" aria-hidden="true"><path d="M190 0C180 80 230 120 210 170S240 260 220 300H300V0Z" fill="#163b5c"/><path id="trk" d="M60 240C110 200 150 160 240 120" fill="none" stroke="#F59E0B" stroke-width="4" stroke-linecap="round" stroke-dasharray="300" stroke-dashoffset="300"/><circle cx="60" cy="240" r="7" fill="#F04438"/><circle cx="240" cy="120" r="7" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="3 3"/><text x="60" y="266" fill="#fff" font-size="12" text-anchor="middle" font-weight="800">KXMP</text><text x="240" y="106" fill="#fff" font-size="12" text-anchor="middle" font-weight="800">KXNC</text></svg></div>
 <p style="text-align:center;opacity:.75;margin:0 20px 12px" class="sm">${st.contact?'Jamie was texted at takeoff. ':''}Nobody else sees this until you land.</p>
 <div style="padding:0 20px calc(22px + env(safe-area-inset-bottom))"><button class="btn coral w" data-a="land">End flight now</button></div></div>`;

V.landed=()=>{const L=st.landed,f={sc:L.sc,pts:[[60,215],[330,140]],r:['KXMP','KXNC']};
 return `<div class="full"><div class="scr"><div style="text-align:center;padding:24px 20px 8px"><div class="bigbadge" style="width:96px;height:96px;margin:0 auto;background:var(--ok);color:#fff">${ic('check')}</div><h1 style="margin-top:14px">Landed at Cobalt Bay!</h1><p class="mute" style="margin:6px 0 0">1.6 h · 2 landings · saved to your logbook${st.contact?' · Jamie was texted':''}</p></div>
 <div class="pad"><h3 class="mt">Your flight post is ready</h3><div class="photo mt" style="border-radius:20px">${photo(f)}</div>
 <p class="sm b mt">Pick a photo from today</p><div class="thumbs">${['coast','clouds','golden'].map(s=>`<button class="${L.sc===s?'on':''}" data-a="pickph" data-x="${s}" aria-label="Photo">${scene(s)}</button>`).join('')}</div>
 <p class="sm b mt">Caption</p><input class="tx" data-i="cap" value="${esc(L.cap)}" aria-label="Caption">
 <p class="sm b mt">Who sees it</p><div class="seg">${['Public','Followers','Only me'].map(v=>`<button class="${L.pv===v?'on':''}" data-a="lpv" data-x="${v}">${v}</button>`).join('')}</div>
 <div style="display:grid;gap:12px;margin:20px 0 24px"><button class="btn w" data-a="postflight">Post flight</button><button class="btn ghost w" data-a="soon" data-x="Share flight to Instagram or TikTok">${ic('share')}Share as a Story</button><button class="link" data-a="keep" style="justify-content:center;width:100%">Keep it in my logbook only</button></div></div></div></div>`};

V.stamped=()=>{const a=AP.KXNC;setTimeout(confetti,350);
 return `<div class="full celebrate"><p class="b" style="opacity:.9;margin:0">New passport stamp</p><span class="stamp slam" style="--c:#fff;--r:-10deg;width:170px;font-size:30px;margin:18px auto;border-width:7px">KXNC<small style="font-size:14px">Cobalt Bay<br>Dec 8</small></span><h1 style="margin-top:4px">Cobalt Bay collected!</h1><p style="margin:0 0 4px">That's ${Object.values(AP).filter(x=>x.got).length} stamps. Coastal fields: 1 of 2.</p>
 <div class="card" style="background:rgba(255,255,255,.16);color:#fff;margin:18px 0;display:flex;align-items:center;gap:12px;text-align:left;width:100%"><span class="pill" style="height:48px;font-size:20px">${ic('flame')}${st.streak}</span><span><b>Week ${st.streak} streak is safe</b><br><span class="sm">Next week, any flight, sim session, lesson or quiz counts.</span></span></div>
 <button class="btn sun w" data-a="seepost">${st.landed.kept?'See it in your logbook':'See your post'}</button></div>`};

V.logbook=()=>{const mine=FL.filter(f=>f.p==='me'),tot=86.4+mine.filter(f=>f.fresh).reduce((s,f)=>s+f.h,0);
 return `<div class="top big"><h2>Logbook</h2><button class="btn ghost sm" data-a="export">${ic('share')}Export</button></div><div class="pad">
 <div class="card row" style="background:var(--okt);box-shadow:none">${ic('spark')}<span class="grow sm"><b>Fills itself after every flight.</b> Works offline. Fix anything later.</span></div>
 <div class="grid2 mt"><div class="stat"><b>${tot.toFixed(1)}</b><span>Total hours</span></div><div class="stat"><b>${(41.2+mine.filter(f=>f.fresh).reduce((s,f)=>s+f.h,0)).toFixed(1)}</b><span>Pilot in command</span></div><div class="stat"><b>3.1</b><span>Night</span></div><div class="stat"><b>${214+mine.filter(f=>f.fresh).reduce((s,f)=>s+f.land,0)}</b><span>Landings</span></div></div>
 <div class="card mt"><b>Last 90 days</b><div class="row mt" style="margin-top:10px;flex-wrap:wrap;gap:8px"><span class="chip" style="background:light-dark(#DFF5EA,#143326);color:var(--ok2)">${ic('check')}Day passengers: current</span><span class="chip" style="background:light-dark(#FFF0D3,#3a2f10);color:var(--sun2)">Night: 2 of 3 landings</span></div></div>
 <button class="card mt row" data-a="import" style="width:100%;text-align:left">${ic('dl')}<span class="grow"><b>Bring your hours with you</b><br><span class="sm mute">Import from ForeFlight, Garmin Pilot or a CSV file</span></span>${ic('chev')}</button>
 <div class="sect"><h3>Flights</h3><span class="xs mute">Tap one to open it</span></div>
 ${mine.map(f=>`<button class="li" data-a="flight" data-x="${f.id}"><span class="grow"><b>${f.r.join(' → ')}</b><small>${f.when} · ${f.plane} · ${f.land} ldg</small></span><span class="tag ${f.src}">${f.src}</span><b style="width:44px;text-align:right">${f.h.toFixed(1)}</b>${ic('chev')}</button>`).join('')}<div style="height:30px"></div></div>`};

V.me=()=>{const m=st.me,stamps=Object.values(AP).filter(a=>a.got).length;
 return `<div class="top big"><h2>You</h2>${streakPill()}</div><div class="pad" style="text-align:center">${av('me','lg')}<h2 class="mt">${esc(m.name)}</h2><p class="mute" style="margin:4px 0">Private pilot · ${esc(m.plane)}</p><p class="sm mute" style="margin:0">${m.hide?ic('lock')+' Home airport hidden from others':ic('pin')+' Based at '+AP[m.home].n}</p>
 <div class="grid4 mt" style="grid-template-columns:repeat(3,minmax(0,1fr))"><div class="stat"><b>${FL.filter(f=>f.p==='me').length+38}</b><span>Flights</span></div><button class="stat" data-a="tab" data-x="passport"><b>${stamps}</b><span>Stamps</span></button><button class="stat" data-a="streak"><b>${st.streak}</b><span>Week streak</span></button></div></div>
 <div class="pad"><button class="wrapcard mt" data-a="wrapped">${scene('dusk')}<span class="in"><span class="xs b" style="opacity:.85">Ready to watch</span><b style="font:700 24px/1.15 var(--ff);letter-spacing:-.02em">Your November Wrapped</b><span class="sm" style="opacity:.9">6 flights, 3 new airports, 2 sunrises</span></span></button>
 <div class="grid2 mt"><button class="card" data-a="quest" style="text-align:left">${ic('target')}<br><b>Friend quest</b><br><span class="sm mute">Pancake Pals · ${st.questPlus?4:3} of 5</span></button><button class="card" data-a="season" style="text-align:left">${ic('trophy')}<br><b>Club season</b><br><span class="sm mute">Kestrel Flying Club · 3rd</span></button></div>
 <div class="sect"><h3>Milestones</h3></div><div style="display:flex;flex-wrap:wrap;gap:8px"><button class="chip" data-a="milestone" data-x="me">${ic('star')}First solo</button><span class="chip">${ic('star')}Checkride passed</span><span class="chip">${ic('star')}First passenger</span><span class="chip">${ic('star')}First grass strip</span><span class="chip" style="opacity:.55">${ic('lock')}First night cross-country</span></div>
 <div class="sect"><h3>Home airport</h3></div><button class="card row" data-a="homesheet" style="width:100%;text-align:left">${ic('pin')}<span class="grow"><b>${esc(AP[m.home].n)} <span class="code">${m.home}</span></b><br><span class="sm mute">${AP[m.home].real?'Live weather and runways from FAA and NOAA':'Sample field. Tap to set your real airport'}</span></span>${ic('chev')}</button>
 <div class="sect"><h3>Privacy</h3></div><div class="card">
 ${[['hide','Hide my home airport','Tracks start and end in a nearby area instead'],['live','Share live position with chosen friends','Only while flying, only people you pick'],['hideGames','Hide streaks and badges','For when you just want the log']].map(([k,t,d])=>`<div class="row" style="padding:8px 0"><div class="grow" style="line-height:1.3"><b>${t}</b><br><span class="sm mute">${d}</span></div><button class="toggle ${m[k]?'on':''}" data-a="metog" data-x="${k}" aria-label="${t}"></button></div>`).join('')}</div>
 <button class="card mt row" data-a="soon" data-x="Verify pilot certificate" style="width:100%;text-align:left">${ic('shield')}<span class="grow"><b>Verify your certificate</b><br><span class="sm mute">Optional. Adds a small check to your profile.</span></span>${ic('chev')}</button>
 <div class="sect"><h3>For this prototype</h3></div><div class="card"><p class="sm" style="margin:0 0 8px"><b>Coming soon taps.</b> Every not-yet-built button asks "would you use this?" and counts the answer here, on this phone.</p>${Object.keys(st.interest).length?Object.entries(st.interest).map(([k,v])=>`<div class="row sm" style="padding:4px 0"><span class="grow">${esc(k)}</span><b>${v.y} yes · ${v.n} no</b></div>`).join(''):'<p class="sm mute" style="margin:0">No taps yet.</p>'}
 <p class="xs mute">Tip: on Record, press and hold the radar circle to simulate an automatic takeoff.</p><button class="btn ghost sm" data-a="restart">Restart from the welcome screens</button></div><div style="height:30px"></div></div>`};

V.quest=()=>top('Friend quest')+`<div class="pad"><div class="hero"><b style="font:800 26px var(--ff)">Pancake Pals</b><p class="sm" style="margin:4px 0 12px">Visit 5 new airports together in December. Any of you landing somewhere new counts for the team.</p><div class="bar" style="background:rgba(255,255,255,.25)"><i style="width:${st.questPlus?80:60}%;background:var(--sun)"></i></div><p class="b" style="margin:8px 0 0">${st.questPlus?4:3} of 5 airports · 23 days left</p></div>
 <div class="sect"><h3>Team</h3></div>${[['me','You',st.questPlus?'Dunmore Valley, Cobalt Bay':'Dunmore Valley'],['maya','Maya R.','Cobalt Bay'],['dev','Dev K.','Bramble Ridge']].map(([p,n,t])=>`<div class="li">${av(p)}<span class="grow"><b>${n}</b><small>${t}</small></span></div>`).join('')}
 <p class="sm mute mt">Quests count places and events, never hours or speed.</p><button class="btn w mt" data-a="soon" data-x="Invite friends to a quest">Invite a friend</button></div>`;

V.season=()=>{const rows=[['priya',9,'2 new airports, 2 first-time passengers'],['maya',7,'2 new airports, pancake fly-in'],['me',st.questPlus?6:5,st.questPlus?'2 new airports, quiz streak':'1 new airport, quiz streak'],['dev',4,'1 new airport, grass clean-up'],['luis',3,'First lesson, ground school']].sort((a,b)=>b[1]-a[1]);
 return top('Club season')+`<div class="pad"><div class="card" style="background:var(--sunt);box-shadow:none"><b style="font:800 24px var(--ff)">Kestrel Flying Club</b><br><b>December season</b><p class="sm" style="margin:6px 0 0">Points for exploring and sharing flying: new airports, first-time passengers, fly-ins, lessons. Never hours, speed or altitude.</p></div>
 <div class="mt">${rows.map(([p,pts,d],i)=>`<div class="li"><b style="width:22px;font-family:var(--ff);font-size:20px">${i+1}</b>${av(p)}<span class="grow"><b>${who(p)}</b><small>${d}</small></span><span class="chip">${pts} pts</span></div>`).join('')}</div>
 <p class="sm mute mt">Season ends Dec 31. Everyone who takes part gets the winter badge.</p></div>`};

V.wrapped=()=>{const S=[
 ['#0A0F1C','Your November<br>in the air','A month of flying with friends. Tap to keep going.',''],
 ['#0B4FCC','6','flights','9.4 hours of smiling at the windscreen'],
 ['#05603A','3','new airports','Bramble Ridge, Dunmore Valley and Nettle Lake went in your passport'],
 ['#7A2E0E','2','sunrise flights','Your favourite time to fly: before breakfast'],
 ['#0E4F5C','Maya R.','top flying buddy','4 reactions back and forth, 1 shared quest'],
 ['#111113','Cessna 172','favourite ride','Club plane, 5 of 6 flights']];
 const i=st.story,s=S[i];
 return `<div class="full story" style="background:radial-gradient(90% 60% at 50% 35%,rgba(255,255,255,.14),transparent 70%),${s[0]}"><div class="sbars">${S.map((_,j)=>`<i class="${j<=i?'on':''}"></i>`).join('')}</div><div class="row" style="padding:8px 14px"><span class="b grow">Flight Wrapped</span><button class="ib" data-a="back" style="background:rgba(255,255,255,.2);color:#fff" aria-label="Close">${ic('x')}</button></div>
 <button class="slide" data-a="story" style="color:#fff" aria-label="Next">${i===0?`<h1 style="font-size:46px">${s[1]}</h1><p style="font-size:18px">${s[2]}</p>`:`<div class="huge" style="${s[1].length>4?'font-size:clamp(44px,13vw,64px)':''}">${s[1]}</div><h2>${s[2]}</h2><p style="font-size:18px;opacity:.9">${s[3]}</p>`}</button>
 <div style="padding:0 20px calc(22px + env(safe-area-inset-bottom))">${i===S.length-1?`<button class="btn sun w" data-a="soon" data-x="Share Flight Wrapped">${ic('share')}Share my Wrapped</button>`:`<p class="sm" style="text-align:center;opacity:.8">Tap for next · no speed or altitude stats, ever</p>`}</div></div>`};

/* onboarding */
V.onb=()=>{const o=st.onb,steps=3;
 if(o.step===0)return `<div class="full celebrate" style="justify-content:flex-start;padding-top:calc(30px + max(var(--st),env(safe-area-inset-top)))"><div class="photo" style="border-radius:28px;aspect-ratio:1;max-width:280px;box-shadow:0 20px 40px rgba(0,0,0,.25)">${scene('sunrise')}${route({pts:[[70,200],[320,110]]})}</div><h1 style="font-size:38px;margin-top:26px">Every flight is a story.</h1><p style="font-size:18px;margin:0 0 20px">Waka Air logs it for you, turns it into a post and stamps your passport.</p>
 <label class="sm b" for="nm" style="align-self:flex-start">What should we call you?</label><input class="tx" id="nm" data-i="nm" value="${esc(o.name)}" style="margin:6px 0 16px;color:var(--ink)"><button class="btn sun w" data-a="onext">Let's go</button><button class="link" data-a="oskip" style="color:#fff;margin-top:6px">Skip setup</button></div>`;
 const head=`<div class="row" style="padding:16px"><button class="ib" data-a="oback" aria-label="Back">${ic('back')}</button><div class="prog"><i style="width:${o.step/steps*100}%"></i></div></div>`;
 let body='';
 if(o.step===1)body=`<h1>Where's home?</h1><p class="mute">Type your real home airport code, or pick a sample field. You can hide it from your profile.</p>${homeSearch('ohomeset')}<p class="xs b mute" style="margin:18px 0 8px;letter-spacing:.04em">${Object.values(AP).some(a=>a.real)?'YOUR AIRPORT AND SAMPLE FIELDS':'SAMPLE FIELDS'}</p>${[...Object.entries(AP).filter(([,a])=>a.real),...Object.entries(AP).filter(([,a])=>!a.real).slice(0,5)].map(([c,a])=>`<button class="pick ${o.home===c?'on':''}" data-a="ohome" data-x="${c}"><span class="code">${c}</span><span class="grow"><b>${a.n}</b><br><span class="sm mute">${a.real?esc(a.k)+' · live weather':a.k+' · '+a.base+' pilots'}</span></span>${o.home===c?ic('check'):''}</button>`).join('')}<div class="row card"><span class="grow"><b>Hide it from others</b><br><span class="sm mute">Tracks start and end nearby instead</span></span><button class="toggle ${o.hide?'on':''}" data-a="ohide" aria-label="Hide home airport"></button></div>`;
 if(o.step===2)body=`<h1>What do you fly?</h1><p class="mute">We'll put it on your posts. Change it any time.</p>${['Cessna 172','Piper PA-28','Cirrus SR20','Cessna 152','Citabria','Mostly the sim for now'].map(p=>`<button class="pick ${o.plane===p?'on':''}" data-a="oplane" data-x="${p}">${ic(p.includes('sim')?'sim':'plane')}<span class="grow b">${p}</span>${o.plane===p?ic('check'):''}</button>`).join('')}`;
 if(o.step===3)body=`<h1>Follow pilots you know</h1><p class="mute">People flying from ${AP[o.home].n} and nearby.</p>${['maya','dev','jo','priya','kai','rosa'].map(p=>`<div class="pick" style="border-color:var(--line)">${av(p)}<span class="grow"><b>${PL[p].n}</b><br><span class="sm mute">${PL[p].cert}</span></span><button class="btn ${st.follow[p]?'on':''} sm" data-a="follow" data-x="${p}">${st.follow[p]?'Following':'Follow'}</button></div>`).join('')}`;
 return `<div class="full">${head}<div class="scr pad">${body}</div><div style="padding:14px 16px calc(18px + env(safe-area-inset-bottom))"><button class="btn ok w" data-a="onext">${o.step===3?'Start flying':'Continue'}</button></div></div>`};

/* ---------- sheets ---------- */
let sheetOpen=null;
function sheet(html){closeSheet();const v=document.createElement('div');v.className='veil';v.innerHTML=`<div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>${html}</div>`;v.addEventListener('click',e=>{if(e.target===v)closeSheet()});$('phone').appendChild(v);sheetOpen=v}
function closeSheet(){if(sheetOpen){sheetOpen.remove();sheetOpen=null}}
function toast(t){document.querySelectorAll('.toast').forEach(x=>x.remove());const d=document.createElement('div');d.className='toast';d.textContent=t;$('phone').appendChild(d);setTimeout(()=>d.remove(),2200)}
const $=id=>document.getElementById(id);
const S={
soon:x=>`<div style="text-align:center"><div class="bigbadge" style="width:84px;height:84px;margin:0 auto;animation:none">${ic('spark')}</div><h2 class="mt">Coming soon</h2><p class="mute"><b>${esc(x)}</b> isn't built yet. Would you use it?</p><div style="display:grid;gap:12px"><button class="btn ok w" data-a="vote" data-x="${esc(x)}" data-y="y">Yes, I'd use it</button><button class="btn ghost w" data-a="vote" data-x="${esc(x)}" data-y="n">Not for me</button></div></div>`,
streak:()=>{const wk=['done','done','frozen','done','done','done'];return `<div style="text-align:center"><span class="pill" style="height:64px;font-size:30px;padding:0 20px">${ic('flame')}${st.streak}</span><h2 class="mt">${st.streak}-week streak</h2><p class="mute" style="margin:6px 0 14px">Any aviation activity once a week keeps it going. It never asks you to fly.</p>
 <div class="row" style="justify-content:center;gap:8px">${wk.map(w=>`<span class="av" style="width:34px;height:34px;--c:${w==='frozen'?'#0B6BFF':'#F59E0B'}">${ic(w==='frozen'?'hangar':'check')}</span>`).join('')}<span class="av" style="width:34px;height:34px;--c:${st.week==='open'?'var(--card2)':st.week==='frozen'?'#0B6BFF':'#12B76A'};color:var(--ink)">${st.week==='open'?'?':ic(st.week==='frozen'?'hangar':'check')}</span></div>
 <p class="b mt">This week: ${st.week==='open'?'pick any one':st.week==='frozen'?'hangar day, streak frozen':'done, streak safe'}</p></div>
 ${st.week==='open'?[['plane','Go flying','Any flight counts','tab','record'],['bulb','Daily quiz','One minute','quiz',''],['sim','Log a sim session','Home sim or a club simulator','act','sim session'],['study','Log a ground lesson','Ground school, video course, a chat with your instructor','act','ground lesson'],['pin','Visit an airport','Check in at the field, plane or no plane','act','airport visit']].map(([i,t,d,a,x])=>`<button class="li" data-a="${a==='act'?'logact':a}" data-x="${x}">${ic(i)}<span class="grow"><b>${t}</b><small>${d}</small></span>${ic('chev')}</button>`).join(''):''}
 <div class="card mt row">${ic('hangar')}<span class="grow"><b>${st.hangar} hangar day${st.hangar===1?'':'s'} saved</b><br><span class="sm mute">Bad weather or a week off? Freeze the streak. You earn one every 4 weeks.</span></span></div>
 ${st.week==='open'&&st.hangar?`<button class="btn w mt" data-a="freeze">Use a hangar day this week</button>`:''}`},
notifs:()=>`<h2>Activity</h2>${[['maya','Maya reacted Greaser to your Dunmore Valley flight','flight','m1'],['dev','Dev landed at Bramble Ridge. Quest: 3 of 5!','quest',''],['rosa','Pancake fly-in at Kestrel Field on Saturday. 14 going','airport','KXMP'],['jo','Jo flew solo! Send a congrats','milestone','jo']].map(([p,t,a,x])=>`<button class="li" data-a="${a}" data-x="${x}">${av(p)}<span class="grow">${t}</span>${ic('chev')}</button>`).join('')}`,
fix:id=>{const f=fl(id);st.fixT=st.fixT||{a:0,b:0};return `<h2>Fix times</h2><p class="mute">Auto-capture got it close. Nudge takeoff or landing if needed.</p>${[['a','Takeoff',f.t[0]],['b','Landing',f.t[1]]].map(([k,l,t])=>`<div class="row card mt"><span class="grow"><b>${l}</b><br><span class="sm mute">Captured ${t}</span></span><button class="ib" data-a="fixs" data-x="${k}" data-y="-1" aria-label="Earlier">−</button><b style="width:62px;text-align:center">${st.fixT[k]>0?'+':''}${st.fixT[k]} min</b><button class="ib" data-a="fixs" data-x="${k}" data-y="1" aria-label="Later">+</button></div>`).join('')}<button class="btn w mt2" data-a="fixsave" data-x="${id}">Save</button>`},
exp:()=>{const csv='Date,From,To,Aircraft,Hours,Landings,Source\n'+FL.filter(f=>f.p==='me').map(f=>[f.when,f.r[0],f.r[f.r.length-1],f.plane,f.h.toFixed(1),f.land,f.src].join(',')).join('\n');return `<h2>Export your logbook</h2><p class="mute">Your data is yours. Export any time.</p><textarea class="tx" id="csv" rows="6" readonly style="font:13px/1.4 ui-monospace,monospace">${esc(csv)}</textarea><div style="display:grid;gap:12px;margin-top:14px"><button class="btn w" data-a="copycsv">Copy as CSV</button><button class="btn ghost w" data-a="soon" data-x="Export to LogTen">Send to LogTen</button></div>`},
home:()=>`<h2>Your home airport</h2><p class="mute">Type its code or name. Waka Air pulls the name, runways and live weather from FAA and NOAA.</p>${homeSearch('sethome')}<p class="xs mute mt">The pilots and flights around you are still sample data for now.</p>`,
imp:()=>`<h2>Bring your hours with you</h2><p class="mute">Your totals and past flights, in a couple of taps.</p>${['ForeFlight','Garmin Pilot','A CSV file','A paper logbook photo'].map(x=>`<button class="li" data-a="soon" data-x="Import from ${x}">${ic('dl')}<span class="grow b">${x}</span>${ic('chev')}</button>`).join('')}`};

/* ---------- render ---------- */
const TABS=[['home','home','Home'],['passport','pass','Passport'],['record','plane','Record'],['logbook','book','Logbook'],['me','user','You']];
let flyTimer=null;
function render(keep){const c=cur(),scr=$('scr'),y=scr.scrollTop;const lt=['milestone','wrapped','fly','stamped'].includes(c.v)||(!st.onboarded&&st.onb.step===0);$('sbar').classList.toggle('lt',lt);$('hbar').classList.toggle('lt',lt);
 if(!st.onboarded){scr.innerHTML=V.onb();$('tabs').style.display='none';return}
 const full=['quiz','milestone','wrapped','fly','landed','stamped'].includes(c.v);
 scr.innerHTML=V[c.v](c);$('tabs').style.display=full?'none':'flex';
 const root=st.stack[0].v;$('tabs').innerHTML=TABS.map(([v,i,l])=>`<button class="${v==='record'?'rec':''} ${root===v&&v!=='record'?'on':''}" data-a="tab" data-x="${v}" aria-label="${l}">${ic(i)}${v==='record'?'':l}</button>`).join('');
 scr.scrollTop=keep?y:0;
 if(c.v==='record')bindRadar();
 if(c.v==='fly')startFly();
 try{history.replaceState(null,'',['home','passport','record','logbook','me'].includes(c.v)&&st.stack.length===1?'#'+c.v:location.pathname)}catch(e){}}
function go(v,p={}){closeSheet();st.stack.push({v,...p});render()}
function back(){closeSheet();if(st.stack.length>1)st.stack.pop();if(cur().v==='fly')st.stack.pop();render()}
function tab(v){closeSheet();st.stack=[{v}];render()}
function bindRadar(){const r=$('radar');let t;const s=()=>{t=setTimeout(takeoff,800)},e=()=>clearTimeout(t);r.addEventListener('pointerdown',s);['pointerup','pointerleave','pointercancel'].forEach(x=>r.addEventListener(x,e));r.addEventListener('contextmenu',x=>x.preventDefault())}
function takeoff(){st.stack=[{v:'record'},{v:'fly'}];render()}
function startFly(){clearInterval(flyTimer);let s=0;const t=$('trk');flyTimer=setInterval(()=>{s++;const el=$('timer');if(!el){clearInterval(flyTimer);return}el.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');if(t)t.style.strokeDashoffset=Math.max(0,300-s*6)},1000/6)}
function markWeek(){if(st.week==='open'){st.week='done';st.streak++}}

/* ---------- confetti ---------- */
function confetti(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const c=$('cf'),r=c.getBoundingClientRect();c.width=r.width;c.height=r.height;const x=c.getContext('2d'),cols=['#F59E0B','#F04438','#12B76A','#0B6BFF','#6366F1','#fff'];
 const ps=Array.from({length:110},()=>({x:r.width/2,y:r.height*.35,vx:(Math.random()-.5)*12,vy:-Math.random()*12-3,s:Math.random()*7+4,c:cols[Math.random()*6|0],a:Math.random()*6,va:(Math.random()-.5)*.4}));let n=0;
 (function f(){x.clearRect(0,0,c.width,c.height);ps.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.35;p.vx*=.99;p.a+=p.va;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore()});if(++n<120)requestAnimationFrame(f);else x.clearRect(0,0,c.width,c.height)})()}

/* ---------- actions ---------- */
const A={
back,tab:x=>tab(x),
feed:x=>{st.feed=x;render(true)},pass:x=>{st.pass=x;render(true)},
flight:x=>go('flight',{id:x}),pilot:x=>go('pilot',{id:x}),airport:x=>go('airport',{id:x}),milestone:x=>go('milestone',{id:x}),
quest:()=>go('quest'),season:()=>go('season'),
wrapped:()=>{st.story=0;go('wrapped')},story:()=>{if(st.story<5){st.story++;render()}},
quiz:()=>{closeSheet();st.q={i:0,pick:null,checked:false};go('quiz')},
qpick:x=>{st.q.pick=+x;render(true)},
qcheck:x=>{if(st.q.pick===null)return;st.q.checked=true;render(true)},
qnext:x=>{st.q.i++;st.q.pick=null;st.q.checked=false;if(st.q.i>=+x){st.quizDone=true;markWeek();st.stack.pop();render();confetti();toast(`Streak safe! ${st.streak} weeks`)}else render()},
react:(x,y,el)=>{const k=x+y;st.r[k]=!st.r[k];render(true);if(st.r[k]){const b=document.querySelector(`[data-a=react][data-x="${x}"][data-y="${y}"]`);if(b){b.classList.add('pop');setTimeout(()=>b.classList.remove('pop'),180)}}},
congrats:()=>{st.cong=!st.cong;render(true);if(st.cong){confetti();toast('Jo will see your congrats')}},
follow:x=>{st.follow[x]=!st.follow[x];render(true)},
live:x=>go('live',{id:x}),relive:x=>{delete st.live[x];render(true)},apfollow2:x=>{st.apFollow[x]=!st.apFollow[x];render(true);toast(st.apFollow[x]?`Following ${x}`:'Unfollowed')},
apfollow:x=>{st.apFollow[x]=!st.apFollow[x];render(true);toast(st.apFollow[x]?`You'll see what's on at ${AP[x].n}`:'Unfollowed')},
rsvp:x=>{st.rsvp[x]=!st.rsvp[x];render(true);if(st.rsvp[x])toast("You're going! See you there")},
pv:(x,y)=>{fl(x).pv=y;render(true);toast(`Now visible to: ${y==='Only me'?'only you':y.toLowerCase()}`)},
notifs:()=>{st.notifSeen=true;render(true);sheet(S.notifs())},
streak:()=>sheet(S.streak()),
freeze:()=>{st.hangar--;st.week='frozen';closeSheet();render(true);toast('Hangar day used. Streak frozen')},
logact:x=>{markWeek();closeSheet();render(true);confetti();toast(`Logged a ${x}. Streak safe!`)},
soon:x=>sheet(S.soon(x)),
vote:(x,y)=>{const v=st.interest[x]||(st.interest[x]={y:0,n:0});v[y]++;save();closeSheet();if(cur().v==='me')render(true);toast('Thanks, noted')},
fix:x=>{st.fixT={a:0,b:0};sheet(S.fix(x))},
fixs:(x,y)=>{st.fixT[x]+=(+y)*5;const id=sheetOpen.querySelector('[data-a=fixsave]').dataset.x;sheet(S.fix(id))},
fixsave:x=>{const f=fl(x),d=(st.fixT.b-st.fixT.a)/60;f.h=Math.max(.1,Math.round((f.h+d)*10)/10);if(st.fixT.a||st.fixT.b)f.src='Edited';closeSheet();render(true);toast('Times saved. Logbook updated')},
export:()=>sheet(S.exp()),import:()=>sheet(S.imp()),
copycsv:()=>{const t=$('csv').value;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('Copied to clipboard'),()=>{$('csv').select();toast('Select all and copy')})},
contact:()=>{st.contact=!st.contact;render(true)},
takeoff,
land:()=>{clearInterval(flyTimer);st.landed={sc:'coast',cap:'First time at Cobalt Bay. That shoreline!',pv:'Followers'};st.stack=[{v:'record'},{v:'landed'}];render();confetti()},
pickph:x=>{st.landed.sc=x;render(true)},lpv:x=>{st.landed.pv=x;render(true)},
postflight:()=>finishFlight(false),keep:()=>finishFlight(true),
seepost:()=>{if(st.landed.kept){tab('logbook')}else{st.feed='following';tab('home')}},
metog:x=>{st.me[x]=!st.me[x];save();render(true)},
restart:()=>{st.onboarded=false;st.onb.step=0;save();st.stack=[{v:'home'}];render()},
onext:()=>{const o=st.onb;if(o.step===0){const n=($('nm')||{}).value;if(n&&n.trim())o.name=n.trim().slice(0,24)}if(o.step<3){o.step++;render()}else finishOnb()},
oback:()=>{st.onb.step=Math.max(0,st.onb.step-1);render()},oskip:()=>finishOnb(),
homesheet:()=>{st.homeRes=null;st.homeQ='';sheet(S.home())},
pickhome:(x,y)=>useHome(x,id=>{if(y==='sethome'&&sheetOpen)closeSheet();st.homeQ='';A[y](id)}),
sethome:x=>{const a=AP[x];if(!a)return;if(a.real)st.me.homeAp={id:x,n:a.n,city:a.city,state:a.state};st.me.home=x;save();closeSheet();st.feed='around';tab('home');toast(`Home is now ${a.n}`)},
ohomeset:x=>{st.onb.home=x;const a=AP[x];if(a.real)st.me.homeAp={id:x,n:a.n,city:a.city,state:a.state};render(true)},
ohome:x=>{st.onb.home=x;render(true)},ohide:()=>{st.onb.hide=!st.onb.hide;render(true)},oplane:x=>{st.onb.plane=x;render(true)}};
function finishOnb(){const o=st.onb,n=($('nm')||{}).value;if(o.step===0&&n&&n.trim())o.name=n.trim().slice(0,24);Object.assign(st.me,{name:o.name,home:o.home,hide:o.hide,plane:o.plane==='Mostly the sim for now'?'Cessna 172':o.plane});st.onboarded=true;save();st.stack=[{v:'home'}];render();confetti();toast(`Welcome aboard, ${o.name}!`)}
function finishFlight(kept){const L=st.landed;L.kept=kept;const f={id:'n'+Date.now(),p:'me',plane:st.me.plane,when:'Just now',r:['KXMP','KXNC'],h:1.6,land:2,sc:L.sc,cap:L.cap||'New flight',rx:[0,0,0],pv:kept?'Only me':L.pv,src:'Auto',pts:[[60,215],[330,140]],cm:[],t:['2:10 PM','3:46 PM'],metar:'KXMP 081410Z 25007KT 10SM FEW050 09/02 A3009',fresh:true,stamp:'Cobalt Bay'};
 FL.unshift(f);AP.KXNC.got='Dec 8';st.justStamped='KXNC';st.questPlus=true;markWeek();st.stack=[{v:'record'},{v:'stamped'}];render()}

document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const f=A[b.dataset.a];if(f){e.preventDefault();f(b.dataset.x,b.dataset.y,b)}});
document.addEventListener('submit',e=>{const fm=e.target;e.preventDefault();if(fm.dataset.f==='home'){const act=fm.dataset.y;findHome(fm.code.value,id=>{if(act==='sethome'&&sheetOpen)closeSheet();st.homeQ='';A[act](id)},act);return}if(fm.dataset.f==='comment'){const t=fm.t.value.trim();if(!t)return;fl(fm.dataset.x).cm.push(['me',t]);render(true);toast('Comment posted')}});
document.addEventListener('input',e=>{const i=e.target.dataset.i;if(i==='apq'){st.apQ=e.target.value;const p=e.target.selectionStart;render(true);const n=document.querySelector('[data-i=apq]');n.focus();n.setSelectionRange(p,p)}if(i==='cap')st.landed.cap=e.target.value;if(i==='nm')st.onb.name=e.target.value});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(sheetOpen)closeSheet();else if(st.stack.length>1)back()}if(cur().v==='wrapped'&&e.key==='ArrowRight')A.story();if(cur().v==='wrapped'&&e.key==='ArrowLeft'&&st.story>0){st.story--;render()}});
const h=location.hash.slice(1);if(['home','passport','record','logbook','me'].includes(h)&&st.onboarded)st.stack=[{v:h}];
const fit=()=>document.documentElement.style.setProperty('--k',Math.min(1,(innerHeight-56)/852,(innerWidth-56)/393));addEventListener('resize',fit);fit();
render();

}
