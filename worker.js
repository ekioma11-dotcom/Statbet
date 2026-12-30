// Cloudflare Worker : garde la clé secrète. Ajoutez le secret API_KEY et la variable SITE (adresse de votre site).
export default{async fetch(req,env,ctx){
 const u=new URL(req.url),h={"Access-Control-Allow-Origin":env.SITE,"Content-Type":"application/json"};
 if(!["/fixtures","/predictions","/odds"].includes(u.pathname)||req.headers.get("Origin")!==env.SITE)return new Response("{}",{status:403,headers:h});
 const key=new Request(u.toString()),hit=await caches.default.match(key);if(hit)return hit;
 const r=await fetch("https://v3.football.api-sports.io"+u.pathname+u.search,{headers:{"x-apisports-key":env.API_KEY}}),body=await r.text();
 const out=new Response(body,{status:r.status,headers:{...h,"Cache-Control":"public, max-age="+(u.pathname=="/fixtures"?900:21600)}});
 if(r.ok&&!/"errors":\{"/.test(body))ctx.waitUntil(caches.default.put(key,out.clone()));return out}};
