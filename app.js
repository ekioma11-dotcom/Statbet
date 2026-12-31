(()=>{
const C=window.CONFIG||{};let lang="fr";try{lang=localStorage.lang||((navigator.language||"fr").startsWith("en")?"en":"fr")}catch(e){}
const T={fr:{tab:"Matchs",title:"Matchs du jour",refresh:"Actualiser",none:"Aucun match aujourd’hui.",ad:"Publicité",like:"J’aime",views:"vues",share:"Partager",copy:"Copier le code",done:"Code copié",odds:"Voir les cotes sur le bookmaker",form:"Forme récente",h2h:"Confrontations directes",prob:"Probabilités 1 / N / 2",avg:"Cotes moyennes",na:"Non disponible",install:"Installer l’application StatBet",legal:"18+ uniquement. Les paris comportent un risque de perte et de dépendance. Une analyse n’est jamais une garantie. Liens partenaires : StatBet peut être rémunéré. Besoin d’aide ? Parlez à un proche ou à un professionnel de santé.",demo:"Source gratuite sans direct : scores mis à jour avec retard."},
en:{tab:"Matches",title:"Today’s matches",refresh:"Refresh",none:"No matches today.",ad:"Advertisement",like:"Like",views:"views",share:"Share",copy:"Copy code",done:"Code copied",odds:"See odds at the bookmaker",form:"Recent form",h2h:"Head to head",prob:"Probabilities 1 / X / 2",avg:"Average odds",na:"Not available",install:"Install the StatBet app",legal:"18+ only. Betting carries a risk of loss and addiction. An analysis is never a guarantee. Partner links: StatBet may be paid. Need help? Talk to someone you trust or a health professional.",demo:"Free source without live data: scores arrive with a delay."}};
const t=k=>T[lang][k],el=(tag,cls,html="")=>{const n=document.createElement(tag);n.className=cls;n.innerHTML=html;return n};
document.head.append(el("style","",".ad{border:1px dashed #8881b8;border-radius:12px;padding:10px;text-align:center;font-size:.75rem;margin:8px 0}#ban{position:fixed;left:0;right:0;bottom:calc(56px + env(safe-area-inset-bottom,0px));height:50px;margin:0;background:var(--card);border-radius:0}body{padding-bottom:130px}.soc{display:flex;gap:6px}.soc button{font-size:.8rem}"));
const base="https://www.gstatic.com/firebasejs/10.12.2/";
const cloud=(async()=>{if(!C.firebase||!C.firebase.projectId)return null;try{const [A,F]=await Promise.all([import(base+"firebase-app.js"),import(base+"firebase-firestore.js")]);return{F,db:F.getFirestore(A.initializeApp(C.firebase))}}catch(e){return null}})();
const sec=el("section",""),main=document.querySelector("main"),nav=document.querySelector("nav");sec.hidden=true;main.append(sec);
const index=document.querySelectorAll("section").length-1,nb=el("button","");nb.onclick=()=>{tab(index);rafraichir();if(jour==auj)feed()};nav.prepend(nb);
/* <!-- INSÉRER CODE PUB ICI : bannière fixe (AdSense / Adsterra) --> */
const ban=el("div","ad");ban.id="ban";document.body.append(ban);
const inst=el("button",""),legal=el("p",""),lg=el("button","");main.append(inst,legal,lg);inst.hidden=true;let prompt_;
addEventListener("beforeinstallprompt",e=>{e.preventDefault();prompt_=e;inst.hidden=false});
inst.onclick=async()=>{if(prompt_){prompt_.prompt();await prompt_.userChoice;prompt_=null;inst.hidden=true}};
const api=async(q,sp)=>{const k="api:"+(sp||"")+q;let old=null;try{old=JSON.parse(localStorage[k])}catch(e){}
 if(old&&Date.now()-old.t<9e5)return old.d;
 let quota=false;try{quota=localStorage["quota"+(sp||"")]==new Date().toISOString().slice(0,10)}catch(e){}
 if(quota)throw{quota:true};
 const r=await fetch(C.apiProxy&&!sp?C.apiProxy.replace(/\/$/,"")+"/"+q:(sp?`https://v1.${sp}.api-sports.io/`:"https://v3.football.api-sports.io/")+q,C.apiProxy&&!sp?{}:{headers:{"x-apisports-key":C.apiKey}}),j=await r.json().catch(()=>({})),er=j.errors&&Object.keys(j.errors).length?j.errors:null;
 if(r.status==429||(er&&(er.requests||er.rateLimit))){if(er&&er.requests)try{localStorage["quota"+(sp||"")]=new Date().toISOString().slice(0,10)}catch(e){}throw{quota:true}}
 if(!r.ok||er)throw{msg:er?Object.values(er).join(" "):"HTTP "+r.status};
 try{Object.keys(localStorage).filter(x=>x.startsWith("api:")).forEach(x=>{if(Date.now()-JSON.parse(localStorage[x]).t>9e5)localStorage.removeItem(x)});localStorage[k]=JSON.stringify({t:Date.now(),d:j.response})}catch(e){}
 return j.response};
window.social=social;function social(card,id,title,summary){const box=el("div","soc"),v=el("p",""),like=el("button",""),sh=el("button",""),wa=el("button","","WhatsApp"),fb=el("button","","Facebook");box.append(like,sh,wa,fb);card.append(v,box);
 let seen=false;try{seen=!!localStorage["like:"+id]}catch(e){}
 let local={views:0,likes:0},remote=null;try{local=JSON.parse(localStorage["cpt:"+id])||local}catch(e){}
 const show=()=>{const d=remote||local;v.textContent=`${d.views||0} ${t("views")}${remote?"":lang=="fr"?" (cet appareil)":" (this device)"}`;like.textContent=`♥ ${t("like")} ${d.likes||0}`;like.disabled=seen};
 const inc=k=>{local[k]=(local[k]||0)+1;try{localStorage["cpt:"+id]=JSON.stringify(local)}catch(e){}show();
  cloud.then(c=>c&&c.F.setDoc(c.F.doc(c.db,"matchs",id),{[k]:c.F.increment(1)},{merge:true})).catch(e=>console.warn("Firestore",e.code))};
 cloud.then(c=>c&&c.F.onSnapshot(c.F.doc(c.db,"matchs",id),{includeMetadataChanges:true},s=>{if(s.exists()&&!s.metadata.fromCache&&!s.metadata.hasPendingWrites){remote=s.data();show()}},e=>{remote=null;show();console.warn("Firestore",e.code)}));
 inc("views");
 like.onclick=()=>{seen=true;try{localStorage["like:"+id]=1}catch(e){}like.disabled=true;inc("likes")};
 const url=location.origin+location.pathname,txt=()=>`StatBet : ${title}. ${summary()} ${url}`;
 sh.textContent=t("share");sh.onclick=()=>navigator.share?navigator.share({text:txt()}).catch(()=>{}):navigator.clipboard.writeText(txt());
 wa.onclick=()=>open("https://wa.me/?text="+encodeURIComponent(txt()),"_blank","noopener");
 fb.onclick=()=>open("https://www.facebook.com/sharer/sharer.php?u="+encodeURIComponent(url),"_blank","noopener");
 if(C.partnerUrl){const b=el("button","",t("odds")+" · 18+");b.onclick=()=>open(C.partnerUrl,"_blank","noopener,sponsored");card.append(b);
  if(C.promoCode){const c=el("button","",`${t("copy")} : ${esc(C.promoCode)}`);c.onclick=()=>navigator.clipboard.writeText(C.promoCode).then(()=>c.textContent=t("done"));card.append(c)}}}
async function detail(card,f){const d=el("div","",'…');card.append(d);let resume="";
 try{const [p]=await api("predictions?fixture="+f.fixture.id),pc=p.predictions.percent,h=p.teams.home,a=p.teams.away;
  resume=`1 ${pc.home}, N ${pc.draw}, 2 ${pc.away}.`;
  let odds=t("na");try{const [o]=await api("odds?fixture="+f.fixture.id+"&bet=1"),s={};o.bookmakers.forEach(b=>b.bets[0].values.forEach(x=>(s[x.value]=s[x.value]||[]).push(+x.odd)));odds=Object.entries(s).map(([k,l])=>`${k} ${(l.reduce((m,n)=>m+n,0)/l.length).toFixed(2)}`).join(" · ")}catch(e){}
  d.innerHTML=`<p><b>${t("prob")}</b> : ${esc(resume)}</p><p><b>${t("form")}</b> : ${esc(String(h.league&&h.league.form||"").slice(-5)||t("na"))} / ${esc(String(a.league&&a.league.form||"").slice(-5)||t("na"))}</p><p><b>${t("h2h")}</b></p>${(p.h2h||[]).slice(0,5).map(m=>`<p>${esc(m.teams.home.name)} ${Number(m.goals.home)} – ${Number(m.goals.away)} ${esc(m.teams.away.name)}</p>`).join("")||t("na")}<p><b>${t("avg")}</b> : ${esc(odds)}</p>`}catch(e){d.textContent=t("na")}
 social(card,"af"+f.fixture.id,f.teams.home.name+" – "+f.teams.away.name,()=>resume)}
let sport="";const SPORTS=[["","Football"],["basketball","Basketball"],["hockey","Hockey"],["baseball","Baseball"],["rugby","Rugby"],["handball","Handball"],["volleyball","Volleyball"],["american-football","Football américain"]];
const pts=x=>x&&typeof x=="object"?x.total:x,autre=g=>{const c=g.game||g,st=c.status.short;const d=g.game?new Date(c.date.timestamp*1000):new Date(c.date),h=pts(g.scores.home),a=pts(g.scores.away);
 return{h:g.teams.home.name,a:g.teams.away.name,hl:g.teams.home.logo,al:g.teams.away.logo,comp:(g.country&&g.country.name?g.country.name+" · ":"")+g.league.name,live:!["NS","FT","AOT","AP","CANC","POST","PST","AET"].includes(st),mid:h!=null?Number(h)+" – "+Number(a):d.toLocaleTimeString(lang,{hour:"2-digit",minute:"2-digit"}),open:e=>e.textContent="Ouvrez les autres onglets pour les informations de ce match."}};
let jour=new Date().toLocaleDateString("en-CA"),direct=false;
const LIVE=["1H","HT","2H","ET","BT","P","LIVE","INT"],iso=d=>d.toLocaleDateString("en-CA");
document.head.append(el("style","",`.lv{background:#fff;color:#333;border-radius:6px;padding:0 0 8px}.lv button{width:auto;margin:0;background:none;color:#555;border-radius:0;font-weight:400}
.dates{display:flex;border-bottom:1px solid #ddd}.dates button{flex:1;padding:8px 0;font-size:.75rem;text-transform:uppercase}.dates button.on{border-bottom:4px solid #3a7d1e;color:#111;font-weight:700}.dates b{display:block;font-size:1.3rem}
.lv .f{display:flex;justify-content:space-around;align-items:center;padding:8px;background:#f7f7f7;flex-wrap:wrap}.lv .f button.on{color:#3a7d1e;font-weight:700}.lv input{width:auto;background:#fff;color:#333}
.zc{background:#2a1f74;color:#fff;padding:10px;font-weight:700;font-size:1.1rem;margin-top:10px}.zp{background:#ffc247;color:#1d1845;padding:7px 12px;font-weight:700}.lg{background:#f4f4f4;padding:12px;font-weight:700;text-transform:uppercase;border-top:8px solid #fff}
.lv .mt{display:grid;grid-template-columns:1fr 70px 1fr;gap:8px;align-items:center;width:100%;padding:14px 8px;border-bottom:1px solid #e5e5e5;color:#222}
.mt span:first-child{text-align:right}.mt span:last-child{text-align:left}.mt b{font-size:1.25rem;text-align:center;font-weight:400}.mt img{width:24px;height:24px;vertical-align:middle;margin:0 4px}
.det{padding:8px 12px;border-bottom:2px solid #3a7d1e}.det p{color:#555}.det button{background:#eee!important;border-radius:6px!important;margin:4px 2px!important;padding:8px}`));
async function feed(){const fr=lang=="fr",voulu=jour,seul=direct;sec.innerHTML="";const box=el("div","lv"),dates=el("div","dates"),filtres=el("div","f"),list=el("div","");const choix=el("select","");for(const[v,n]of SPORTS){const o=el("option","",n);o.value=v;choix.append(o)}choix.value=sport;choix.onchange=()=>{sport=choix.value;direct=false;feed()};box.append(choix,dates,filtres,list);sec.append(box);
 for(let k=-3;k<=3;k++){const d=new Date();d.setDate(d.getDate()+k);const v=iso(d),b=el("button",v==jour?"on":"",`${d.toLocaleDateString(lang,{weekday:"short"})}<b>${d.getDate()}</b>${k?d.toLocaleDateString(lang,{month:"short"}):fr?"auj.":"today"}`);b.onclick=()=>{jour=v;direct=false;feed()};dates.append(b)}
 list.textContent="…";let M=[],note="",demo=false;
 if(sport)try{M=(await api("games?date="+voulu,sport)).map(autre)}catch(e){note=e.quota?"Limite d’API-Sports atteinte pour ce sport.":"API-Sports indisponible : "+(e.msg||"réseau")}
 else if(C.apiKey||C.apiProxy)try{const r=await api(`fixtures?date=${voulu}&timezone=${Intl.DateTimeFormat().resolvedOptions().timeZone}`);
  M=r.map(f=>{const live=LIVE.includes(f.fixture.status.short);return{f,h:f.teams.home.name,a:f.teams.away.name,hl:f.teams.home.logo,al:f.teams.away.logo,comp:f.league.country+" · "+f.league.name,live,
   mid:f.goals.home!=null?Number(f.goals.home)+" – "+Number(f.goals.away):new Date(f.fixture.date).toLocaleTimeString(lang,{hour:"2-digit",minute:"2-digit"}),
   open:d=>detail(d,f)}})}catch(e){demo=e.quota;note=e.quota?(fr?"Limite d’API-Sports atteinte : réessayez plus tard.":"API-Sports limit reached: try again later."):(fr?"API-Sports indisponible : ":"API-Sports unavailable: ")+(e.msg||"réseau / network")}
 if(!M.length&&!sport){M=(typeof L!="undefined"?L:[]).map((m,i)=>[m,i]).filter(([m])=>m.date==voulu).map(([m,i])=>({date:m.date,h:m.a,a:m.b,comp:m.c,mid:m.s?Number(m.s[0])+" – "+Number(m.s[1]):"–",open:d=>{social(d,("of"+m.date+m.a+m.b).replace(/[^\w-]/g,""),m.a+" – "+m.b,()=>"");const b=el("button","","Voir l’analyse");b.onclick=()=>{tab(0);ouvrir(i)};d.prepend(b)}}));if(M.length&&!note)note=t("demo")}
 if(!M.length&&demo)M=[["A","B","2 – 1"],["C","D","0 – 0"]].map(([a,b,s])=>({h:(fr?"Équipe ":"Team ")+a,a:(fr?"Équipe ":"Team ")+b,mid:s,comp:"DÉMO : "+(fr?"matchs fictifs":"fictional matches"),open:d=>d.textContent=fr?"Match fictif.":"Fictional match."}));
 if(voulu!=jour||seul!=direct)return;
 const tous=el("button",seul?"":"on",`${fr?"tous":"all"} (${M.length})`),dir=el("button",seul?"on":"",`${fr?"en direct":"live"} (${M.filter(m=>m.live).length})`),cal=el("input","");cal.type="date";cal.value=jour;
 tous.onclick=()=>{direct=false;feed()};dir.onclick=()=>{direct=true;feed()};cal.onchange=()=>{if(cal.value){jour=cal.value;feed()}};filtres.append(tous,dir,cal);
 list.textContent="";let maj=Date.now();try{maj=JSON.parse(localStorage["api:"+sport+`fixtures?date=${voulu}&timezone=${Intl.DateTimeFormat().resolvedOptions().timeZone}`]).t}catch(e){}
 if(!note&&!sport)list.append(el("p","det",(fr?"Données actualisées à ":"Data updated at ")+new Date(maj).toLocaleTimeString(lang,{hour:"2-digit",minute:"2-digit"})));if(note)list.append(el("p","det",esc(note)));
 const G={};for(const m of M)if(!seul||m.live)(G[m.comp]=G[m.comp]||[]).push(m);let n=0;
 const img=u=>u&&/^https:\/\//.test(u)?`<img alt="" loading="lazy" src="${esc(u)}">`:"";
 let vc="",vp="";const ordre=Object.entries(G).map(([c,l])=>({...classer(c),l})).sort((a,b)=>a.i-b.i||a.pays.localeCompare(b.pays)||a.ligue.localeCompare(b.ligue));
 for(const {cont,pays,ligue,l} of ordre){if(cont!=vc){vc=cont;vp="";list.append(el("div","zc",esc(cont)))}if(pays!=vp){vp=pays;list.append(el("div","zp",esc(pays)))}list.append(el("div","lg",esc(ligue)));for(const m of l){
  const row=el("button","mt",`<span>${esc(m.h)}${img(m.hl)}</span><b>${m.mid}</b><span>${img(m.al)}${esc(m.a)}</span>`);let d=null;
  row.onclick=()=>{window.sel=m;if(window.analyser){tab(0);window.analyser(m);return}if(d){d.hidden=!d.hidden;return}d=el("div","det");row.after(d);m.open(d)};list.append(row);
  /* <!-- INSÉRER CODE PUB ICI : bloc natif tous les 3 matchs --> */if(++n%3==0)list.append(el("div","ad",t("ad")))}}
 if(!n)list.append(el("p","det",t("none")));
 const rech=el("input","");rech.type="search";rech.placeholder=fr?"Nom d’une équipe":"Team name";rech.value=cherche;rech.style="width:100%;margin:8px 0";rech.oninput=()=>{cherche=rech.value;filtrer(list)};filtres.append(rech);if(cherche)filtrer(list)}
let cherche="";const CONT=[["Compétitions internationales", ["World"]], ["Europe", ["Albania", "Andorra", "Armenia", "Austria", "Azerbaijan", "Belarus", "Belgium", "Bosnia", "Bulgaria", "Croatia", "Cyprus", "Czech-Republic", "Denmark", "England", "Estonia", "Faroe-Islands", "Finland", "France", "Georgia", "Germany", "Gibraltar", "Greece", "Hungary", "Iceland", "Ireland", "Israel", "Italy", "Kazakhstan", "Kosovo", "Latvia", "Liechtenstein", "Lithuania", "Luxembourg", "Macedonia", "Malta", "Moldova", "Montenegro", "Netherlands", "Northern-Ireland", "Norway", "Poland", "Portugal", "Romania", "Russia", "San-Marino", "Scotland", "Serbia", "Slovakia", "Slovenia", "Spain", "Sweden", "Switzerland", "Turkey", "Ukraine", "Wales", "Angleterre", "Espagne", "Allemagne", "Italie", "Pays-Bas"]], ["Amérique du Sud", ["Argentina", "Bolivia", "Brazil", "Chile", "Colombia", "Ecuador", "Paraguay", "Peru", "Uruguay", "Venezuela"]], ["Afrique", ["Algeria", "Angola", "Benin", "Botswana", "Burkina-Faso", "Burundi", "Cameroon", "Congo", "Congo-DR", "Egypt", "Ethiopia", "Gabon", "Gambia", "Ghana", "Guinea", "Ivory-Coast", "Kenya", "Lesotho", "Liberia", "Libya", "Malawi", "Mali", "Mauritania", "Mauritius", "Morocco", "Mozambique", "Namibia", "Niger", "Nigeria", "Rwanda", "Senegal", "Somalia", "South-Africa", "Sudan", "Tanzania", "Togo", "Tunisia", "Uganda", "Zambia", "Zimbabwe"]], ["Amérique du Nord et centrale", ["Antigua-And-Barbuda", "Aruba", "Barbados", "Belize", "Bermuda", "Canada", "Costa-Rica", "Cuba", "Curacao", "Dominican-Republic", "El-Salvador", "Guadeloupe", "Guatemala", "Haiti", "Honduras", "Jamaica", "Mexico", "Nicaragua", "Panama", "Suriname", "Trinidad-And-Tobago", "USA"]], ["Asie", ["Bahrain", "Bangladesh", "Bhutan", "Cambodia", "China", "Chinese-Taipei", "Hong-Kong", "India", "Indonesia", "Iran", "Iraq", "Japan", "Jordan", "Kuwait", "Kyrgyzstan", "Laos", "Lebanon", "Macao", "Malaysia", "Maldives", "Mongolia", "Myanmar", "Nepal", "Oman", "Pakistan", "Palestine", "Philippines", "Qatar", "Saudi-Arabia", "Singapore", "South-Korea", "Syria", "Tajikistan", "Thailand", "Turkmenistan", "United-Arab-Emirates", "Uzbekistan", "Vietnam", "Yemen"]], ["Océanie", ["Australia", "Fiji", "New-Zealand"]]];
function classer(comp){const [a,...r]=comp.split(" · "),pays=a.trim(),k=pays.replace(/ /g,"-");let i=CONT.findIndex(c=>c[1].includes(k));if(i<0)i=CONT.length;return{i,cont:i<CONT.length?CONT[i][0]:"Autres",pays:pays=="World"?"International":pays,ligue:r.join(" · ")||pays}}
function filtrer(list){const n=x=>x.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),q=n(cherche.trim());let titre=null;
 for(const e of Array.from(list.children||[])){if(e.className=="lg"){titre=e;e.style.display=q?"none":""}else if(e.className=="mt"){const ok=!q||n(e.textContent).includes(q);e.style.display=ok?"":"none";if(ok&&titre)titre.style.display=""}else if(e.className=="det"||e.className=="ad"||e.className=="zc"||e.className=="zp")e.style.display=q?"none":""}}
let auj=new Date().toLocaleDateString("en-CA");
const rafraichir=()=>{const d=new Date().toLocaleDateString("en-CA"),nouveau=d!=auj;if(nouveau){if(jour==auj)jour=d;auj=d}
 if(!document.hidden&&!sec.hidden&&jour==auj&&(nouveau||!(sec.querySelector&&sec.querySelector("div.det:not([hidden])"))))feed()};
setInterval(rafraichir,9e5);document.addEventListener&&document.addEventListener("visibilitychange",rafraichir);
function paint(){document.documentElement.lang=lang;nb.textContent=t("tab");ban.textContent=t("ad");inst.textContent=t("install");legal.textContent=t("legal");lg.textContent=lang=="fr"?"English":"Français";feed()}
lg.onclick=()=>{lang=lang=="fr"?"en":"fr";try{localStorage.lang=lang}catch(e){}paint()};
paint();tab(index);setTimeout(()=>{if(!C.apiKey&&!C.apiProxy)feed()},4000);
})();
