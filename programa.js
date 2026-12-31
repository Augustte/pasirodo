if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
{
const NUORODA=location.origin+location.pathname;
const $=s=>document.querySelector(s),main=$('#main');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LYG={v:'Suaugusiam',d:'Su vaiku'};
// Ženklai: visi yra viename faile zenklai.svg, čia tik nuorodos į juos.
const zn=(n,c)=>`<svg viewBox="0 0 24 24" aria-hidden="true"${c?` color="${c}"`:''}><use href="#${n}"/></svg>`;
const TEMOS={Juokingiausi:'m-emoticon-lol',Išradimai:'m-lightbulb-on',Istorija:'m-castle',Gyvūnai:'m-paw',Kosmosas:'g-ringed-planet','Kaip tai veikia':'m-cog',Žodžiai:'m-chat',Šventės:'g-party-popper',Lietuva:'m-pine-tree',Kūnas:'m-stomach',Žemė:'m-earth',Maistas:'m-silverware-fork-knife'};
// Rašalas ant spalvoto fono: tamsus arba baltas, kad visada būtų aišku skaityti.
const rasalas=h=>{const v=[1,3,5].map(i=>{const x=parseInt(h.slice(i,i+2),16)/255;return x<=.03928?x/12.92:((x+.055)/1.055)**2.4});return .2126*v[0]+.7152*v[1]+.0722*v[2]<.24?'#fff':'#23201e'};
// Atsakymo raidės: žalia ir raudona, kurių atspalvis parinktas pagal fono šviesumą (įvertinta schemų spalvoms).
const ATSP={'#8CC4DE':['#0E4A2A','#7A120C'],'#E5A823':['#0E4A2A','#7A120C'],'#16324F':['#A6EDBE','#FFB9B0'],'#23201E':['#A6EDBE','#FFB9B0']};
const fon=h=>{const t=rasalas(h),[g,n]=ATSP[h.toUpperCase()]||(t==='#fff'?['#C9F7D6','#FFD3CC']:['#1B6B40','#B3261E']);return`--f:${h};--t:${t};--tb:${t==='#fff'?'#23201e':'#fff'};--gerai:${g};--blogai:${n}`};
const pranesk=s=>{const e=$('#pran');e.textContent=s;clearTimeout(pranesk.t);pranesk.t=setTimeout(()=>e.textContent='',2400)};
const store={get(k,d){try{return JSON.parse(localStorage.getItem('pasirodo-'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('pasirodo-'+k,JSON.stringify(v))}catch{}}};
let K=[],P={},S={},lyg=store.get('lygis','v'),spelioti=false,tema='',ieska='',kiek=24,sr=[],sri=0,zaid=null,Z={},db=null,as_=null,eile=null,ilga=0;
// Telefone kortelė yra vienas ištisinis slinkimas (schema, pavadinimas, tekstas), kompiuteryje schema kairėje, tekstas dešinėje.
const mq=matchMedia('(max-width:899px)'),tel=()=>mq.matches;
if(!LYG[lyg])lyg='v';
// matyta: šio rato kortelės, išvalomos, kai viskas perskaityta.
let matyta=new Set(store.get('matyta',[])),mano=new Set(store.get('mano',[]));
const pamatyk=id=>{if(!matyta.has(id)){matyta.add(id);store.set('matyta',[...matyta])}if(nauja(P[id])){PZ[id]=zyma(P[id]);store.set('perziureta',PZ)}};
// Matyta tampa tik tada, kai kortelė ekrane išbūna 2 sekundes: greitai prasukta lieka nematyta.
let lk=0,lkI='';const palauk=i=>{const id=sr[i].id;if(lkI===id&&lk)return;clearTimeout(lk);lkI=id;lk=setTimeout(function t(){lk=0;if(sri!==i||sr[i]?.id!==id||!$('.feed')||vert)return;if(document.hidden||$('dialog[open]')){lk=setTimeout(t,2000);return}pamatyk(id)},2000)};
// Peržiūrėta: kortelės id ir jos turinio žyma (zyma). Niekada neišvaloma. Jei tekstas ar schema pakeisti, žyma nebesutampa ir kortelė vėl nematyta. Filtras „Tik nematytos“ remiasi tik šituo.
// PRIES: kortelės, taisytos 2026-12-31 popiet, kai žymų dar nebuvo; perkeliant seną „matyta“ sąrašą jos laikomos nematytomis.
let PZ=store.get('perziureta',null),nemat=store.get('nematytos',false);
const PRIES='neutronine gimtadieniai trejosdurys waldas ziurkiuuodegos breso popierius septynimaisymai moneta draugai berklis krantas sekretore gombocas plytele montekarlas volteras selbis milijardas taksi1729 dantzigas indianapi agloe dord nullisland sandyisland vanhalen lagaminas merkurijuskaimynas grenlandija prancuzijabrazilija prancuzijalaikas kinijalaikas hansosala barle centralia vartaipragaras verdantiupe atakama seklos auksokubas auksozvaigzdes deimantaidega smelis2 branduolys svedijasalos stegozauras mamutai giljotina pensija taileris'.split(' ');
const nauja=k=>PZ[k.id]!==zyma(k),nem=()=>nemat&&!vert;
const perkelk=()=>{if(!PZ){PZ={};const x=new Set(PRIES);K.forEach(k=>{if(matyta.has(k.id)&&!x.has(k.id))PZ[k.id]=zyma(k)});matyta=new Set([...matyta].filter(id=>PZ[id]));store.set('perziureta',PZ)}
  else{const n=matyta.size;K.forEach(k=>{if(PZ[k.id]&&nauja(k))matyta.delete(k.id)});if(matyta.size===n)return}store.set('matyta',[...matyta])};
const scroll={};let dabar='';
const tinka=()=>K.filter(k=>k.tekstai[lyg]);
const mais=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const Did=s=>s.replace(/^„?./u,x=>x.toUpperCase());
// Vertinimas: paslėptas režimas savininkei. Įvertinimai gula į duomenų bazę vertinimai/<kortelės id>, kopija lieka naršyklėje, kol neišsiųsta (n).
// h yra kortelės turinio žyma: jei tekstas ar schema po įvertinimo pakeisti, kortelė vėl prašoma įvertinti.
const PRIEZ=['Neįdomu','Jau girdėta','Neaišku','Antraštė prasta','Kalbos klaida','Skamba nelietuviškai','Per daug teksto','Netikiu faktu','Schema neaiški','Schema negraži','Klausimas prastas','Netinka vaikui'];
// Pastabos (#nustatymai): p priežastys, k komentaras, l laikas, x ištrinta, n dar neišsiųsta. Savininkės pastabos gula ir į vertinimai/z-<kortelės id>.
const KLAID=['Neteisingas faktas','Negera formuluotė','Rašybos klaida','Neaišku','Bloga schema','Netinkamas šaltinis'],SARASUI='https://github.com/Augustte/pasirodo/issues/new';
let PS=store.get('pastabos',{});
let gali=false,vert=false,V=store.get('vertinimai',{}),pastabos=null,siunc=false,sauk=false,nepav=false;
const zymos={},zyma=k=>zymos[k.id]??=(s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36)})(JSON.stringify([k.antraste,k.spek,k.ats,k.tekstai,k.faktai,k.skaicius,k.paneigti,Z[k.id]]));
const iverta=k=>V[k.id]?.h===zyma(k);
const rezimas=()=>{if(vert){lyg='v';spelioti=false}else{lyg=store.get('lygis','v');if(!LYG[lyg])lyg='v';}document.body.classList.toggle('vt',vert)};
// Srautas ir „Spėk“ yra dvi atskiros eilės. Kiekviena prisimena savo vietą; spelioti sako, kuri dabar rodoma.
let kita={sr:[],sri:0};const keisk=n=>{if(n===spelioti)return;[kita,sr,sri]=[{sr,sri},kita.sr,kita.sri];spelioti=n};
const kel=id=>(spelioti?'spek/':'')+id;
const klaus=k=>spelioti&&k.ats&&!matyta.has(k.id);
// Schema: schemos.json saugo kiekvienos kortelės fono spalvą (f) ir piešinį (s), žr. Dirbtuvė/zenklai.
const TUSCIA={f:'#E3E6E8',s:''},sch=k=>Z[k.id]||TUSCIA;
const card=k=>`<a class="card" href="#${k.id}"><span class="mz" style="${fon(sch(k).f)}" aria-hidden="true">${sch(k).s}</span><h3>${esc(Did(k.antraste))}</h3></a>`;
const antr=(h,t)=>`<div class="top in"><h1 tabindex="-1">${h}</h1><p>${t}</p></div>`;

// Srautas be galo: pirma nematytos, gretimos vis iš kitos temos. Kai viskas pamatyta, ratas pradedamas iš naujo.
const temoje=k=>!tema||k.temos.includes(tema);
function pildyk(){
  const v=tinka().filter(k=>temoje(k)&&(!spelioti||k.ats));if(!v.length)return;
  let n=v.filter(k=>!(vert?iverta(k):nem()?!nauja(k):matyta.has(k.id))&&!sr.some(s=>s.id===k.id));
  if(!n.length&&vert){if(sr.at(-1)?.r!=='gal')sr.push({id:'_galas',r:'gal',vt:1});return}
  if(!n.length&&nem()){if(sr.at(-1)?.r!=='gal')sr.push({id:'_galas',r:'gal',nm:1,tema});return}
  if(!n.length){sr.push({id:'_galas',r:'gal',n:v.length,tema});v.forEach(k=>matyta.delete(k.id));store.set('matyta',[...matyta]);const pask=new Set(sr.slice(-Math.min(8,v.length-1)).map(s=>s.id));n=v.filter(k=>!pask.has(k.id));if(!n.length)n=v}
  mais(n);
  if(!matyta.size&&!sr.length){const i=n.findIndex(k=>k.id==='vombatai');if(i>0)n.unshift(...n.splice(i,1))}
  let pr=P[sr.at(-1)?.id]?.tema||'',pf=P[sr.at(-1)?.id]?sch(P[sr.at(-1).id]).f:'';
  while(n.length){const i=Math.max(0,(j=>j<0?n.findIndex(k=>k.tema!==pr):j)(n.findIndex(k=>k.tema!==pr&&sch(k).f!==pf))),k=n.splice(i,1)[0];pr=k.tema;pf=sch(k).f;
    sr.push({id:k.id,r:spelioti&&k.ats?'sp':'fa',o:k.ats?mais(k.ats.v.map((_,i)=>i)):0})}
}
const saug=k=>`<button class="b p" data-mano="${k.id}" aria-pressed="${mano.has(k.id)}">${mano.has(k.id)?'Išsaugota':'Išsaugoti'}</button><button class="b p" data-dalis="${k.id}">Dalintis</button>`;
// Atsakymas: žalios raidės su varnele visada rodo teisingą, raudonos su kryželiu – tavo klaidą.
const vz_={ne:'M5 5L19 19M19 5L5 19',taip:'M4 13L10 19L20 6'},blok=(c,z,t)=>`<p class="${c}"><svg viewBox="0 0 24 24" ${c==='ne'?'role="img" aria-label="Neteisingai:"':'aria-hidden="true"'}><path d="${vz_[c]}" fill="none" stroke="currentColor" stroke-width="4"/></svg><span>${z&&z+' '}<b>${esc(t)}</b></span></p>`;
const verd=(k,n)=>{if(n===undefined)return'';const a=k.ats;return`<div class="verd" role="status">${n===a.t?blok('taip','Atspėjai!',a.v[a.t]):blok('ne','',a.v[n])+blok('taip','Teisingai:',a.v[a.t])}</div>`};
const ats=(k,o,i)=>`<div class="ats">${o.map(n=>`<button data-spek="${i}" data-n="${n}">${esc(k.ats.v[n])}</button>`).join('')}</div>`;
const lietuv=u=>/^https?:\/\/[^/]*\.lt(\/|$)/.test(u)&&!/^https?:\/\/[^/]+\/en\//.test(u);
const past=t=>t.map(p=>`<p>${esc(p)}</p>`).join('');
// Visa kortelė yra vienas tekstas: esmė prie schemos, po jos paaiškinimas, smulkmenos ir šaltiniai.
function dalys(k){
  const l=k.tekstai[lyg]?lyg:Object.keys(k.tekstai)[0],x=k.tekstai[l],[p,...kt]=x.t.split('\n'),v=l==='d'&&k.tekstai.v?k.tekstai.v.t.split('\n'):[];
  return{
    esme:`<p>${esc(p)}</p>`,
    toliau:past(kt)+(x.veikla?`<p class="veik"><b>Pabandykite kartu.</b> ${esc(x.veikla)}</p>`:'')+(v.length?`<p class="sg">Suaugusiajam</p>${past(v)}`:'')
    +(k.skaicius?`<div class="skc"><b>${esc(k.skaicius[0])}</b><p>${esc(k.skaicius[1])}</p></div>`:'')+(k.faktai.length?`<div class="fk">${k.faktai.map(([a,b])=>`<p><b>${esc(a)}</b>${esc(b)}</p>`).join('')}</div>`:'')+(k.zaidimas?'<section class="zaid"></section>':''),
    vt:vert?(k.ats?`<div class="vtb"><b>Klausimas skiltyje „Spėk“</b><p>${esc(k.spek)}</p><ul>${k.ats.v.map((a,i)=>`<li>${i===k.ats.t?'✓':'–'} ${esc(a)}</li>`).join('')}</ul></div>`:'')+(k.tekstai.d?`<div class="vtb"><b>Su vaiku</b>${past(k.tekstai.d.t.split('\n'))}${k.tekstai.d.veikla?`<p><b>Pabandykite kartu.</b> ${esc(k.tekstai.d.veikla)}</p>`:''}</div>`:''):'',
    salt:`<section class="src"><h3>Iš kur tai žinome</h3><ul>${k.saltiniai.map(i=>S[i]).filter(Boolean).map(x=>`<li><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.pavadinimas)}</a>${lietuv(x.url)?'':' (angl.)'}</li>`).join('')}</ul>${k.busena[0]==='g'?'<p><b>Šaltiniai nesutaria.</b></p>':''}${k.paneigti?`<p>${esc(k.paneigti)}</p>`:''}<button class="ln" data-klaida="${k.id}">${klm(k.id)}</button> <a class="tt" href="#tikriname">Kaip tikriname</a></section>`,
  };
}
// Jei schemos fonas padalytas į dvi spalvas, lankas padalijamas taip pat.
const lankoF=(k,i)=>{const B=k?[...sch(k).s.matchAll(/<rect x="(-?[\d.]+)" y="-900" width="([\d.]+)"[^>]*fill="(#\w+)"/g)].filter(m=>m[2]>100):[];if(!B.length)return['','var(--f)'];
  const d=B.at(-1),x=(50+(d[1]-300)*.157).toFixed(1),a=B.length>1?B[0][3]:sch(k).f;return[`<linearGradient id="lk${i}" gradientUnits="userSpaceOnUse" x1="0" x2="400"><stop offset="${x}%" stop-color="${a}"/><stop offset="${x}%" stop-color="${d[3]}"/></linearGradient>`,`url(#lk${i})`]};
