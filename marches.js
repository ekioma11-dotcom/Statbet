(()=>{
const css=document.createElement("style");css.textContent=`.a0>*:not(.mk){display:none!important}.mk details{background:#f2f2f2;color:#111;margin:0}.mk summary{display:flex;justify-content:space-between;padding:16px 4px;text-transform:uppercase;list-style:none;cursor:pointer}.mk summary::after{content:"⌄";color:#888;font-size:1.3rem}.mk details[open] summary::after{content:"⌃"}.mk details>div{background:#fff;padding:4px 10px}.mk .r span{color:#333}.mk .r b{color:#2a1f74}`;document.head.append(css);
const pc=v=>(100*Math.min(1,v)).toFixed(1).replace(".",",")+" % · cote "+(v>.001?(1/Math.min(1,v)).toFixed(2).replace(".",","):"> 1000"),N=z=>String(z).replace(".",","),S=["1","N","2"],sg=z=>z>0?0:z<0?2:1;
const li=(a,b)=>`<div class="r"><span>${a}</span><b>${b}</b></div>`;
const acc=(t,c)=>`<details><summary>${t}</summary><div>${c||"<p>Non disponible : données insuffisantes pour ce match.</p>"}</div></details>`;
const AUTRES=["Corners 1re mi-temps","Corners 2e mi-temps","Tirs cadrés","Tirs vers le but","Hors-jeu","Fautes","Poteaux et barres transversales","Possession de balle","Remplacements","Touches","Dégagements de but","Sauvetages","Dribbles","Combats aériens","Interceptions","Passes","Buts attendus","Statistiques des joueurs","Première chose à arriver","Événements rapides","Contrôles VAR","Équipe médicale","Paris spéciaux"];
function cartons(t,l){if(l==null)return"";const p=[Math.exp(-l)];for(let i=1;i<20;i++)p[i]=p[i-1]*l/i;return`<p>${t} : ${l.toFixed(2).replace(".",",")} attendu(s)</p>`+[.5,1.5,2.5,3.5,4.5].map(k=>{const q=p.reduce((n,v,i)=>n+(i>k?v:0),0);return li("Plus de "+N(k),pc(q))+li("Moins de "+N(k),pc(1-q))}).join("")}
function liste(x,y,s,h,a,corners,k){k=k||{};const ok=x!=null,half=ok&&s!=null;let C=[],F=[];
 const po=l=>{const r=[Math.exp(-l)];for(let i=1;i<11;i++)r[i]=r[i-1]*l/i;return r};
 if(ok){const p=po(x),q=po(y);for(let i=0;i<11;i++)for(let j=0;j<11;j++)F.push([i,j,p[i]*q[j]])}
 if(half){const p=po(x*s),q=po(y*s),r=po(x*(1-s)),u=po(y*(1-s));for(let i=0;i<9;i++)for(let j=0;j<9;j++)for(let k=0;k<9;k++)for(let l=0;l<9;l++){const v=p[i]*q[j]*r[k]*u[l];if(v>1e-10)C.push([i,j,k,l,v])}}
 const tot=F.reduce((n,c)=>n+c[2],0),th=C.reduce((n,c)=>n+c[4],0),P=f=>F.reduce((n,c)=>n+(f(c[0],c[1])?c[2]:0),0)/tot,Q=f=>C.reduce((n,c)=>n+(f(...c)?c[4]:0),0)/th;
 const G1=half?(f=>Q((i,j)=>f(i,j))):null,G2=half?(f=>Q((i,j,k,l)=>f(k,l))):null,R=(n,f,G=P)=>li(n,pc(G(f)));
 const trois=G=>G?R(h,(i,j)=>i>j,G)+R("Nul",(i,j)=>i==j,G)+R(a,(i,j)=>i<j,G):"";
 const ou=(G,g,L)=>G?L.map(l=>R("Plus de "+N(l),(i,j)=>g(i,j)>l,G)+R("Moins de "+N(l),(i,j)=>g(i,j)<l,G)).join(""):"";
 const gg=G=>G?R("GG (les deux marquent)",(i,j)=>i&&j,G)+R("NG",(i,j)=>!(i&&j),G):"";
 const sc=(G,max)=>{if(!G)return"";const r=[];for(let i=0;i<=max;i++)for(let j=0;j<=max;j++)r.push([i+" – "+j,G((u,v)=>u==i&&v==j)]);return r.sort((u,v)=>v[1]-u[1]).map(z=>li(z[0],pc(z[1]))).join("")+li("Tout autre score",pc(Math.max(0,1-r.reduce((n,z)=>n+z[1],0))))};
 const all=[.5,1.5,2.5,3.5,4.5,5.5,6.5],som=(i,j)=>i+j,res=ok?[["1",(i,j)=>i>j],["N",(i,j)=>i==j],["2",(i,j)=>i<j],["1X",(i,j)=>i>=j],["X2",(i,j)=>i<=j],["12",(i,j)=>i!=j]]:[];
 const P1=ok?P:null;
 let asie="";if(ok)for(let k=-2;k<=2;k+=.25){const v=[0,0,0,0,0];for(const c of F){const z=c[0]-c[1]+k;v[z>=.5?0:z>0?1:z==0?2:z>-.5?3:4]+=c[2]/tot}asie+=`<p><b>${h} ${k>0?"+":""}${N(k)}</b></p>`+["Gain","Demi-gain","Remboursé","Demi-perte","Perte"].map((n,i)=>v[i]?li(n,pc(v[i])):"").join("")}
 const ht=half?S.map((u,i)=>S.map((v,j)=>li(u+" / "+v,pc(Q((a1,b1,a2,b2)=>sg(a1-b1)==i&&sg(a1+a2-b1-b2)==j)))).join("")).join(""):"";
 const prol=half?["M1","M1 = M2","M2"].map((n,i)=>[n,i]):[];
 const z=Math.exp(-(x+y));
 return[["1X2",trois(P1)],["1X2 HT/FT",ht],["1X2 à la mi-temps",trois(G1)],["1X2 2e mi-temps",trois(G2)],
 ["Double chance",res.slice(3).map(([n,f])=>R(n,f)).join("")],
 ["Buts totaux",ou(P1,som,all)],["Buts totaux mi-temps",ou(G1,som,[.5,1.5,2.5,3.5])],["Buts totaux 2e mi-temps",ou(G2,som,[.5,1.5,2.5,3.5])],
 ["GG / NG",gg(P1)],["GG / NG mi-temps",gg(G1)],["GG / NG 2e mi-temps",gg(G2)],["Corners totaux",corners],
 ["Nombre de buts équipe à domicile",ou(P1,i=>i,[.5,1.5,2.5,3.5])],["Nombre de buts équipe à l’extérieur",ou(P1,(i,j)=>j,[.5,1.5,2.5,3.5])],
 ["Buts par équipe en 1re mi-temps",half?`<p><b>${h}</b></p>`+ou(G1,i=>i,[.5,1.5])+`<p><b>${a}</b></p>`+ou(G1,(i,j)=>j,[.5,1.5]):""],
 ["Buts par équipe en 2e mi-temps",half?`<p><b>${h}</b></p>`+ou(G2,i=>i,[.5,1.5])+`<p><b>${a}</b></p>`+ou(G2,(i,j)=>j,[.5,1.5]):""],
 ["Score exact",sc(P1,6)],["Score exact mi-temps",sc(G1,4)],["Score exact 2e mi-temps",sc(G2,4)],
 ["Remboursé si match nul",ok?li(h,pc(P((i,j)=>i>j)))+li(a,pc(P((i,j)=>i<j)))+li("Remboursement",pc(P((i,j)=>i==j))):""],
 ["Handicap européen",ok?[-2,-1,1,2].map(k=>{const n=(k>0?"+":"")+k;return R(n+" : 1",(i,j)=>i+k>j)+R(n+" : N",(i,j)=>i+k==j)+R(n+" : 2",(i,j)=>i+k<j)}).join(""):""],["Handicap asiatique",asie],
 ["Total pair / impair",ok?R("Pair",(i,j)=>(i+j)%2==0)+R("Impair",(i,j)=>(i+j)%2==1):""],
 ["Résultat et total de buts",res.map(([n,f])=>all.slice(1).map(l=>R(n+" et plus de "+N(l),(i,j)=>f(i,j)&&i+j>l)+R(n+" et moins de "+N(l),(i,j)=>f(i,j)&&i+j<l)).join("")).join("")],
 ["Résultat et GG / NG",res.map(([n,f])=>R(n+" et GG",(i,j)=>f(i,j)&&i&&j)+R(n+" et NG",(i,j)=>f(i,j)&&!(i&&j))).join("")],
 ["Mi-temps la plus prolifique",prol.map(([n,i])=>li(n,pc(Q((a1,b1,a2,b2)=>sg(a1+b1-a2-b2)==i)))).join("")],
 ["Résultat et M1 / M2",half?S.map((r,j)=>prol.map(([n,i])=>li(r+" et "+n,pc(Q((a1,b1,a2,b2)=>sg(a1+a2-b1-b2)==j&&sg(a1+b1-a2-b2)==i)))).join("")).join(""):""],
 ["Première équipe à marquer",ok&&x+y>0?li(h,pc(x/(x+y)*(1-z)))+li(a,pc(y/(x+y)*(1-z)))+li("Aucun but",pc(z)):""]
 ,["Cartons jaunes",cartons("Match",k.j)],["Cartons jaunes 1re mi-temps",cartons("1re mi-temps",k.j1)],["Cartons jaunes 2e mi-temps",cartons("2e mi-temps",k.j2)],["Cartons rouges",cartons("Match",k.r)],
 ...AUTRES.map(t=>[t,""])].map(([t,c])=>acc(t,c)).join("")}
window.listeMarches=liste;
const norm=t=>t.normalize("NFD").toLowerCase().replace(/\b(fc|afc|cf|sc)\b/g,"").replace(/[^a-z0-9]/g,""),eg=(a,b)=>norm(a).includes(norm(b))||norm(b).includes(norm(a));
function secours(m,date){if(typeof L=="undefined")return null;const ref=L.find(z=>z.date==date&&eg(z.a,m.h)&&eg(z.b,m.a));if(!ref)return null;
 const der=t=>L.filter(z=>z.s&&z.c==ref.c&&z.date<date&&(z.a==t||z.b==t)).sort((u,v)=>v.date.localeCompare(u.date)).slice(0,10),A=der(ref.a),B=der(ref.b),n=Math.min(A.length,B.length);if(n<8)return null;
 const moy=(l,t,pour)=>l.reduce((s,z)=>s+z.s[(z.a==t)==pour?0:1],0)/l.length;let un=0,tt=0;for(const z of[...A,...B])if(z.h){un+=z.h[0]+z.h[1];tt+=z.s[0]+z.s[1]}
 return{x:(moy(A,ref.a,true)+moy(B,ref.b,false))/2,y:(moy(B,ref.b,true)+moy(A,ref.a,false))/2,s:tt<20?null:(un+18)/(tt+40),n,src:"résultats openfootball"}}
function depuisAPI(d){const H=d.teams.home.league,A=d.teams.away.league,n=Math.min(H.fixtures.played.total,A.fixtures.played.total);if(n<8)return null;let un=0,tt=0;
 for(const T of[H,A])for(const c of["for","against"])for(const[t,v]of Object.entries(T.goals[c].minute||{})){const g=+v.total||0;tt+=g;if(parseInt(t)<45)un+=g}
 const carte=(c,un)=>{let n=0,vu=false;for(const T of[H,A])for(const[t,v]of Object.entries((T.cards&&T.cards[c])||{})){if(v.total!=null)vu=true;if(un==null||(parseInt(t)<45)==un)n+=(+v.total||0)/T.fixtures.played.total}return vu?n:null};
 return{k:{j:carte("yellow"),j1:carte("yellow",true),j2:carte("yellow",false),r:carte("red")},x:(+H.goals.for.average.home+ +A.goals.against.average.away)/2,y:(+A.goals.for.average.away+ +H.goals.against.average.home)/2,s:tt<20?null:(un+18)/(tt+40),n,src:"API-Sports"}}
const rang=(n,t,p,j,m)=>`<div class="r"><span>${eg(t,m.h)||eg(t,m.a)?"▶ ":""}${n}. ${esc(t)}</span><b>${p} pts · ${j} m.</b></div>`;
async function classement(m,date){if(m.f)try{const r=await api(`standings?league=${m.f.league.id}&season=${m.f.league.season}`);return r[0].league.standings.map(g=>g.map(t=>rang(t.rank,t.team.name,t.points,t.all.played,m)).join("")).join("<hr>")}catch(e){}
 const ref=typeof L!="undefined"&&L.find(z=>z.date==date&&eg(z.a,m.h)&&eg(z.b,m.a));if(!ref)return"<p>Classement non disponible pour ce championnat.</p>";const T={};
 for(const z of L)if(z.c==ref.c&&z.s&&z.date<date)[[z.a,0],[z.b,1]].forEach(([n,i])=>{const t=T[n]=T[n]||{n,p:0,j:0,d:0,b:0},u=z.s[i],v=z.s[1-i];t.j++;t.p+=u>v?3:u==v?1:0;t.d+=u-v;t.b+=u});
 return Object.values(T).sort((a,b)=>b.p-a.p||b.d-a.d||b.b-a.b).map((t,i)=>rang(i+1,t.n,t.p,t.j,m)).join("")+"<p>Calculé à partir des résultats, sans les retraits de points.</p>"}
window.analyser=async m=>{const sec=document.querySelectorAll("section")[0];sec.classList.add("a0");let box=sec.querySelector(".mk");if(!box){box=document.createElement("div");box.className="mk";sec.append(box)}
 const titre=`<h2>${esc(m.h)} – ${esc(m.a)}</h2>`;box.innerHTML=titre+"<p>Chargement…</p>";const date=m.date||(m.f&&m.f.fixture.date.slice(0,10));let d=null,raison="",corners="";
 if(m.f){try{d=depuisAPI((await api("predictions?fixture="+m.f.fixture.id))[0])}catch(e){raison=e.quota?"Limite API atteinte.":e.msg||""}
  if(!["NS","TBD","PST","CANC"].includes(m.f.fixture.status.short))try{const r=await api("fixtures/statistics?fixture="+m.f.fixture.id),v=r.map(t=>[t.team.name,(t.statistics.find(z=>z.type=="Corner Kicks")||{}).value]).filter(z=>z[1]!=null);if(v.length==2)corners="<p>Chiffres réels du match.</p>"+v.map(z=>li(esc(z[0]),Number(z[1]))).join("")+li("Total",v[0][1]+v[1][1])}catch(e){}}
 d=d||secours(m,date);if(window.sel!=m)return;
 box.innerHTML=titre+`<p>${d?`Probabilités estimées sur ${d.n} matchs (${d.src}), sans garantie.`:"Aucune statistique disponible pour ce match. "+esc(raison)}</p>`+liste(d&&d.x,d&&d.y,d&&d.s,esc(m.h),esc(m.a),corners,d&&d.k);
 const cl=document.createElement("details");cl.innerHTML="<summary>Classement</summary><div></div>";let vu=false;cl.ontoggle=async()=>{if(cl.open&&!vu){vu=true;cl.lastChild.innerHTML="<p>Chargement…</p>";cl.lastChild.innerHTML=await classement(m,date)}};box.insertBefore(cl,box.children[2]||null);
 if(window.social){const s=document.createElement("div");box.append(s);window.social(s,m.f?"af"+m.f.fixture.id:("of"+date+m.h+m.a).replace(/[^\w-]/g,""),m.h+" – "+m.a,()=>"")}};
})();
