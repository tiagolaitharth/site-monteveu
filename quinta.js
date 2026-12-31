// quinta dobra: as portas de vidro se fecham sobre a festa (que continua viva atras), preco, lista, e se abrem de novo
window.Q5=(()=>{
const lim=x=>Math.max(0,Math.min(1,x)),l=(p,a,b)=>lim((p-a)/(b-a)),f=(p,a,b)=>{const x=l(p,a,b);return x*x*x*(x*(6*x-15)+10)};
const K=(p,q)=>{if(p<=q[0][0])return q[0].slice(1);for(let i=1;i<q.length;i++)if(p<=q[i][0]){const k=f(p,q[i-1][0],q[i][0]);return q[i].slice(1).map((v,j)=>q[i-1][j+1]+(v-q[i-1][j+1])*k)}return q.at(-1).slice(1)};
const E=s=>s.map(([g,c,t])=>`<${g} class="e ${c}">${t}</${g}>`).join('');
const PRECO=E([['small','','Sábado'],['b','o','R$ 18 mil'],['small','','Sexta ou domingo'],['b','o','R$ 12 mil']]);
const LISTA=E([['h2','','Das dez'],['h2','i o','às quatro.'],['h3','','Está incluído'],['p','','A fazenda inteira'],['p','','Mesas e cadeiras para <em>180</em>'],['p','','Galpão e gerador'],['p','','Casa para se arrumar'],['h3','','Por conta de vocês'],['p','','Buffet e decoração'],['p','','Música e hospedagem']]);
const css=document.createElement('style');css.textContent=`
.q5{position:absolute;inset:0;overflow:hidden;visibility:hidden;contain:strict}.q5 img{position:absolute;max-width:none;display:block}.q5 .palco{position:absolute;inset:0}
.q5 .mundo{position:absolute;left:0;top:0;width:2726px;height:2688px;transform-origin:0 0}
.q5 .folha{position:absolute;top:0;width:1363px;height:2688px;will-change:transform}.q5 .vidro{position:absolute;top:140px;height:2416px;overflow:hidden;will-change:opacity}
.q5 .sombra{position:absolute;opacity:0}.q5 .txt{position:absolute;width:960px;text-align:center;color:#fbf1de;will-change:transform}.q5 .txt>*{display:block;width:max-content;margin-inline:auto;white-space:nowrap}
.q5 .o{background:linear-gradient(170deg,#fff0c4,#e9bd6b 38%,#c98f3a 62%,#f4d493);-webkit-background-clip:text;background-clip:text;color:transparent}
.q5 small{font:italic 92px/1.15 'Instrument Serif';padding:0 18px}.q5 .txt b{font:400 148px/1.15 Gloock;margin-bottom:63px}
.q5 h2{font:400 136px/1 Gloock;-webkit-text-stroke:2.2px #fbf1de}.q5 h2.i{font:italic 184px/1 'Instrument Serif';-webkit-text-stroke:0;padding:0 28px 26px;margin-top:-6px}
.q5 .txt h3{display:flex;align-items:center;gap:26px;width:900px;font:italic 80px/1.1 'Instrument Serif';margin:44px auto 20px;color:#e9bd6b}.q5 h3:before,.q5 h3:after{content:'';flex:1;height:3px;background:linear-gradient(90deg,#e2ab5800,#e2ab58)}.q5 h3:after{transform:scaleX(-1)}
.q5 p{font:400 100px/1.16 'Instrument Serif';letter-spacing:.004em;padding:0 10px;background:linear-gradient(178deg,#fffaf0 30%,#ecd9b6 80%);-webkit-background-clip:text;background-clip:text;color:transparent}.q5 p em{font-style:italic}
.q5 .e{--k:0}.q5 .e.v{-webkit-mask:linear-gradient(96deg,#000 calc(var(--k)*125% - 25%),#0000 calc(var(--k)*125%));mask:linear-gradient(96deg,#000 calc(var(--k)*125% - 25%),#0000 calc(var(--k)*125%))}
.q5 .t5{position:absolute;left:0;right:0;top:78px;text-align:center;color:#fbf1de;filter:drop-shadow(0 2px 12px #000a)}.q5 .t5 b{display:block;font:400 calc(50px*var(--u,1))/1.1 Gloock}.q5 .t5 i{display:block;font:italic calc(66px*var(--u,1))/1.06 'Instrument Serif';color:#e2ab58;padding:0 14px 10px}
.q5 #q2 b{font-size:calc(31px*var(--u,1))}.q5 #q2 i{font-size:calc(50px*var(--u,1))}
header.h5:before{background:linear-gradient(#0a0402d9,#0a040200)}.q5 .luz{position:absolute;inset:0;background:radial-gradient(50% 30% at 50% 24%,#ffb65a3d,#ffb65a00);opacity:0;will-change:opacity}`;
document.head.append(css);
const D=document.createElement('div');D.className='q5';D.setAttribute('aria-hidden','true');
const Q=document.currentScript?document.currentScript.src.replace(/quinta\.js.*/,'quinta/'):'quinta/';
D.innerHTML=`<div class="t5" id="q1"><b class="e">E quanto</b><i class="e">custa?</i></div><div class="t5" id="q2"><b class="e">Até as quatro da manhã,</b><i class="e">a chave é de vocês.</i></div>
<div class="palco"><div class="mundo">
<div class="folha" id="fd" style="left:1363px;transform-origin:100% 0"><div class="vidro" style="left:251px;width:1065px"><img alt="" data-s="vidro-d.webp"><div class="luz"></div><div class="sombra" style="left:-60px;top:620px;width:1180px;height:1700px;background:radial-gradient(24% 13% at 85% 50%,#0a0402d9 35%,#0a040200),radial-gradient(50% 50%,#0a0402c0,#0a040200)"></div></div><img alt="" data-s="moldura-d.webp"><div class="txt lista" style="left:307px;top:960px">${LISTA}</div></div>
<div class="folha" id="fe" style="left:0;transform-origin:0 0"><div class="vidro" style="left:122px;width:1062px"><img alt="" data-s="vidro-e.webp"><div class="luz"></div><div class="sombra" style="left:20px;top:760px;width:1060px;height:1000px;background:radial-gradient(50% 50%,#0a0402c8,#0a040200)"></div></div><img alt="" data-s="moldura-e.webp"><img alt="" data-s="rosa.webp" style="left:1353px;top:1900px"><div class="txt preco" style="left:188px;top:1266px">${PRECO}</div></div>
</div></div>`;
document.querySelector('header').before(D);
const $=s=>D.querySelector(s),$$=s=>[...D.querySelectorAll(s)],M=$('.mundo'),FE=$('#fe'),FD=$('#fd'),VI=$$('.vidro'),SO=['#fe','#fd'].map(q=>$(q+' .sombra')),LU=['#fe','#fd'].map(q=>$(q+' .luz')),PR=$('.preco'),LI=$('.lista'),pr=$$('.preco>*'),li=$$('.lista>*'),cv=document.querySelector('canvas');
// tela baixa: sobe e reduz a lista ate caber
const cabe=()=>{const e=.332*U,h=LI.offsetHeight,c=H/2+(960+h/2-1342)*e;if(!h||c+h*e/2<=H-22)return'';const k=Math.min(1,(H-22-104)/(h*e));return`translateY(${((H-22-h*e*k/2-c)/e).toFixed(1)}px) scale(${k.toFixed(3)})`};
let ok=false,on=false,W=390,H=844,U=1,LG=false;const mede=()=>{W=D.clientWidth;H=D.clientHeight;LG=W/H>.75;U=LG?Math.max(W/2726,H/2688)/.3175:Math.max(W/390,H/844);D.style.setProperty('--u',Math.min(W/390,H/844*1.15));LI.style.transform=LG?`scale(${Math.min(1,(H-150)/(1480*.332*U))})`:cabe();LI.style.transformOrigin='50% 50%'};addEventListener('resize',mede);
const poe=(e,k,v)=>{if(e['_'+k]!==v){e['_'+k]=v;k[0]=='-'?e.style.setProperty(k,v):e.style[k]=v}};
const esc=(e,p,a,b)=>{const n=e.length,d=(b-a)/(1+(n-1)*.55);e.forEach((x,i)=>{const k=+l(p,a+i*d*.55,a+i*d*.55+d).toFixed(2);if(x._k===k)return;x._k=k;x.classList.toggle('v',k>0&&k<1);x.style.visibility=k?'':'hidden';if(k>0&&k<1)x.style.setProperty('--k',k)})};
const tt=(e,p,a,b,c,d)=>{const o=1-f(p,c,d);poe(e,'opacity',o);poe(e,'visibility',o<.01||p<a?'hidden':'');poe(e,'transform',`translateY(${(1-o)*-16}px)`);esc([...e.children],p,a,b)};
const CB=document.querySelector('header'),T1=$('#q1'),T2=$('#q2');
// devolve true quando o vidro cobre tudo: o canvas pode descansar
function cena(p,T){if(!on){on=true;D.style.visibility='visible';mede();const h=document.querySelector('header').style;h.setProperty('--c','#fbf1de');h.textShadow='';CB.classList.add('h5')}
 let[x,y,s0]=K(p,[[.12,1363,1342,.3175],[.20,1363,1342,.3175],[.33,803,1342,.332],[.56,803,1342,.332],[.66,2102,1342,.332],[.82,2102,1342,.332],[.91,1363,1342,.3175]]),s=(LG?.3175:s0)*U,g=108*(1-f(p,.10,.31))+112*f(p,.835,.985),ab=g>=107;
 {const a=W/2/s,b=H/2/s;x=Math.max(a,Math.min(2726-a,x));if(LG)y+=(1690-1342)*f(p,.24,.34)*(1-f(p,.84,.91));y=Math.max(b,Math.min(2688-b,y))}
 poe(M,'visibility',ab?'hidden':'');M.style.transform=`translate(${W/2-x*s}px,${H/2-y*s}px) scale(${s})`;M.style.perspective=1200/s+'px';M.style.perspectiveOrigin=`${x}px ${y}px`;poe(FE,'transform',`rotateY(${g}deg)`);poe(FD,'transform',`rotateY(${-g}deg)`);
 const fe=1-f(g,0,62),o=+(.34+.66*fe).toFixed(3);poe(CB,'--g',(ab?0:.8*fe).toFixed(2));VI.forEach(v=>poe(v,'opacity',o));
 tt(T1,p,.045,.10,.195,.23);if(p>.5)poe(T1,'visibility','hidden');tt(T2,p,.88,.94,2,3);
 esc(pr,p,.283,.345);poe(PR,'opacity',1-f(p,.565,.592));esc(li,p,.622,.735);poe(LI,'opacity',1-f(p,.832,.85));
 const ap=(e,v)=>{poe(e,'opacity',+v.toFixed(2));poe(e,'visibility',v<.01?'hidden':'')};ap(SO[0],f(p,.24,.30)*(1-f(p,.60,.68)));ap(SO[1],f(p,.60,.67)*(1-f(p,.825,.87)));
 if(fe<.9)for(const e of LU)ap(e,0);else{const a=.5+.28*Math.sin(T*1.7)+.22*Math.sin(T*2.9+1);const c=l(fe,.9,1);ap(LU[0],a*c);ap(LU[1],(1-a*.8)*c)}
 return g<.05&&o>=1}
const some=()=>{if(on){on=false;CB.classList.remove('h5');poe(CB,'--g','0');D.style.visibility='hidden';M.style.visibility=T1.style.visibility=T2.style.visibility='';for(const e of[M,T1,T2])delete e._visibility}};
async function carrega(){for(const i of $$('img')){for(let k=0;k<6;k++){try{i.src=Q+i.dataset.s+(k?'?t='+k:'');await i.decode();break}catch(e){await new Promise(r=>setTimeout(r,200+k*200))}}await new Promise(r=>setTimeout(r,40))}await document.fonts.load('500 20px Figtree');mede();ok=true}
return{cena,some,carrega,ok:()=>ok}})();
