// Versão leve: fotos tiradas do próprio site no lugar do WebGL. Para aparelho sem WebGL ou sem placa de vídeo.
(()=>{
const lim=x=>Math.max(0,Math.min(1,x)),f=(p,a,b)=>{const x=lim((p-a)/(b-a));return x*x*(3-2*x)},dorme=t=>new Promise(r=>setTimeout(r,t));
const LARGA=()=>innerWidth/innerHeight>.62,PG=LARGA(),PASTA='leve/'+(PG?'g/':'m/'),PW=PG?1600:780,PH=PG?1000:1688,BX=innerWidth<600&&innerWidth/innerHeight>.52&&innerWidth/innerHeight<.8;
const S4=2083,S5=2983,S6=3463,FIM=3923;
// o canvas pode já ter um contexto WebGL: troca por um limpo
const velho=document.querySelector('.t canvas'),cv=velho.cloneNode();velho.replaceWith(cv);cv.setAttribute('aria-hidden','true');
let c2=null,solto=false;const cab=document.querySelector('header'),palco=cv.parentElement;
// foto, entrada (de, até), aproximação [[s, zoom]...], ponto que a câmera mira
const ARV=PG?[.86,.9]:[.86,.76],CASAL=PG?[.51,.75]:[.5,.61],GOTA=PG?[.5,.57]:[.5,.555];
const FOTOS=[['desenho',-2,-1,[[0,1],[205,1.05]],[.4,.5]],['sol',205,330,[[205,1.05],[520,1.08]],[.4,.5]],['anoitece',515,600,[[515,1.08],[600,1.08],[705,4.2]],ARV,[600,705,1]],['festa',668,705,[[635,1],[880,1.12]],[.6,.7]],
['chuva',862,908,[[868,4.4],[985,1]],ARV,[868,975,0]],['gota',1040,1115,[[1040,1],[1212,1.04],[1320,PG?6.5:3.4]],GOTA],['valsa',1212,1238,[[1212,PG?1:.92],[1320,1],[1690,1.7]],CASAL],['cheio',1690,1755,[[1690,1],[1700,1]],[.5,.6]]],RG=PG?.122:.418,FESTA=PG?[.6,.66]:[.68,.76];
const T=[[.245,.94,-9,-5,212,255,[['Uma fazenda',232],['inteira para um',200],['sim.',440,1]]],[.2,.86,300,360,530,565,[['Com sol,',300],['é lá fora.',350,1]]],[.185,.88,695,745,848,868,[['Céu aberto,',255],['festa na árvore.',290,1]]],
[.2,.86,905,950,1045,1080,[['E com',300],['chuva?',400,1]]],[.185,.88,1115,1160,1235,1265,[['A festa só',300],['muda de teto.',325,1]]],[.195,.88,1320,1370,1490,1520,[['Lá fora, chove.',215],['Aqui, valsa.',330,1]]],
[.2,.86,1540,1590,1680,1705,[['Cabe',330],['todo mundo?',330,1]]],[PG?.215:BX?.205:.185,.86,1745,1795,2090,2120,[['180',470],['sentados.',330,1]]]];
const css=document.createElement('style');css.textContent=`
.lt{position:absolute;left:0;right:0;text-align:center;color:#fbf1de;font-size:calc(var(--u)*1px);transform:translateY(-50%);white-space:nowrap;pointer-events:none;visibility:hidden}.lt b,.lt i{display:block;font:400 1em/1 Gloock,Georgia,serif}.lt i{font:italic 1em/.92 'Instrument Serif',Georgia,serif}
.lt>*{--k:1;-webkit-mask:linear-gradient(96deg,#000 calc(var(--k)*125% - 25%),#0000 calc(var(--k)*125%));mask:linear-gradient(96deg,#000 calc(var(--k)*125% - 25%),#0000 calc(var(--k)*125%));padding:.06em .1em}
.l7{position:absolute;inset:0;overflow:hidden;visibility:hidden;color:#22392b;font:400 21px/1.22 'Instrument Serif',serif}.l7 *{margin:0}.l7 img{position:absolute;max-width:none}.l7 h2{position:absolute;left:0;right:0;top:9.3%;text-align:center;font:400 44px/1.02 Gloock;opacity:0}.l7 h2 i{display:block;font:italic 400 54px/.95 'Instrument Serif'}
.l7>div{position:absolute;left:0;right:0;bottom:0;text-align:center;padding:64px 20px 22px;background:linear-gradient(#f1e8d400,#f1e8d4e6 32%,#f1e8d4);opacity:0}.l7 b{display:block;font:400 min(25px,6.3vw)/1.15 Gloock}.l7 p{opacity:.85;margin-top:3px}.l7 small{display:block;font:500 11px/1.3 Figtree,sans-serif;opacity:.85;margin-top:14px}
@media(max-height:800px){.l7 h2{font-size:38px;top:8.6%}.l7 h2 i{font-size:46px}}@media(max-height:700px){.l7 h2{font-size:34px}.l7 h2 i{font-size:42px}}@media(max-height:600px){.l7>div{padding:30px 20px 12px}.l7 h2{font-size:29px}.l7 h2 i{font-size:36px}}`;document.head.append(css);
const I0=new Image();I0.alt='';I0.fetchPriority='high';I0.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover';cv.before(I0);
const TE=T.map(([y,,,,,,ls])=>{const d=document.createElement('div');d.className='lt';d.setAttribute('aria-hidden','true');d.style.top=y*100+'%';d.innerHTML=ls.map(([t,,i])=>i?`<i>${t}</i>`:`<b>${t}</b>`).join('');cab.before(d);return d});
const X7=document.createElement('div');X7.className='l7';X7.innerHTML='<img alt="Mapa do caminho entre a fazenda e o centro de Londrina"><h2>E onde <i>fica?</i></h2><h2>É só seguir <i>a estrada.</i></h2><div><b>A 20 km do centro</b><p>Zona rural de Londrina, Paraná</p><small>Local fictício. Mapa © OpenStreetMap, relevo Mapzen.</small></div>';cab.before(X7);
const MI=X7.querySelector('img'),MT=X7.querySelectorAll('h2'),ME=X7.querySelector('div'),PINO=BX?[.294,.702]:PG?[.4215,.713]:[.237,.70];
const poe=(e,k,v)=>{if(e['_'+k]!==v){e['_'+k]=v;k[0]=='-'?e.style.setProperty(k,v):e.style[k]=v}};
let W,H,DP,ant='',IM={},prontas=0,m7=null,C3,c3;
const cobreM=(w,h)=>{if(!BX)return cobre(w,h);return[Math.max(w,h*786/1318),h]}; // mapa proprio para tela baixa
const cobre=(w,h)=>{const k=Math.max(w/PW,h/PH);return[k*PW,k*PH]};
const mede=()=>{W=palco.clientWidth;H=palco.clientHeight;ant='';m7=null;if(solto){DP=Math.min(devicePixelRatio||1,1.5);cv.width=W*DP;cv.height=H*DP}
 const U=Math.min(W,H*.5625),L=[];TE.forEach((d,i)=>{const q=T[i];d.style.display=i&&!solto?'none':'';if(!i||solto)[...d.children].forEach((e,j)=>L.push([e,q[6][j][1]/1400*q[1]*U,q[1]*U*.95]))});
 for(const[e,t]of L)e.style.fontSize=t+'px';const m=L.map(([e])=>{const g=document.createRange();g.selectNodeContents(e);return g.getBoundingClientRect().width});L.forEach(([e,t,y],i)=>{if(m[i]>y)e.style.fontSize=t*y/m[i]+'px'})};
// corta a foto no meio, sem deixar a mira sair da tela
const zoom=(q,s)=>{let z=q[0][1];for(let i=1;i<q.length;i++)if(s>q[i-1][0]){const k=f(s,q[i-1][0],q[i][0]);z=q[i-1][1]*Math.pow(q[i][1]/q[i-1][1],k)}return z};
const pinta=s=>{const L=[];for(const q of FOTOS){const a=f(s,q[1],q[2]);if(a<=0||!IM[q[0]])continue;if(a>=1&&!(q[0]=='valsa'&&s<1320))L.length=0;L.push([q[0],q[0]=='cheio'||q[0]=='chuva'?lim((s-q[1])/(q[2]-q[1])):a,zoom(q[3],s),q[4],q[5]])}
 const k=L.map(q=>q[0]+q[1].toFixed(3)+q[2].toFixed(4)).join();if(k==ant)return;ant=k;const w=cv.width,h=cv.height,[iw,ih]=cobre(w,h);
 for(const[n,a,z,m,d]of L){let px=(w-iw)/2+m[0]*iw,py=(h-ih)/2+m[1]*ih;const lw=iw*z,lh=ih*z,poeF=()=>c2.drawImage(IM[n],px-m[0]*lw,py-m[1]*lh,lw,lh);
  if(n=='valsa'&&s<1320){ // a camera entra na gota: o salao aparece dentro do circulo, que cresce ate cobrir a tela
   const gx=(w-iw)/2+GOTA[0]*iw,gy=(h-ih)/2+GOTA[1]*ih,k=f(s,1212,1320);px=gx+(px-gx)*k;py=gy+(h*(PG?.02:.012))*(1-k)+(py-gy)*k;const R=RG*iw*zoom(FOTOS[5][3],s)*.97;py=Math.max(py,Math.min(h,gy+R)-(1-m[1])*lh);c2.save();c2.beginPath();c2.arc(gx,gy,R,0,7);c2.clip();c2.globalAlpha=a;poeF();c2.restore();continue}
  if(n=='cheio'&&a<1){ // o veu passa da esquerda para a direita e troca o salao
   const x=(-.6+2.35*a)*w,v=(PG?.36:.55)*w;c2.save();c2.beginPath();const ic=h*.12/(1.8*v),bx=y=>x-v+.95*v-ic*(y-.064*h);c2.moveTo(-w,0);c2.lineTo(bx(0),0);c2.lineTo(bx(h),h);c2.lineTo(-w,h);c2.clip();poeF();c2.restore();const g=c2.createLinearGradient(x-v,0,x+v*.8,h*.12);for(const[o,q]of[[0,0],[.3,.5],[.46,.97],[.6,.97],[.75,.45],[1,0]])g.addColorStop(o,`rgba(238,229,214,${q})`);c2.fillStyle=g;c2.fillRect(0,0,w,h);continue}
  if(d){const k=d[2]?f(s,d[0],d[1]):1-f(s,d[0],d[1]);px+=(FESTA[0]*w-px)*k;py+=(FESTA[1]*h-py)*k}
  px=Math.min(m[0]*lw,Math.max(w-lw+m[0]*lw,px));py=Math.min(m[1]*lh,Math.max(h-lh+m[1]*lh,py));if(n=='chuva'&&a<1){ // a chuva desce do ceu e cobre a festa, com a borda macia
   if(!C3){C3=document.createElement('canvas');c3=C3.getContext('2d')}if(C3.width!=w||C3.height!=h){C3.width=w;C3.height=h}
   c3.globalCompositeOperation='copy';c3.drawImage(IM[n],px-m[0]*lw,py-m[1]*lh,lw,lh);c3.globalCompositeOperation='destination-in';const y=(-.05+1.3*a)*h,g=c3.createLinearGradient(0,y-.2*h,0,y);g.addColorStop(0,'#000');g.addColorStop(1,'#0000');c3.fillStyle=g;c3.fillRect(0,0,w,h);c2.drawImage(C3,0,0);continue}
  c2.globalAlpha=a;poeF();c2.globalAlpha=1}c2.globalAlpha=1};
const textos=s=>T.forEach(([,,a,b,c,d],i)=>{const e=TE[i],o=1-f(s,c,d),v=s>a&&o>.01;poe(e,'visibility',v?'visible':'hidden');if(!v)return;poe(e,'opacity',+o.toFixed(2));poe(e,'transform',`translateY(calc(-50% - ${((1-o)*18).toFixed(1)}px))`);[...e.children].forEach((x,j)=>{const k=+lim((s-a)/(b-a)*1.5-j*.3).toFixed(2);poe(x,'--k',k);poe(x,'webkitMaskImage',k<1?'':'none');poe(x,'maskImage',k<1?'':'none')});const es=i==0||i==1&&!PG;poe(e,'color',es?'#23392f':'#fbf1de');poe(e,'textShadow',i==0?'0 0 .05em #f4f1ea,0 0 .1em #f4f1ea,0 0 .16em #f4f1ea,0 0 .2em #f4f1ea,0 0 .34em #f4f1ea,0 0 .5em #f4f1ea':es?'none':'0 0 .06em #0a140ea6,0 0 .16em #0a140e80,0 0 .5em #0a140ecc')});
const some7=()=>poe(X7,'visibility','hidden'),mapa=m=>{poe(X7,'visibility','visible');if(!m7){const[iw,ih]=cobreM(W,H);m7=[(W-iw)/2,(H-ih)/2,iw,ih];MI.style.cssText=`left:${m7[0]}px;top:${m7[1]}px;width:${iw}px;height:${ih}px;transform-origin:${PINO[0]*100}% ${PINO[1]*100}%`;for(const k of['opacity','webkitMaskImage','maskImage'])delete MI['_'+k]}
 const R=+(f(m,.07,.24)*170).toFixed(1),mk=R>=170?'none':`radial-gradient(circle farthest-corner at ${PINO[0]*100}% ${PINO[1]*100}%,#000 ${R*.72}%,#0000 ${R}%)`;poe(MI,'opacity',R?1:0);poe(MI,'webkitMaskImage',mk);poe(MI,'maskImage',mk);poe(MT[0],'opacity',+(f(m,.045,.085)*(1-f(m,.395,.42))).toFixed(2));poe(MT[1],'opacity',+f(m,.415,.44).toFixed(2));poe(ME,'opacity',+f(m,.8,.92).toFixed(2))};
const Q=n=>window[n]&&window[n].ok();
function cena(s){
 if(s>S5&&Q('Q6')){const p=(s-S5)/480;if(p<.12)Q5.cena(2+lim((p-.02)/.08),0);else Q5.some();textos(9e3);poe(cab,'textShadow','');pinta(S4);const m=lim((s-S6-30)/430);Q6.cena(Math.min(1,p),0,()=>{});if(m>0&&IM.mapa){const[iw,ih]=cobreM(W,H);Q6.sai(m,[(W-iw)/2+PINO[0]*iw,(H-ih)/2+PINO[1]*ih]);mapa(m)}else{Q6.sai(0);some7()}return}
 some7();if(window.Q6)Q6.some();if(Q('Q6'))Q6.aquece(s>S4+835);
 if(s>S4&&Q('Q5')){textos(s);pinta(S4);Q5.cena(Math.min(1,(s-S4)/900),0);return}
 if(window.Q5)Q5.some();pinta(s);textos(s);poe(cab,'--c',s>(PG?285:555)?'#fbf1de':'#23392f');poe(cab,'textShadow',PG&&s<285?'0 0 4px #f4f1ea,0 0 8px #f4f1ea,0 0 14px #f4f1ea,0 0 22px #f4f1ea':'');poe(cab,'--g',s>690&&s<880?'.5':'0')}
const traz=async n=>{for(let k=0;k<6;k++)try{const i=new Image();i.src=(BX&&n=='mapa'?'leve/m/mapa-b':PASTA+n)+'.webp'+(k?'?t='+k:'');await i.decode();if(n=='mapa')MI.src=i.src;IM[n]=i;ant='';return}catch(e){await dorme(300+k*300)}};
const bota=u=>new Promise((r,x)=>{const e=document.createElement('script');e.src=u;e.onload=r;e.onerror=x;document.body.append(e)});
const mexeu=scrollY>9||location.hash=='#visita'?Promise.resolve():new Promise(r=>{for(const e of['scroll','pointerdown','pointermove','touchstart','wheel','keydown'])addEventListener(e,r,{once:true,passive:true})});
mede();addEventListener('resize',mede);Promise.resolve(window.FO).then(()=>Promise.all(['400 40px Gloock','italic 400 40px "Instrument Serif"'].map(x=>document.fonts.load(x,'Monte Véu')))).then(mede,()=>{});
(async()=>{I0.src=PASTA+'desenho.webp';textos(0);await traz('desenho');await mexeu;await dorme(0);c2=cv.getContext('2d',{alpha:false});solto=true;mede();pinta(0);cv.style.opacity=1;requestAnimationFrame(laco);for(const[n]of FOTOS.slice(1)){await traz(n);prontas++}for(const u of['quinta.js','sexta.js']){await bota(u);await dorme(20)}await Q5.carrega();await Q6.carrega();await traz('mapa')})();
// até onde dá para ir com o que já chegou
const teto=()=>prontas<7?[200,510,630,860,1035,1255,1680][prontas]:!Q('Q5')?S4:!Q('Q6')?S5:!IM.mapa?S6:FIM;
let s=null,u=0;const laco=t=>{const dt=Math.min(.1,(t-u)/1000||0);u=t;const a=Math.min(teto(),Math.max(0,scrollY/innerHeight*100));s=s==null?a:Math.abs(a-s)<.05?a:s+(a-s)*(1-Math.exp(-dt*9));if(!document.hidden)cena(s);requestAnimationFrame(laco)};
window.cena=cena;window.tudo=()=>!!IM.mapa;window.pronta=()=>!!IM.desenho;window.LEVE=true})();