const dviSp=k=>{const m=lankoF(k,0)[0].match(/offset="([\d.]+%)" stop-color="(#\w+)".*stop-color="(#\w+)"/);return m?` style="--fb:linear-gradient(90deg,${m[2]} ${m[1]},${m[3]} ${m[1]})"`:''};
// Telefone tarp faktų visada tas pats skiriklis: kito fakto spalva kyla lanku, kaip planetos horizontas.
const lankas=i=>{if(!i||!tel())return'';const p=P[sr[i-1]?.id],s=sr[i],[g,c]=lankoF(s.r==='sp'&&s.n===undefined?null:P[s.id],i);return`<svg class="lk" viewBox="0 0 400 56" aria-hidden="true">${g}<path d="M-20 70V50Q200 -6 420 50V70z" fill="${c}" stroke="${p?rasalas(sch(p).f):'#23201e'}" stroke-width="3"/></svg>`};
// Susijęs faktas rodomas savo spalva; jei ji per panaši į foną ar kaimyną, parenkama ryškesnė.
const RYSK=['#E5A823','#1F6FB5','#8CC4DE','#D6352B','#2E8B57','#6D4A8C','#16324F'],skirt=(a,b)=>Math.hypot(...[1,3,5].map(i=>parseInt(a.slice(i,i+2),16)-parseInt(b.slice(i,i+2),16)));
const spalvos=(k,v)=>{const U=[tel()?sch(k).f:'#FFFFFF'];return v.map(([y])=>{const c=[sch(y).f,...RYSK].find(c=>U.every(u=>skirt(u,c)>95))||'#23201e';U.push(c);return c})};
const susije=(k,i)=>{const v=k.rysiai.map(r=>[P[r.i],r.k]).filter(([y])=>y?.tekstai[lyg]).sort(([a],[b])=>matyta.has(a.id)-matyta.has(b.id)).slice(0,3);const C=spalvos(k,v);return v.length?`<nav class="kur" aria-label="Susijusios kortelės">${v.map(([y,w],n)=>`<button style="--fk:${C[n]};--tk:${rasalas(C[n])}" data-kelk="${y.id}"><b>${esc(y.trumpai)}</b><small>${esc(w)}</small></button>`).join('')}</nav>`:''};
const slin=k=>k.id==='kukuruzai'?'<label class="slin">Kaitink grūdą<input type="range" min="20" max="200" value="90" data-karstis></label>':k.id==='eifelis'?'<label class="slin">Pastumk saulę<input type="range" min="-100" max="100" value="-80" data-saule></label>':'';
const galas=(s,i)=>{const kv=s.nm?[s.tema?`Temoje „${s.tema}“ nematytų nebėra`:'Nematytų kortelių nebėra','Naujos ir pataisytos kortelės atsiras čia pačios.']:s.vt?['Viskas įvertinta',tema?`Temoje „${tema}“ neįvertintų kortelių nebėra.`:'Neįvertintų kortelių nebėra. Pataisytos grįš čia iš naujo.']:[s.tema?`Temoje „${s.tema}“ jau matei viską`:'Jau matei viską',`Faktų: ${s.n}. Toliau jie kartosis, kol atsiras naujų.`];
  return`<article class="sl kl gal" data-i="${i}" style="${fon('#E5A823')}">${lankas(i)}<div class="er"><div class="kls"><h2 tabindex="-1">${esc(kv[0])}</h2><p>${esc(kv[1])}</p>${s.vt?'<div><a class="b" href="#vertinimas">Kas netinka</a></div>':s.nm?'<div><button class="b" data-nem>Rodyti visas korteles</button></div>':''}</div></div></article>`};
