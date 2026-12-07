/* IEFF shared script: header, footer, icons, motion and small helpers used by every detail page. */
(function(){
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const s=(d)=>`<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I={
 trophy:s('<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>'),
 crown:s('<path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"/><path d="M5 21h14"/>'),
 shield:s('<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>'),
 users:s('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>'),
 ball:s('<circle cx="12" cy="12" r="10"/><path d="m12 7 4 3-1.5 4.5h-5L8 10z"/><path d="M12 2v5M16 10l5-1.5M14.5 14.5l3 5M9.5 14.5l-3 5M8 10 3 8.5"/>'),
 pen:s('<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>'),
 cal:s('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>'),
 pin:s('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>'),
 search:s('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>'),
 menu:s('<path d="M4 6h16M4 12h16M4 18h16"/>'),
 up:s('<path d="m5 12 7-7 7 7M12 19V5"/>'),
 left:s('<path d="m15 18-6-6 6-6"/>'),right:s('<path d="m9 18 6-6-6-6"/>'),
 arrow:s('<path d="M5 12h14M12 5l7 7-7 7"/>'),back:s('<path d="M19 12H5M12 19l-7-7 7-7"/>'),
 mail:s('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 5L2 7"/>'),
 phone:s('<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>'),
 chat:s('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'),
 wa:s('<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>'),
 globe:s('<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>'),
 star:s('<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/>'),
 id:s('<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M15 8h2M15 12h2M7 16h10"/>'),
 handshake:s('<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/>'),
 chart:s('<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>'),
 mic:s('<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/>'),
 grad:s('<path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>'),
 check:s('<path d="M20 6 9 17l-5-5"/>'),
 insta:s('<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/>'),
 yt:s('<path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.4 19.6C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><path d="m9.75 15.02 5.75-3.27-5.75-3.27v6.54z"/>'),
 x:s('<path d="M18 6 6 18M6 6l12 12"/>')};
const CATIC={Transfer:'pen',Milestone:'trophy',Tournament:'crown',Federation:'shield',Results:'ball',Clans:'users'};
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>typeof n==='number'?n.toLocaleString('en-IN'):n;

/* any linked photo that fails hides itself so the gold design underneath shows */
document.addEventListener('error',e=>{const t=e.target;if(t&&t.tagName==='IMG'&&/^https?:/.test(t.getAttribute('src')||''))t.style.visibility='hidden'},true);

/* same menu as the homepage header in index.html: keep the two in step */
const NAV=[['about.html','About'],['tournaments.html','Tournaments'],['rankings.html','Rankings'],['news.html','News'],['index.html#contact','Contact']];
function header(){
 const page=(location.pathname.split('/').pop()||'index.html');
 const el=document.getElementById('hdr');if(!el)return;
 el.outerHTML=`<header class="hd" id="hd"><div class="w"><a class="logo" href="index.html"><img src="emblem.png" alt=""><span><b>IEFF</b><small>Indian E-Football Federation</small></span></a><button class="mb" id="mb" type="button" aria-label="Menu" aria-expanded="false">${I.menu}</button><div class="mm"><nav class="nav" aria-label="Main">${NAV.map(n=>`<a href="${n[0]}"${n[0]===page?' class="on"':''}>${n[1]}</a>`).join('')}</nav><div class="acts"><a class="btn p" href="index.html#register">Register</a></div></div></div></header>`;
 const hd=document.getElementById('hd'),mb=document.getElementById('mb');
 mb.addEventListener('click',()=>{const o=hd.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
 const closeMenu=()=>{hd.classList.remove('open');mb.setAttribute('aria-expanded','false')};
 document.addEventListener('click',e=>{if(hd.classList.contains('open')&&!hd.contains(e.target))closeMenu()});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&hd.classList.contains('open')){closeMenu();mb.focus()}});
 hd.querySelectorAll('.nav a,.acts a').forEach(a=>a.addEventListener('click',closeMenu));
 addEventListener('scroll',()=>hd.classList.toggle('sc',scrollY>20),{passive:true});
}
function footer(){
 const el=document.getElementById('ftr');if(!el)return;
 el.outerHTML=`<footer><div class="w"><div class="fg"><div><a class="logo" href="index.html"><img src="emblem.png" alt=""><span><b>IEFF</b><small>Indian E-Football Federation</small></span></a><p>India’s competitive eFootball organisation: official tournaments, clan-affiliated events, national rankings and verified player contracts.</p></div>
 <div><h4>Compete</h4><ul><li><a href="tournaments.html#ultimate-showdown">Ultimate Showdown</a></li><li><a href="tournaments.html#pro-league">Pro League</a></li><li><a href="tournaments.html#co-op">Co-op Championship</a></li><li><a href="tournaments.html#community-shield">Community Shield</a></li><li><a href="tournaments.html#affiliated">Clan tournaments</a></li></ul></div>
 <div><h4>Rankings</h4><ul><li><a href="rankings.html#clubs">Club ranking</a></li><li><a href="rankings.html#players">Player ranking</a></li><li><a href="rankings.html#teams">Registered teams</a></li><li><a href="news.html">News</a></li></ul></div>
 <div><h4>Federation</h4><ul><li><a href="about.html">About IEFF</a></li><li><a href="about.html#what-we-do">What we do</a></li><li><a href="index.html#register">Registration</a></li><li><a href="about.html#contact">Contact</a></li></ul></div></div>
 <div class="copy"><span>© 2026 Indian E-Football Federation. All rights reserved.</span><span>Sample data for design preview</span></div></div></footer><button class="totop" id="totop" type="button" aria-label="Back to top">${I.up}</button>`;
 const t=document.getElementById('totop');addEventListener('scroll',()=>t.classList.toggle('on',scrollY>700),{passive:true});t.addEventListener('click',()=>scrollTo({top:0,behavior:RM?'auto':'smooth'}));
}
/* motion: reveal, stagger, count up, bars */
function count(el){const t=+el.dataset.count,d=+(el.dataset.dec||0);if(isNaN(t))return;if(RM){el.textContent=d?t.toFixed(d):fmt(t);return}const st=performance.now(),D=1400;const f=n=>{const p=Math.min((n-st)/D,1),v=t*(1-Math.pow(1-p,3));el.textContent=d?v.toFixed(d):fmt(Math.round(v));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;t.classList.add('in');t.querySelectorAll('[data-count]').forEach(count);t.querySelectorAll('[data-w]').forEach(b=>b.style.width=b.dataset.w);io.unobserve(t)}),{threshold:.12});
function watch(root){(root||document).querySelectorAll('[data-r],[data-st],.sh2').forEach(el=>{if(el.matches('[data-st]'))[...el.children].forEach((c,i)=>c.style.setProperty('--i',Math.min(i,10)));io.observe(el)})}
/* small builders */
const form=f=>`<span class="form" aria-label="Form ${f}">${[...f].map(x=>`<i class="${x}">${x}</i>`).join('')}</span>`;
const silhouette=n=>`<svg viewBox="0 0 200 170" aria-hidden="true" style="position:relative;width:76%;align-self:end"><path d="M18 170c0-48 34-70 82-70s82 22 82 70z" fill="url(#gS)" stroke="rgba(255,236,170,.7)" stroke-width="2"/><path d="M78 102l22 20 22-20" fill="none" stroke="#140f02" stroke-width="5"/><circle cx="100" cy="60" r="35" fill="url(#gH)" stroke="rgba(242,214,117,.7)" stroke-width="2"/><text x="100" y="160" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="32" fill="#140f02">${n}</text></svg>`;
const defs=()=>{if(document.getElementById('gdefs'))return;document.body.insertAdjacentHTML('afterbegin','<svg id="gdefs" width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="gS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7e08f"/><stop offset=".55" stop-color="#d4af37"/><stop offset="1" stop-color="#a8841f"/></linearGradient><linearGradient id="gH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a4825"/><stop offset="1" stop-color="#1c170f"/></linearGradient></defs></svg>')};
const playerPic=p=>`${silhouette(p.num)}<img src="${p.img}" alt="" loading="lazy">`;
const clubPic=(c,cls)=>`<img class="dim" src="${c.img}" alt="" loading="lazy"><span class="shield ${cls||'sh-xl'}">${c.code}</span>`;
/* line chart of a series, drawn at real size */
function spark(svg,vals,label){const draw=()=>{const W=svg.clientWidth||600,H=svg.clientHeight||140,p=12,mn=Math.min(...vals),mx=Math.max(...vals),r=mx-mn||1;const pts=vals.map((v,i)=>[p+i*(W-2*p)/(vals.length-1),H-p-(v-mn)/r*(H-2*p-16)]);const d=pts.map((q,i)=>(i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)).join(' ');svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML=`<defs><linearGradient id="sf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(212,175,55,.35)"/><stop offset="1" stop-color="rgba(212,175,55,0)"/></linearGradient></defs><path d="${d} L${pts.at(-1)[0]} ${H} L${pts[0][0]} ${H} Z" fill="url(#sf)"/><path d="${d}" fill="none" stroke="#f2d675" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" style="stroke-dasharray:2000;stroke-dashoffset:${RM?0:2000};animation:dash 1.8s ease forwards"/>${pts.map((q,i)=>`<circle cx="${q[0]}" cy="${q[1]}" r="${i===pts.length-1?5:3}" fill="${i===pts.length-1?'#f2d675':'#0b0a07'}" stroke="#f2d675" stroke-width="2"/>`).join('')}<text x="${pts.at(-1)[0]-6}" y="${pts.at(-1)[1]-12}" text-anchor="end" fill="#f2d675" font-family="Inter,sans-serif" font-weight="800" font-size="13">${fmt(vals.at(-1))} ${label||''}</text>`};draw();new ResizeObserver(draw).observe(svg)}
const st=document.createElement('style');st.textContent='@keyframes dash{to{stroke-dashoffset:0}}';document.head.appendChild(st);
/* generic sortable, filterable table */
function table(o){const S={key:o.def[0],dir:o.def[1],f:'All',q:''};const head=document.getElementById(o.head),body=document.getElementById(o.body);
 head.innerHTML=o.cols.map(c=>c.k?`<th scope="col" data-k="${c.k}"${c.k===S.key?` aria-sort="${S.dir>0?'ascending':'descending'}"`:''}><button type="button">${c.t}</button></th>`:`<th scope="col" class="nb">${c.t}</th>`).join('');
 head.addEventListener('click',e=>{const th=e.target.closest('th[data-k]');if(!th)return;const k=th.dataset.k;S.dir=S.key===k?-S.dir:(o.strs.includes(k)?1:-1);S.key=k;head.querySelectorAll('th').forEach(t=>t.removeAttribute('aria-sort'));th.setAttribute('aria-sort',S.dir>0?'ascending':'descending');draw()});
 if(o.tabs){const tb=document.getElementById(o.tabs);tb.innerHTML=o.filters.map((f,i)=>`<button type="button" aria-pressed="${i===0}" data-f="${f}">${f}</button>`).join('');tb.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;tb.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));S.f=b.dataset.f;draw()})}
 if(o.q)document.getElementById(o.q).addEventListener('input',e=>{S.q=e.target.value.trim().toLowerCase();draw()});
 function draw(){let rows=o.data.filter(r=>(S.f==='All'||r[o.fk]===S.f)&&(!S.q||o.qs(r).toLowerCase().includes(S.q)));rows.sort((a,b)=>{const x=a[S.key],y=b[S.key];return(typeof x==='string'?x.localeCompare(y):x-y)*S.dir});
  body.innerHTML=rows.length?rows.map((r,i)=>`<tr class="rw" data-href="${o.href(r)}" style="animation-delay:${Math.min(i,14)*35}ms">${o.row(r)}</tr>`).join(''):`<tr><td class="empty" colspan="${o.cols.length}">No results.</td></tr>`}
 body.addEventListener('click',e=>{const tr=e.target.closest('tr[data-href]');if(tr)location.href=tr.dataset.href});
 draw()}
function countdown(el,t){const tick=()=>{let s=Math.max(0,Math.floor((t-Date.now())/1000));const d=Math.floor(s/86400);s%=86400;const h=Math.floor(s/3600);s%=3600;const m=Math.floor(s/60);s%=60;el.innerHTML=[[d,'Days'],[h,'Hrs'],[m,'Min'],[s,'Sec']].map(x=>`<span>${String(x[0]).padStart(2,'0')}<small>${x[1]}</small></span>`).join('')};tick();setInterval(tick,1000)}
header();footer();defs();
window.UI={I,CATIC,esc,fmt,watch,count,form,playerPic,clubPic,spark,table,countdown,RM};
})();