function skaidre(s,i){
  if(s.r==='gal')return galas(s,i);
  const k=P[s.id],z=sch(k),st=fon(z.f);
  if(s.r==='sp'&&s.n===undefined)return`<article class="sl kl" data-i="${i}" style="${st}">${lankas(i)}<div class="er"><div class="kls"><h2 tabindex="-1"${k.spek.length>62?` class="${k.spek.length>90?'ilg2':'ilg'}"`:''}>${esc(k.spek)}</h2>${ats(k,s.o,i)}</div></div></article>`;
  const d=dalys(k),m=`<div class="row">${saug(k)}</div>`;
  if(tel())return`<article class="sl tl" data-i="${i}" style="${st}">${lankas(i)}<figure class="vz"${dviSp(k)}>${z.s}${slin(k)}</figure><div class="ti">${verd(k,s.n)}<h2 tabindex="-1">${esc(Did(k.antraste))}</h2></div><div class="is">${d.esme}${d.toliau}${d.vt}${m}${d.salt}${susije(k,i)}</div></article>`;
  return`<article class="sl" data-i="${i}" style="${st}"><div class="er"><div class="p1"><figure class="vz">${z.s}${slin(k)}</figure><div class="tx">${i||vert||store.get('pazistu')?'':'<div class="pz"><b>Įdomūs patikrinti faktai</b><span>Skrolink žemyn: pirma istorija, tada kitas faktas.</span></div>'}${verd(k,s.n)}<h2 tabindex="-1">${esc(Did(k.antraste))}</h2><span class="zem" aria-hidden="true">${zn('m-arrow-down')}</span>${d.esme}${m}</div></div><div class="p2"><div class="tol">${d.toliau}${d.vt}${d.salt}${susije(k,i)}${m}</div></div></div></article>`;
}
// Dvi kortelės, kurių schemą galima pajudinti.
const J='#23201e',vid=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const lenk=(s,x)=>{const b=s.querySelector('.bok');if(!b)return;const d=-x*70,q=h=>380+d*h*h,y=h=>470-h*400,w=h=>112*Math.pow(1-h,2.2)+4,L=[],P_=[];for(let i=0;i<=20;i++){const h=i/20;L.push(`${q(h)-w(h)} ${y(h)}`);P_.unshift(`${q(h)+w(h)} ${y(h)}`)}
  b.setAttribute('d',`M${L.join('L')}L${P_.join('L')}zM${q(1)-1.5} 70V44h3V70z`);s.querySelector('.viduj').setAttribute('d',[.17,.36,.6].map(h=>`M${q(h)-w(h)} ${y(h)}H${q(h)+w(h)}`).join('')+`M${q(0)-62} 474Q${q(0)} 340 ${q(0)+62} 474`);
  const c=s.querySelector('.sl');c.setAttribute('cx',380+x*320);c.setAttribute('cy',90+x*x*50);s.querySelector('.ses').setAttribute('d',Math.abs(x)<.05?'':`M300 474H460L${380-x*360} 500z`)};
const kait=(s,c)=>{const g=s.querySelector('.gyv');if(!g)return;const h=(c-20)/180*330,p=c>=180;g.setAttribute('y',414-h);g.setAttribute('height',h+10);
  s.querySelector('.grud').innerHTML=(p?`<g transform="translate(450 250)">${[[-70,-40,78],[60,-64,84],[-6,-96,70],[92,28,66],[-92,48,62],[4,70,80],[0,0,90]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFDF4" stroke="${J}" stroke-width="5"/>`).join('')}${[[-50,-20,60],[40,-44,62],[0,10,92],[60,20,52],[-60,34,50]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFDF4"/>`).join('')}<path d="M-34 66Q0 26 40 60Q30 104-4 108Q-32 100-34 66z" fill="#D9932B"/></g>`
  :`<path d="M450 420C370 400 322 312 336 222C346 154 396 120 450 120C504 120 554 154 564 222C578 312 530 400 450 420z" fill="#E5A823" stroke="${J}" stroke-width="${6+c/18}"/><path d="M450 384C410 366 392 326 404 288C424 268 476 268 496 288C508 326 490 366 450 384z" fill="#FBEFC9"/>${vid(Math.round((c-20)/9)+5,i=>`<circle cx="${450+Math.sin(i*2.4)*(18+i*3.6)}" cy="${235+Math.cos(i*2.4)*(14+i*3.4)}" r="${c<100?6:9}" fill="${c<100?'#1F6FB5':'#fff'}"/>`)}`)
  +`<text x="430" y="500" font-size="34" font-weight="700" text-anchor="middle" fill="${J}">${p?'luobelė plyšo, grūdas išvirto':c<100?'grūde yra vandens':'vanduo virsta garais'}</text>`};
// Telefone pirmame ekrane telpa schema ir visas pavadinimas: ilgesnis pavadinimas sumažinamas.
const tilpk=a=>{const t=a.querySelector('.ti');if(!t)return;const h=t.querySelector('h2'),H=$('.feed').clientHeight-$('header').offsetHeight;
  for(const d of [44,40,37,34,31,28,25,22]){h.style.fontSize=d+'px';if(h.scrollWidth<=h.clientWidth+1&&h.offsetHeight<=H*.33-46)break}a.style.setProperty('--tih',t.offsetHeight+'px')};
const paruosk=a=>{tilpk(a);const c=a.querySelector('[data-karstis]'),s=a.querySelector('[data-saule]');if(c)kait(a,+c.value);if(s)lenk(a,s.value/100);if(a.querySelector('.zaid'))zaisk(0,a)};
let stebi=null;
function deti(iki){const f=$('.feed');let i=f.children.length;const nuo=i;if(iki>=sr.length)pildyk();let h='';for(const n=Math.min(iki,sr.length);i<n;i++)h+=skaidre(sr[i],i);f.insertAdjacentHTML('beforeend',h);[...f.children].slice(nuo).forEach(x=>{stebi.observe(x);paruosk(x)})}
// Vieta: kiek kortelė buvo paslinkta, kad grįžus „atgal“ ar iš kito puslapio skaitytum nuo ten pat. Adresas visada rodo skaitomą kortelę.
const vietos={},isimink=()=>{const f=$('.feed'),s=sr[sri],a=f?.children[sri];if(a&&P[s?.id])vietos[kel(s.id)]=f.scrollTop-a.offsetTop};
const adresas=(id,naujas)=>{try{history[naujas?'pushState':'replaceState'](null,'','#'+kel(id));dabar=kel(id)}catch{}};
function matau(i){
  sri=i;const s=sr[i];if(!s)return;if(P[s.id]&&dabar!==kel(s.id))adresas(s.id);if(i)store.set('pazistu',true);juosta();
  if(!vert&&P[s.id]&&!(s.r==='sp'&&s.n===undefined))palauk(i);else{clearTimeout(lk);lk=0}
  if(i+4>$('.feed').children.length)deti(i+8);
}
function srautas(){
  main.innerHTML='<h1 class="vh" tabindex="-1">'+(spelioti?'Spėk':'Įdomybių srautas')+'</h1><div class="feed" tabindex="0" aria-label="'+(spelioti?'Klausimai':'Įdomybės')+', slinkite žemyn"></div><div class="kr"><button data-eik="-1" aria-label="Ankstesnė kortelė">'+zn('m-arrow-up')+'</button><button data-eik="1" aria-label="Kita kortelė">'+zn('m-arrow-down')+'</button></div>';
  const f=$('.feed'),i=sri;stebi?.disconnect();
  stebi=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&f.isConnected&&(e.intersectionRatio>=.5||e.intersectionRect.height>f.clientHeight*.5))matau(+e.target.dataset.i)}),{root:f,threshold:[.1,.2,.3,.4,.5,.6,.7]});
  deti(i+6);if(f.children[i])f.scrollTo({top:f.children[i].offsetTop+(vietos[kel(sr[i].id)]||0),behavior:'instant'});pakilk();juosta();
}
const naujasSr=()=>{sr=[];sri=0;kita={sr:[],sri:0}};
const slink=t=>$('.feed').scrollTo({top:t,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
const zingsnis=d=>{const x=$('.feed')?.children[sri+d];if(x)slink(x.offsetTop)};
// Rodyklės: pirma parodo šios kortelės tekstą iki galo, tik tada eina prie kitos.
const lapas=d=>{const f=$('.feed'),a=f.children[sri],h=f.clientHeight,liko=d>0?a.offsetTop+a.offsetHeight-f.scrollTop-h:f.scrollTop-a.offsetTop;if(liko>40)slink(d>0?f.scrollTop+Math.min(liko,h*.62):a.offsetTop);else zingsnis(d)};
// Ratukas ir jutiklinė kompiuteryje: vienas judesys kortelės gale perveda prie kitos, o jo inercija naujos kortelės teksto neatveria.
const rat={t:0,d:0,uz:0,pr:0,ga:0};
document.addEventListener('wheel',e=>{
  const f=e.target.closest?.('.feed');if(!f||e.ctrlKey||!e.deltaY||Math.abs(e.deltaX)>Math.abs(e.deltaY)||!matchMedia('(min-width:900px)').matches)return;
  const n=e.timeStamp,d=Math.abs(e.deltaY),nauj=n-rat.t>90||d>rat.d*1.6+12;rat.t=n;rat.d=d;
  if(rat.uz){if(n-rat.uz<400||!nauj){e.preventDefault();return}rat.uz=0}
  const a=f.children[sri];if(!a)return;const virs=f.scrollTop-a.offsetTop,apac=a.offsetTop+a.offsetHeight-f.scrollTop-f.clientHeight;
  if(nauj){rat.pr=virs<4;rat.ga=apac<4}
  const z=e.deltaY>0?1:-1;
  if(z>0?apac<4:virs<4){e.preventDefault();const x=f.children[sri+z];if((z>0?rat.ga:rat.pr)&&x){rat.uz=n;slink(z>0?x.offsetTop:x.offsetTop+x.offsetHeight-f.clientHeight)}}
},{passive:false});
// Kiek kompiuteryje jau pakilęs kortelės tekstas.
const pakilk=()=>{const f=$('.feed');if(!f)return;for(let i=Math.max(0,sri-1);i<sri+3;i++){const a=f.children[i];if(a)a.style.setProperty('--pr',Math.min(1,Math.max(0,(f.scrollTop-a.offsetTop)/f.clientHeight/.24-.08)).toFixed(3))}};
const perpiesk=(i,fok)=>{const a=$('.feed')?.children[i];if(!a)return;const t=document.createElement('template');t.innerHTML=skaidre(sr[i],i);const n=t.content.firstElementChild,f=$('.feed'),y=a.offsetTop;stebi.unobserve(a);a.replaceWith(n);stebi.observe(n);paruosk(n);f.scrollTo({top:y,behavior:'instant'});if(!tel())pakilk();n.classList.add('ats_');virsus();if(fok)n.querySelector(fok)?.focus({preventScroll:true})};
// Įterpia kortelę tuoj po dabartinės ir prie jos nuslenka.
const iterpk=id=>{const k=P[id],s={id,r:klaus(k)?'sp':'fa',o:k.ats?mais(k.ats.v.map((_,i)=>i)):0};
  if(!sr.length)sr=[s],sri=0;else if(sr[sri].id!==id){sr=[...sr.slice(0,sri+1),s,...sr.slice(sri+1).filter(x=>x.id!==id)];sri++}
  return sri};
const kelk=id=>{const nuo=sri;isimink();if(P[sr[nuo].id])adresas(sr[nuo].id);delete vietos[kel(id)];iterpk(id);adresas(id,1);const f=$('.feed');stebi.disconnect();while(f.children.length>nuo+1)f.lastElementChild.remove();sri=nuo;[...f.children].forEach(x=>stebi.observe(x));deti(nuo+6);zingsnis(1)};

const klm=id=>PS[id]&&!PS[id].x?'Keisti pastabą':'Radau klaidą';
function klaida(id){
  const k=P[id],m=PS[id]&&!PS[id].x?PS[id]:{p:[],k:''};let d=$('#pz');if(!d){d=document.createElement('dialog');d.id='pz';d.setAttribute('aria-labelledby','pzh');document.body.append(d)}
  d.dataset.id=id;d.innerHTML=`<div class="pas"><div class="virs"><h2 id="pzh" tabindex="-1" autofocus>Kas negerai?</h2><button class="iks" data-pzx aria-label="Uždaryti neišsaugojus">${zn('m-close-thick')}</button></div><p>${esc(Did(k.antraste))}</p><div class="fl" role="group" aria-label="Priežastys">${KLAID.map(p=>`<button data-prz aria-pressed="${m.p.includes(p)}">${p}</button>`).join('')}</div><label>Komentaras<textarea id="pk" rows="3" maxlength="2000" placeholder="Nebūtina">${esc(m.k)}</textarea></label><div id="pm" role="status"></div><button class="b" data-pzs>Išsaugoti</button></div>`;
  d.showModal();$('#pzh').focus();
}
const rasykP=(id,x)=>{PS[id]={...x,l:new Date().toISOString(),n:1};store.set('pastabos',PS);siusk();document.querySelectorAll(`[data-klaida="${CSS.escape(id)}"]`).forEach(b=>{if(b.closest('.src'))b.textContent=klm(id)});if(dabar==='nustatymai')nustatymai()};
// Bendras sąrašas: pastabos ir vertinimo režime pažymėtos „Netinka“ kortelės (jei tekstas po to nepataisytas).
const sarasas=()=>K.map(k=>{const a=PS[k.id]&&!PS[k.id].x?PS[k.id]:null,b=gali&&V[k.id]?.v==='ne'&&iverta(k)?V[k.id]:null;return a||b?{k,a,p:[...new Set([...a?.p||[],...b?.p||[]])],t:[a?.k,b?.k].filter(Boolean).join(' '),l:a?.l||b.l}:null}).filter(Boolean).sort((a,b)=>b.l.localeCompare(a.l));
const tekstu=L=>L.map(({k,p,t})=>`- [ ] ${Did(k.antraste)} (${k.id})\n  ${p.join(', ')||(t?'Komentaras':'Netinka')}${t?'\n  '+t.replace(/\s*\n\s*/g,' '):''}`).join('\n');
const iGit=L=>{const u=b=>`${SARASUI}?title=${encodeURIComponent('Pastabos apie korteles: '+L.length)}&body=${encodeURIComponent(b)}`,v=u(tekstu(L));return v.length<7500?[v,0]:[u('Įklijuok čia nukopijuotą sąrašą.'),1]};
function nustatymai(){
  const L=sarasas(),[g,ilgas]=iGit(L);
  main.innerHTML=antr('Nustatymai','')+`<div class="in nst"><h2 class="sek">Pastabos apie faktus${L.length?': '+L.length:''}</h2>${L.length?`<div class="row"><button class="b" data-pkop>Kopijuoti sąrašą</button><a class="b p" data-pgit target="_blank" rel="noopener" href="${esc(g)}">Kelti į GitHub</a></div><p class="pst">${ilgas?'Sąrašas ilgas, todėl jis bus nukopijuotas: atsidariusiame puslapyje tik įklijuok. ':''}GitHube sąrašą matys visi. Prieš paskelbiant jį dar galima peržiūrėti.</p>
  <ul class="queue">${L.map(({k,a,p,t})=>`<li><h3>${esc(Did(k.antraste))}</h3>${p.length?`<p>${esc(p.join(', '))}</p>`:''}${t?`<p>${esc(t)}</p>`:''}<div class="ve"><button class="ln" data-klaida="${k.id}">${a?'Keisti':'Papildyti'}</button>${a?`<button class="ln" data-ptr="${k.id}">Ištrinti</button>`:''}</div></li>`).join('')}</ul>`:'<p>Kol kas tuščia. Radus klaidą, po fakto istorija paspausk „Radau klaidą“, ir pastaba atsiras čia.</p>'}
  ${matchMedia('(display-mode:standalone)').matches||navigator.standalone?'':`<h2 class="sek">Įsidiegti kaip programėlę</h2><p>iPhone: Safari naršyklėje „Dalintis“, tada „Į pradžios ekraną“. Android: naršyklės meniu, tada „Įdiegti programą“.</p>`}<h2 class="sek">Apie „Pasirodo“</h2><p><a href="#tikriname">Kaip tikriname faktus</a></p>${gali?'<p><a href="#vertinimas">Vertinti korteles iš eilės</a></p>':''}</div>`;
}
// Telefone juostos spalva slenka kartu su faktu (stilius.css, .sl::before). Čia tik užrašas, štampas ir fonas už laikrodžio: jie pasikeičia tada, kai pro juos praeina lankas.
// iPhone (nuo iOS 26) theme-color nežiūri: juostą už laikrodžio nudažo pagal prie viršaus pritvirtinto elemento fono spalvą ir ją perskaito iš naujo tik tokiam elementui atsiradus ar dingus. Todėl kaskart įdedamas naujas nematomas .laikr.
let virsB='',laikrC,laikrE=null;
const STAMP={'#16324F':'#FF7A6C','#23201E':'#FF6A5C'};
const virsus=()=>{
  const f=$('.feed'),e=document.documentElement;let c='',t='',u='';
  if(f&&tel()&&document.body.classList.contains('sr')){
    const w=f.clientWidth*.06,kas=y=>{let a=null;for(let i=Math.max(0,sri-3);i<f.children.length&&f.children[i].offsetTop<=y;i++)a=f.children[i];const z=a?.querySelector('.vz[style]'),m=z&&y-w<a.offsetTop+z.offsetHeight&&z.style.getPropertyValue('--fb').match(/#\w+/g),v=a?.style.getPropertyValue('--f').trim()||'';return[v,m?m[0]:v,m?m[1]:v]};
    c=kas(f.scrollTop+w)[1];[,t,u]=kas(f.scrollTop+$('header').offsetHeight-26+w);
  }
  if(c+t+u===virsB)return;virsB=c+t+u;const r=t&&rasalas(t),d=(n,v)=>v?e.style.setProperty(n,v):e.style.removeProperty(n);
  d('--virsf',c);d('--virst',r);d('--stampas',u&&rasalas(u)==='#fff'?STAMP[u.toUpperCase()]||'#FFD3CC':'');document.querySelector('meta[name=theme-color]')?.setAttribute('content',c||'#ffffff');
  if(c!==laikrC){laikrC=c;const n=document.createElement('div');n.className='laikr';n.style.backgroundColor=c||'#ffffff';document.body.append(n);laikrE?.remove();laikrE=n}
};
// Vertinimo juosta po kortele.
function juosta(){
  let e=$('#vj');if(!vert||!document.body.classList.contains('sr')){if(e)e.hidden=true;return}
  if(!e){e=document.createElement('div');e.id='vj';document.body.append(e)}
  const v=tinka().filter(temoje),k=P[sr[sri]?.id],m=k&&V[k.id],s=k&&iverta(k),nes=Object.values(V).filter(x=>x.n).length;e.hidden=false;
  e.innerHTML=`<a href="#vertinimas" aria-label="Vertinimo santrauka"><b>${v.filter(iverta).length} iš ${v.length}</b><small>${nepav&&nes?'neišsiųsta: '+nes:m&&!s?'ši pataisyta':'įvertinta'}</small></a>`+(k?`<button class="ne" data-vne aria-pressed="${!!s&&m.v==='ne'}">Netinka</button><button class="ta" data-vta aria-pressed="${!!s&&m.v==='taip'}">Tinka</button>`:'');
}
async function siusk(){
  if(siunc||!db||!gali)return;siunc=true;nepav=false;
  try{for(let id;id=Object.keys(V).find(i=>V[i].n);){const x=V[id],{n,...d}=x;await db.doc('vertinimai/'+id).set(d);if(V[id]===x)V[id]=d;store.set('vertinimai',V)}
    for(let id;id=Object.keys(PS).find(i=>PS[i].n);){const x=PS[id],{n,...d}=x;await db.doc('vertinimai/z-'+id).set(d);if(PS[id]===x)PS[id]=d;store.set('pastabos',PS)}}catch{nepav=true}
  siunc=false;juosta();
}
addEventListener('online',siusk);document.addEventListener('visibilitychange',()=>{if(!document.hidden)siusk()});
const ivertink=(k,v,p=[],t='')=>{V[k.id]={v,p,k:t,h:zyma(k),nr:k.nr,l:new Date().toISOString(),n:1};store.set('vertinimai',V);siusk();juosta();sauk=true;setTimeout(()=>{sauk=false;zingsnis(1)},260)};
function kodel(k){
  let d=$('#vd');if(!d){d=document.createElement('dialog');d.id='vd';d.setAttribute('aria-label','Kas netinka');document.body.append(d)}
  const m=V[k.id]?.v==='ne'?V[k.id]:{p:[],k:''};d.dataset.id=k.id;
  d.innerHTML=`<div class="pas"><div class="virs"><h2>Kas netinka?</h2><button class="b p" data-vuz>Atšaukti</button></div><p>${esc(Did(k.antraste))}</p><div class="pr" role="group" aria-label="Priežastys">${PRIEZ.map(p=>`<button data-prz aria-pressed="${m.p.includes(p)}">${p}</button>`).join('')}</div><label>Komentaras<textarea id="vk" rows="3" maxlength="2000" placeholder="Nebūtina">${esc(m.k)}</textarea></label><button class="b" data-vis>Išsaugoti ir toliau</button></div>`;
  d.showModal();d.querySelector('[data-prz]').focus();
}
function vertinimas(){
  if(!gali){main.innerHTML=antr('Vertinimas',ilga?'Šis puslapis skirtas tik „Pasirodo“ savininkei. Prisijunk prie savo Claude paskyros.':'Tikrinama, ar tai tu…');return}
  const r=K.filter(k=>V[k.id]),ne=r.filter(k=>V[k.id].v==='ne'),liko=ne.filter(iverta),pat=r.filter(k=>!iverta(k)),juod=$('#vp')?.value||'';
  main.innerHTML=antr('Vertinimas','Šį puslapį matai tik tu. Įvertinimus gali perskaityti Claude ir pagal juos taisyti korteles.')+`<div class="in vert"><div class="row"><button class="b" data-vpr>${vert?'Tęsti vertinimą':'Pradėti vertinti'}</button>${vert?'<button class="b p" data-vst>Išjungti vertinimą</button>':''}</div>
  <p class="sk"><b>${K.filter(iverta).length} iš ${K.length}</b> įvertinta. Tinka: ${r.filter(k=>V[k.id].v==='taip'&&iverta(k)).length}, netinka: ${liko.length}${pat.length?`, pataisyta ir laukia iš naujo: ${pat.length}`:''}.</p>
  <h2 class="sek">Pastaba apie visą programėlę</h2><form id="vf"><textarea id="vp" rows="3" maxlength="4000" required aria-label="Pastaba apie visą programėlę" placeholder="Kas neveikia, trukdo ar negražu?">${esc(juod)}</textarea><button class="b">Išsaugoti pastabą</button><div id="vm" role="status"></div></form><ul class="queue">${(pastabos||[]).slice().reverse().map(x=>`<li>${esc(x.k)}</li>`).join('')}</ul>
  <h2 class="sek">Netinka: ${liko.length}</h2>${liko.length?`<ul class="queue">${liko.map(k=>`<li><button data-vei="${k.id}"><b>${esc(Did(k.antraste))}</b></button><p>${esc([...V[k.id].p,V[k.id].k].filter(Boolean).join('. ')||'Be priežasties')}</p></li>`).join('')}</ul>`:'<p>Kol kas nieko.</p>'}</div>`;
}
// Telefone mygtukas viršuje dešinėje rodo tik pasirinktą temą ir ją nuima; kompiuteryje jis atidaro filtrą.
const mygt=()=>{const b=$('#kas'),t=tel();b.hidden=!document.body.classList.contains('sr')||t&&!tema&&!nem();b.classList.toggle('on',!!tema||lyg==='d'||nem());t?b.setAttribute('aria-label','Nuimti filtrą: '+[tema,nem()&&'tik nematytos'].filter(Boolean).join(', ')):b.removeAttribute('aria-label');b.innerHTML=t?`<span>${esc(tema?tema+(nem()?', nematytos':''):'Nematytos')}</span>${zn('m-close-thick')}`:`${zn(tema?TEMOS[tema]:'m-tune-variant')}<span>${esc(tema||'Visos temos')}${lyg==='d'?', su vaiku':''}${nem()?', nematytos':''}</span>`};
const temuSar=()=>Object.entries(TEMOS).filter(([t])=>tinka().some(k=>k.temos.includes(t)));
const temosM=(t,z,a)=>`<button class="te" ${a}>${zn(z)}${esc(t||'Viskas')}</button>`;
// Kam skirti tekstai (didelis perjungiklis) ir temos. Tas pats telefono meniu ir kompiuterio filtre.
const filtras=()=>`<div class="kam" role="group" aria-label="Kam skirti tekstai"${vert?' hidden':''}>${['d','v'].map(l=>`<button data-lyg="${l}" aria-pressed="${l===lyg}">${LYG[l]}</button>`).join('')}</div>
  <button class="nem" role="switch" data-nem aria-checked="${nemat}"${vert?' hidden':''}><span>Tik nematytos<small>${tinka().filter(k=>temoje(k)&&(!spelioti||k.ats)&&nauja(k)).length}</small></span><i aria-hidden="true"></i></button>
  <div class="fl tmf" role="group" aria-label="Tema">${[['','m-shuffle-variant']].concat(temuSar()).map(([t,z])=>`<button data-tema="${esc(t)}" aria-pressed="${t===tema}">${zn(z)}${esc(t||'Visos temos')}</button>`).join('')}</div>`;
const VIETOS={temos:['Paieška','<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500 21 21"/>'],srautas:['Srautas','<rect x="4" y="3.500" width="16" height="17" rx="3.500"/><path d="M4 15.500Q12 9.500 20 15.500"/>'],spek:['Spėk','<circle cx="12" cy="12" r="9"/><path d="M9.300 9.600a2.800 2.800 0 1 1 4.300 2.300c-1 .7-1.600 1.200-1.600 2.200M12 17v.01"/>'],mano:['Kolekcija','<path d="M6 5.500a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v15l-6-4.600-6 4.600z"/>'],nustatymai:['Nustatymai','<path d="M4 8h7M17 8h3M4 16h3M13 16h7"/><circle cx="14" cy="8" r="2.700"/><circle cx="10" cy="16" r="2.700"/>']};
let vieta='';
function meniu(){
  $('#men').innerHTML=`<div class="zyma" aria-hidden="true">${$('.logo').innerHTML}</div><nav aria-label="Puslapiai">${Object.entries(VIETOS).map(([h,[t,d]])=>`<a href="#${h}"${h===vieta?' aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>${t}</a>`).join('')}<button data-dalapp><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M8 7.500 12 3.500l4 4M7 11H5.500v9.500h13V11H17"/></svg>Dalintis programėle</button></nav><h2 class="fz">Filtrai</h2>${filtras()}`;
}
function rinkis(){
  if($('#men').open){meniu();return}
  $('#pas').innerHTML=`<div class="pas"><h2>Ką rodyti</h2>${filtras()}<button class="b" data-uzdaryk>Rodyti</button></div>`;
}
const persijunk=()=>{naujasSr();if(tema&&!tinka().some(temoje))tema='';if(document.body.classList.contains('sr'))srautas();else if(dabar==='temos')rez();mygt();virsus();const f=document.activeElement?.dataset,s=f&&Object.entries(f)[0];rinkis();if(s)$(`dialog[open] [data-${s[0]}="${CSS.escape(s[1])}"]`)?.focus()};

function temos(){
  main.innerHTML=antr('Paieška',`Ieškok tarp ${K.length} faktų arba pasirink temą.`)+`<div class="in" style="padding-top:20px"><input id="ieska" type="search" placeholder="Pavyzdžiui: katė, Vilnius, medus" aria-label="Ieškoti kortelių" value="${esc(ieska)}"><div id="rez" aria-live="polite"></div></div>`;
  rez();
}
const zod=o=>typeof o==='string'?o:Object.values(o).map(zod).join(' ');
const be=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const zodz=s=>be(s).split(/[^a-z0-9]+/);
// Svarba: pavadinimas > antraštė > tema > pagrindinis tekstas > visa kita. Lyginama nuo žodžio pradžios, be galūnės.
function ieskok(q){
  const Z=be(q).split(/[^a-z0-9]+/).filter(Boolean).map(w=>w.length>3?w.replace(/(iai|ius|ios|iu|as|is|ys|us|es|os|ai|e|a|o|i|u)$/,''):w).map(w=>w||q);
  return tinka().map(k=>{
    k.ind??=[[12,zodz(k.trumpai)],[8,zodz(k.antraste)],[6,zodz(k.temos.join(' '))],[4,zodz(k.spek||'')],[2,zodz(k.tekstai.v.t.split('\n')[0])],[1,zodz(zod(k.tekstai)+' '+zod(k.faktai)+' '+zod(k.skaicius||''))]];
    let s=0;for(const z of Z){const t=k.ind.filter(([,w])=>w.some(x=>x.startsWith(z)&&x.length<=z.length+(z.length<4?3:6))).reduce((a,[n])=>a+n,0);if(!t)return[0,k];s+=t}return[s,k];
  }).filter(x=>x[0]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
}
function rez(){
  const q=ieska.trim(),r=q?ieskok(q):tinka();
  $('#rez').innerHTML=(q?'<div style="height:26px"></div>':`<h2 class="sek">Temos</h2><div class="tm">${(tema?[['','m-shuffle-variant']]:[]).concat(temuSar()).map(([t,z])=>temosM(t,z,`data-tsr="${esc(t)}"${tema&&t===tema?' aria-pressed="true"':''}`)).join('')}</div><h2 class="sek">Visos kortelės</h2>`)
  +(r.length?`<div class="grid">${r.slice(0,kiek).map(k=>card(k)).join('')}</div>${r.length>kiek?`<div class="row" style="margin-top:28px"><button class="b" data-daugiau>Rodyti dar ${Math.min(24,r.length-kiek)}</button></div>`:''}`:`<div class="empty"><h2>Tokios kortelės dar nėra</h2><p>Gali pasiūlyti temą, ji atsidurs tikrinimo eilėje.</p><a class="b" href="#tikriname">Pasiūlyti temą</a></div>`);
}
function manoV(){
  const r=K.filter(k=>mano.has(k.id)).reverse();
  main.innerHTML=antr('Kolekcija','Kortelės, kurias pasilikai. Jos saugomos tik šioje naršyklėje.')+`<div class="in" style="padding-top:30px">${r.length?`<div class="grid">${r.map(k=>card(k)).join('')}</div>`:'<div class="empty"><h2>Dar nieko nepasilikai</h2><p>Sraute paspausk „Išsaugoti“, ir kortelė atsidurs čia.</p><a class="b" href="#srautas">Į srautą</a></div>'}</div>`;
}
const VAIS={arbuzas:['g-watermelon','#D6352B'],braske:['g-strawberry','#D6352B'],pomidoras:['g-tomato','#D6352B'],vysnia:['g-peach','#C2461A'],moliugas:['g-pumpkin','#C2461A'],aviete:['g-raspberry','#B0204F'],obuolys:['g-shiny-apple','#2E8B57'],bananas:['g-banana','#FFFDF4'],
  agurkas:'<g transform="rotate(-40 12 12)"><rect x="1" y="7" width="22" height="10" rx="5" fill="#2E8B57"/><path d="M5 10h4M11 9.500h4M8 14h4M15 13.500h3" stroke="#DDE9D3" stroke-width="1" stroke-linecap="round"/></g>',melyne:'<g fill="#1F6FB5"><circle cx="8" cy="9" r="6"/><circle cx="17" cy="12" r="5.500"/><circle cx="9" cy="18" r="5"/></g><g fill="#16324F"><circle cx="8" cy="7" r="2"/><circle cx="17" cy="10" r="1.900"/><circle cx="9" cy="16.500" r="1.700"/></g>'};
const vais=id=>{const v=VAIS[id];return typeof v==='string'?`<svg viewBox="0 0 24 24" aria-hidden="true">${v}</svg>`:zn(...v)};
function zaisk(fok,sak){
  const e=sak?sak.querySelector('.zaid'):$('.feed')?.children[sri]?.querySelector('.zaid')||$('.zaid');if(!e)return;const zk=K.find(k=>k.zaidimas).id;if(zaid?.id!==zk)zaid={id:zk,n:0,at:null};const g=P[zaid.id].zaidimas,D=g.dalykai,x=D[zaid.n],at=zaid.at!==null;
  const kruv=D.slice(0,zaid.n+(at?1:0)),kr=(v,p)=>`<div><b>${esc(p)}</b><div>${kruv.filter(q=>q[2]===v).map(q=>vais(q[0])).join('')}</div></div>`;
  e.innerHTML=`<h2>${esc(g.pavadinimas)}</h2>`+(x?`<div class="kas_">${vais(x[0])}<h3>${esc(x[1])}</h3></div><div role="status">${at?`<p>${esc(x[3])}</p>`:''}</div>${at?`<div class="row"><button class="b" data-kitas>${zaid.n+1<D.length?'Kitas':'Baigti'}</button></div>`:`<p>${esc(g.klausimas)}</p><div class="row"><button class="b" data-sp="1">${esc(g.taip)}</button><button class="b" data-sp="0">${esc(g.ne)}</button></div>`}`:`<p>Visi vaisiai savo krūvelėse. Kuris nustebino labiausiai?</p><div class="row"><button class="b" data-dar>Žaisti dar kartą</button></div>`)+(kruv.length?`<div class="kruv">${kr(1,g.taip)}${kr(0,g.ne)}</div>`:'');
  if(fok)e.querySelector('.row button')?.focus({preventScroll:true});
}
function tikriname(){
  main.innerHTML=antr('Kaip tikriname','Įdomu nebūtinai yra tiesa. Ko patvirtinti nepavyksta, to čia nėra.')+`<div class="in" style="padding-top:26px"><div class="steps"><div style="${fon('#E5A823')}">${zn('m-check-decagram')}<h2>Tikrinamas kiekvienas teiginys</h2><p>Ne tik antraštė: kiekvienas skaičius, data ir vardas kortelėje turi turėti šaltinį.</p></div><div style="${fon('#CFE2EE')}">${zn('m-file-search')}<h2>Atverčiamas pats puslapis</h2><p>Randama vieta, kuri pagrindžia teiginį. Paieškos rezultato neužtenka. Du portalai, perrašę tą patį pranešimą, yra vienas šaltinis.</p></div><div style="${fon('#16324F')}">${zn('m-scale-balance')}<h2>Bandoma paneigti</h2><p>Ieškoma išlygų, naujesnių tyrimų ir mitų. Jei šaltiniai skiriasi, kortelė tai pasako.</p></div></div>
  <div class="two"><section><h2>Kuo pasitikime</h2><div class="kinds"><div><b>Faktui pagrįsti</b>Mokslo įstaigos, universitetai, muziejai, enciklopedijos, žodynai ir viešosios institucijos savo srityje.</div><div><b>Antram patvirtinimui</b>Redakcijos, kurios nurodo autorius ir kalbina mokslininkus.</div><div><b>Tik idėjoms rasti</b>Vikipedija ir tinklaraščiai.</div><div><b>Niekada</b>Anoniminiai, reklaminiai ar automatiškai prirašyti puslapiai.</div></div>
  <p style="margin-top:24px">Tekstus parengė ir šaltinius tikrino Claude. Klaidų vis tiek gali pasitaikyti, todėl prie kiekvienos kortelės yra nuorodos.</p>
  <p style="margin-top:14px">Schemos sudėtos iš ženklų: <a href="https://game-icons.net" target="_blank" rel="noopener">game-icons.net</a> (Lorc, Delapouite ir kiti autoriai, <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a>, spalvos pakeistos), <a href="https://pictogrammers.com" target="_blank" rel="noopener">Material Design Icons</a> (Apache 2.0) ir <a href="https://healthicons.org" target="_blank" rel="noopener">Health Icons</a> (MIT).</p></section>
  <section><h2>Pasiūlyk temą</h2><p>Parašyk klausimą arba girdėtą istoriją. Pranešimą matys visi, o jam parašyti reikia nemokamos GitHub paskyros.</p><p style="margin-top:18px"><a class="b" target="_blank" rel="noopener" href="${SARASUI}">Parašyti</a></p></section></div>${gali?'<p style="padding-bottom:60px"><a class="b" href="#vertinimas">Vertinti korteles</a></p>':''}</div>`;
  rodykEile();
}
function rodykEile(){const e=$('#eile');if(!e||!eile?.length)return;e.innerHTML=`<h2 style="margin-top:30px">Eilėje: ${eile.length}</h2><ul class="queue">${eile.slice(0,20).map(x=>`<li>${esc(x.tema)}</li>`).join('')}</ul>`}

const PUSL={srautas,spek:srautas,temos,mano:manoV,nustatymai,tikriname};
function eik(){
  const h=decodeURIComponent(location.hash.slice(1))||'srautas',pirmas=!dabar;
  isimink();
  const sp=h==='spek'||h.startsWith('spek/'),k=P[sp?h.slice(5):h],p=sp?'spek':PUSL[h]?h:'srautas',sraute=sp||p==='srautas';
  if(sp&&vert){vert=false;store.set('vert',false);rezimas()}
  if(sraute)keisk(sp);
  if(k&&dabar!==h){const j=sr.findIndex(x=>x.id===k.id);if(j<0)iterpk(k.id);else sri=j}
  if(dabar&&dabar!==h)scroll[dabar]=scrollY;
  document.body.classList.toggle('sr',sraute);
  document.querySelectorAll('nav a').forEach(a=>a.getAttribute('href')==='#'+p?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  document.title=k?`${sp?k.trumpai:Did(k.antraste)} | Pasirodo`:p==='srautas'?'Pasirodo':`${{spek:'Spėk',temos:'Paieška',mano:'Kolekcija',nustatymai:'Nustatymai',tikriname:'Kaip tikriname',vertinimas:'Vertinimas'}[p]} | Pasirodo`;
  vieta=p;$('#vieta').textContent=VIETOS[p]?.[0]||{tikriname:'Kaip tikriname',vertinimas:'Vertinimas'}[p];PUSL[p]();mygt();juosta();virsus();
  if(dabar!==h){scrollTo(0,scroll[h]||0);if(!pirmas||sraute)$(sraute?'.feed':'h1')?.focus({preventScroll:true})}
  dabar=h;
}
addEventListener('hashchange',eik);
mq.addEventListener('change',()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());if($('.feed'))srautas();mygt();virsus()});
let pl=innerWidth+'x'+innerHeight;const vel=()=>document.querySelectorAll('.feed .sl').forEach(tilpk);addEventListener('resize',()=>{const n=innerWidth+'x'+innerHeight;if(n!==pl){pl=n;vel()}});document.fonts?.ready.then(vel);
document.addEventListener('click',async ev=>{
  if(ev.target.id==='pas'||ev.target.id==='vd'||ev.target.id==='men'&&ev.clientX>ev.target.getBoundingClientRect().right-4){ev.target.close();return}
  if(ev.target.closest('#men a')){$('#men').close();return}
  const b=ev.target.closest('button,a[data-pgit]');if(!b)return;const d=b.dataset;
  if(b.id==='mm'){meniu();$('#men').showModal();$('#men').focus()}
  else if(b.id==='kas'){if(tel()){tema='';nemat=false;store.set('nematytos',nemat);persijunk()}else{rinkis();$('#pas').showModal()}}
  else if('uzdaryk'in d){$('#pas').close();if(!document.body.classList.contains('sr'))location.hash=spelioti?'spek':'srautas'}
  else if(d.lyg){lyg=d.lyg;store.set('lygis',lyg);if($('dialog[open]'))persijunk();else{naujasSr();eik();$(`main [data-lyg="${lyg}"]`)?.focus()}}
  else if(d.nem!==undefined){nemat=!nemat;store.set('nematytos',nemat);persijunk()}
  else if(d.tema!==undefined){tema=d.tema;const m=$('#men');if(m.open){m.close();if(document.body.classList.contains('sr'))persijunk();else{naujasSr();location.hash='srautas'}}else persijunk()}
  else if(d.klaida)klaida(d.klaida);
  else if('pzx'in d)$('#pz').close();
  else if('pzs'in d){const v=$('#pz'),p=[...v.querySelectorAll('[aria-pressed=true]')].map(x=>x.textContent),t=$('#pk').value.trim();if(!p.length&&!t){$('#pm').textContent='Pasirink priežastį arba parašyk komentarą.';return}v.close();rasykP(v.dataset.id,{p,k:t});if(dabar!=='nustatymai')pranesk('Išsaugota. Visas sąrašas yra nustatymuose.')}
  else if(d.ptr){rasykP(d.ptr,{p:[],k:'',x:1});$('main h1')?.focus({preventScroll:true})}
  else if('pkop'in d||'pgit'in d){const L=sarasas(),g='pgit'in d;if(g&&!iGit(L)[1])return;try{await navigator.clipboard.writeText('Pasirodo, pastabos apie korteles\n\n'+tekstu(L));pranesk('Sąrašas nukopijuotas')}catch{pranesk('Nukopijuoti nepavyko')}}
  else if(d.tsr!==undefined){tema=d.tsr;naujasSr();location.hash=spelioti?'spek':'srautas'}
  else if(d.spek!==undefined){const i=+d.spek;sr[i].n=+d.n;pamatyk(sr[i].id);perpiesk(i,'h2')}
  else if(d.kelk)kelk(d.kelk);
  else if(d.eik)lapas(+d.eik);
  else if(d.mano){const y=!mano.has(d.mano);mano[y?'add':'delete'](d.mano);store.set('mano',[...mano]);document.querySelectorAll(`[data-mano="${CSS.escape(d.mano)}"]`).forEach(b=>{b.setAttribute('aria-pressed',y);b.textContent=y?'Išsaugota':'Išsaugoti'})}
  else if('vta'in d||'vne'in d){const k=P[sr[sri]?.id];if(!k||sauk)return;'vta'in d?ivertink(k,'taip'):kodel(k)}
  else if('prz'in d)b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
  else if('vuz'in d)$('#vd').close();
  else if('vis'in d){const v=$('#vd'),k=P[v.dataset.id];v.close();ivertink(k,'ne',[...v.querySelectorAll('[data-prz][aria-pressed=true]')].map(x=>x.textContent),$('#vk').value.trim())}
  else if('vpr'in d||'vst'in d||d.vei){const n=!('vst'in d);if(n!==vert||d.vei){vert=n;store.set('vert',vert);rezimas();tema='';naujasSr();if(d.vei)iterpk(d.vei)}location.hash=spelioti?'spek':'srautas'}
  else if(d.dalapp!==undefined){
    const u='https://augustte.github.io/pasirodo/';
    try{if(navigator.share){await navigator.share({title:'Pasirodo',text:'Pasirodo: įdomūs patikrinti faktai lietuviškai',url:u});return}}catch(e){if(e.name==='AbortError')return}
    try{await navigator.clipboard.writeText(u);$('#men').close();pranesk('Programėlės nuoroda nukopijuota')}catch{$('#men').close();pranesk('Nukopijuoti nepavyko')}}
  else if(d.dalis){const k=P[d.dalis],u=NUORODA+'#'+k.id;if(navigator.share){navigator.share({title:'Pasirodo',text:Did(k.antraste),url:u}).catch(()=>{});return}try{await navigator.clipboard.writeText(`Pasirodo, ${k.antraste}.\n${NUORODA}#${k.id}`);pranesk('Faktas ir nuoroda nukopijuoti')}catch{pranesk('Nukopijuoti nepavyko')}}
  else if('daugiau'in d){kiek+=24;rez()}
  else if(d.sp!==undefined){zaid.at=+d.sp;zaisk(1)}
  else if('kitas'in d){zaid.n++;zaid.at=null;zaisk(1)}
  else if('dar'in d){zaid={id:zaid.id,n:0,at:null};zaisk(1)}
});
// Iš kolekcijos ar paieškos atverta kortelė rodoma nuo pradžios.
document.addEventListener('click',e=>{const a=e.target.closest('a.card');if(a)delete vietos[a.hash.slice(1)]},true);
document.addEventListener('scroll',e=>{if(e.target.classList?.contains('feed'))tel()?virsus():pakilk()},true);
document.addEventListener('input',e=>{const t=e.target;if('karstis'in t.dataset)kait(t.closest('.sl'),+t.value);if('saule'in t.dataset)lenk(t.closest('.sl'),t.value/100);if(e.target.id==='ieska'){ieska=e.target.value;kiek=24;rez()}});
document.addEventListener('submit',async ev=>{
  if(ev.target.id==='vf'){ev.preventDefault();const t=$('#vp').value.trim(),b=ev.target.querySelector('button');if(!t)return;
    if(!db||!pastabos){$('#vm').textContent='Duomenų bazė dar nepasiekiama. Pabandyk po kelių sekundžių.';return}
    b.disabled=true;$('#vm').textContent='Įrašoma…';try{const s=[...pastabos,{k:t,l:new Date().toISOString()}].slice(-300);await db.doc('vertinimai/programele').set({sarasas:s});pastabos=s;$('#vp').value='';vertinimas();$('#vm').textContent='Pastaba išsaugota.'}catch{b.disabled=false;$('#vm').textContent='Įrašyti nepavyko. Pabandyk dar kartą.'}return}
  if(ev.target.id!=='forma')return;ev.preventDefault();const i=$('#f-tema'),m=$('#msg'),b=ev.target.querySelector('button'),v=i.value.trim();if(!v)return;
  if(!db||!as_){m.textContent='Eilė šiuo metu nepasiekiama. Prisijunk prie Claude ir pabandyk dar kartą.';return}
  b.disabled=true;m.textContent='Įrašoma…';
  try{const ref=db.doc('temos/'+as_),yra=(await ref.get()).data()?.sarasas||[];await ref.set({sarasas:[...yra,{tema:v,lygis:$('#f-lyg').value,busena:'laukia',sukurta:new Date().toISOString()}].slice(-100)});i.value='';m.textContent='Tema eilėje. Ačiū!'}
  catch{m.textContent='Įrašyti nepavyko: siūlyti gali tik prisijungę žmonės, kuriems „Pasirodo“ leidžia rašyti.'}
  b.disabled=false;
});
window.claude?.hot?.snapshot?.(()=>({sp:spelioti,tema,ieska,sr:sr.slice(0,sri+8),sri,f:$('#f-tema')?.value||''}));
const pradek=async d=>{
  try{const[a,b,z,g]=await Promise.all(['korteles.json','saltiniai.json','schemos.json','zenklai.svg'].map(f=>fetch(f).then(r=>{if(!r.ok)throw 0;return f.endsWith('svg')?r.text():r.json()})));Z=z;$('#zenklai').innerHTML=g;
    K=a;K.forEach((k,i)=>k.nr??=i+1);P=Object.fromEntries(K.map(k=>[k.id,k]));S=Object.fromEntries(b.map(x=>[x.id,x]));perkelk();
    rezimas();spelioti=!!d?.sp&&!vert;tema=d?.tema||'';ieska=d?.ieska||'';sr=(d?.sr||[]).filter(s=>P[s.id]?.tekstai[lyg]&&(s.r!=='sp'||P[s.id].ats&&s.o));sri=Math.min(d?.sri||0,Math.max(0,sr.length-1));eik();if(d?.f&&$('#f-tema'))$('#f-tema').value=d.f;
  }catch(e){console.error(e);main.innerHTML='<div class="empty in"><h2>Kortelių įkelti nepavyko</h2><p>Atnaujink puslapį ir pabandyk dar kartą.</p></div>'}
  // Pasiūlymas įrašomas į savo dokumentą temos/<id>. Visą eilę mato tik savininkas ir redaktoriai, kiti tik savo įrašus.
  try{const[d_,u]=await Promise.all(['db','user'].map(n=>window.claude?.use?.(n)));as_=await u?.id?.()||null;db=d_||null;
    const g=u?!!await u.canEdit?.():gali;ilga=1;if(g!==gali){gali=g;store.set('gali',g);if(!g&&vert){vert=false;rezimas();naujasSr()}if(!g||dabar==='vertinimas'||dabar==='tikriname'||dabar==='nustatymai'){const f=$('#f-tema')?.value;eik();if(f&&$('#f-tema'))$('#f-tema').value=f}}else if(dabar==='vertinimas')vertinimas();
    if(db&&gali)db.collection('vertinimai').limit(1000).onSnapshot(s=>{
      if(s.metadata.fromCache)return;const yra={};s.docs.forEach(x=>{const y=x.data();if(x.id==='programele')pastabos=[...y.sarasas||[]];else if(x.id.startsWith('z-')){const i=x.id.slice(2);if(!PS[i]||y.l>PS[i].l)PS[i]=y}else yra[x.id]=y});pastabos??=[];
      for(const i in V)if(V[i].n&&!(yra[i]&&yra[i].l>V[i].l))yra[i]=V[i];
      V=yra;store.set('vertinimai',V);store.set('pastabos',PS);juosta();if(dabar==='nustatymai')nustatymai();if(dabar==='vertinimas'&&document.activeElement?.id!=='vp')vertinimas();siusk()},()=>{nepav=true;juosta()});
    const rik=s=>{eile=s.map(x=>x.data()).filter(Boolean).flatMap(x=>x.sarasas||[x]).filter(x=>x.busena==='laukia').sort((a,b)=>String(b.sukurta).localeCompare(String(a.sukurta)));rodykEile()};
    if(db){if(await u?.canEdit?.())db.collection('temos').onSnapshot(s=>rik(s.docs),()=>{});else if(as_)db.doc('temos/'+as_).onSnapshot(s=>rik([s]),()=>{})}}catch{}
};
window.claude?.hot?.ready?window.claude.hot.ready(pradek):pradek(window.claude?.hot?.data);
}
