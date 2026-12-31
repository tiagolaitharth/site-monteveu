// Monte Véu: abertura, árvore, gota e galpão, em WebGL2
const LARGA=()=>innerWidth/innerHeight>.6;const NIT={v:2},IMG="img/"+(innerWidth*Math.min(devicePixelRatio||1,2)<=900?"m/":"g/"),dorme=t=>new Promise(r=>setTimeout(r,t)),vem=async(n,k=0)=>{try{const r=await fetch(IMG+n+".webp");if(!r.ok)throw r.status;return await r.blob()}catch(e){if(k>5)throw e;await dorme(300+k*300);return vem(n,k+1)}},BX={};const lt=k=>fetch("img/letras"+k+".webp").then(r=>r.ok?r.blob():Promise.reject(r.status));BX.letras=fetch("img/letras.json");BX.letras0=lt(0);const antes=Promise.allSettled([BX.letras,BX.letras0]);BX.letras1=antes.then(()=>lt(1));for(const n in BX)BX[n].catch(()=>{});for(const n of["tracos","campos","prof"])BX[n]=antes.then(()=>vem(n));BX.tarde=Promise.all([BX.tracos,BX.campos,BX.prof]).then(()=>vem("tarde"));window.GL=document.querySelector('canvas').getContext('webgl2',{alpha:false,antialias:true,preserveDrawingBuffer:location.hash=='#q'});
const PARG=window.GL.getExtension('KHR_parallel_shader_compile');
async function progG(v,f){const gl=window.GL,p=gl.createProgram(),hs=[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]].map(([t,s])=>{const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);gl.attachShader(p,h);return h});gl.linkProgram(p);if(PARG)while(!gl.getProgramParameter(p,PARG.COMPLETION_STATUS_KHR))await dorme(8);else await dorme(30);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw hs.map(h=>gl.getShaderInfoLog(h)).join()+gl.getProgramInfoLog(p);const u={};for(let i=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i--;){const n=gl.getActiveUniform(p,i).name;u[n]=gl.getUniformLocation(p,n)}return{p,u}}
const nada={ok:()=>false,some(){},cena(){},sai(){}};for(const q of['Q5','Q6','Q7'])window[q]??=nada;
let AB=nada,VO=nada;const montaA=async()=>{
// Abertura da Fazenda Sol com Chuva: tres ideias, um motor. ?v=1 desenho ganha vida, ?v=2 noite se acende, ?v=3 voo
const V=1,$=s=>document.querySelector(s),cv=$('canvas'),gl=window.GL;
const parado=matchMedia('(prefers-reduced-motion:reduce)').matches,lim=x=>Math.min(1,Math.max(0,x)),lin=(a,b,x)=>lim((x-a)/(b-a)),sua=x=>x*x*(3-2*x);
// curva continua pelos pontos, sem parar em cada um
function K(p,k){if(p<=k[0][0])return k[0][1];const n=k.length;if(p>=k[n-1][0])return k[n-1][1];let i=0;while(p>k[i+1][0])i++;
 const d=j=>(k[j+1][1]-k[j][1])/(k[j+1][0]-k[j][0]),m=j=>{if(j==0||j==n-1)return 0;const a=d(j-1),b=d(j);return a*b<=0?0:2*a*b/(a+b)},h=k[i+1][0]-k[i][0],t=(p-k[i][0])/h,q=t*t,c=q*t;
 return (2*c-3*q+1)*k[i][1]+(c-2*q+t)*h*m(i)+(3*q-2*c)*k[i+1][1]+(c-q)*h*m(i+1)}
const CAB='#version 300 es\nprecision highp float;\n',
VF=CAB+`layout(location=0)in vec2 a;uniform sampler2D prof;uniform vec4 cam;uniform vec2 foco,tela;out vec2 u;out float w;
void main(){u=a;w=textureLod(prof,a,0.).r;vec2 p=(a-foco)/max(.04,1.-cam.x*w)*cam.y+foco;p+=cam.zw*(.25+w);
 float r=tela.x/tela.y/.5625;p=mix(p,(p-vec2(1.,.5))*1.055+vec2(1.,.5),smoothstep(1.,1.15,r));vec2 s=r<1.?vec2(1./r,1.):vec2(1.,r);gl_Position=vec4((p-.5)*2.*s*vec2(1,-1),.9-w*.8,1);}`,
FF=CAB+`in vec2 u;in float w;out vec4 o;uniform sampler2D foto,tracos,campos,prof;uniform vec2 tela;uniform float emenda,tapa,chove,T,risco,cor,modo,passe;uniform vec3 papA,papB,tinta;
float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fios(vec2 p){float r=0.;for(int j=0;j<3;j++){float e=1.+float(j)*.55;vec2 g=vec2((p.x+p.y*.07)*26.*e,p.y*3.2*e-T*(2.6-float(j)*.35));vec2 c=vec2(floor(g.x),0.);g.y+=h(c+float(j)*9.)*7.;c.y=floor(g.y);
  float a=h(c+float(j)*3.7);vec2 f=fract(g);r+=step(.62,a)*smoothstep(.09*e*.6,.0,abs(f.x-.5))*smoothstep(.05,.55,f.y)*smoothstep(.62,.55,f.y)*(1.-float(j)*.25);}return r;}
void main(){vec2 q=u;float ceu=texture(prof,u).g;if(passe>.5&&ceu>.98)discard;
 float lago=smoothstep(.605,.625,u.y)*(1.-smoothstep(.69,.705,u.y))*smoothstep(.0,.05,u.x)*(1.-smoothstep(.40,.56,u.x));
 q.x+=lago*(n(vec2(u.x*18.,u.y*130.-T*1.1))-.5)*.0075;q+=ceu*vec2(n(u*3.+T*.05)-.5,n(u*3.-T*.04+9.)-.5)*.012;
 float copa=smoothstep(.27,.12,distance(u*vec2(1,1.3),vec2(.80,.735)));q+=copa*(vec2(n(u*26.+T*.7),n(u*26.-T*.6+5.))-.5)*.0032;
 vec3 f=texture(foto,q).rgb,c=texture(campos,u).rgb;float tr=1.-texture(tracos,u).r;tr=smoothstep(.16,.92,tr);
 float od=modo>1.5&&modo<2.5?c.g:c.r,v=1.-smoothstep(risco-.05,risco,od),ponta=v*smoothstep(risco-.16,risco-.02,od)*step(risco,1.02);
 vec3 papel=mix(papA,papB,smoothstep(.0,.62,1.-gl_FragCoord.y/tela.y))*(1.+(h(floor(gl_FragCoord.xy*.5))-.5)*.018);
 vec3 des=mix(papel,mix(tinta,modo>1.5&&modo<2.5?vec3(1.,.93,.76):tinta*.4,ponta),tr*v*(modo>1.5&&modo<2.5?.95:.9));
 float r=n(u*7.)*.6+n(u*19.)*.28+n(u*60.)*.12,K=cor*1.3;float campo=modo<1.5?.04+mix(.60*min(1.,distance(u*vec2(1,1.6),vec2(.30,.88))/.95)+.26*texture(prof,u).b,.44+.22*texture(prof,u).b,ceu)+(r-.5)*.05:modo<2.5?distance(u*vec2(1,1.78),vec2(.30,.99))*.62+c.b*.14+r*.12:distance(u*vec2(1,1.6),vec2(.32,.86))*.76+r*.13;if(modo>1.5&&modo<2.5)campo=mix(campo+.07*smoothstep(.24,.10,distance(u*vec2(1,1.6),vec2(.37,1.215))),.62+(.36-u.y)*.7+r*.05,ceu);else if(modo>2.5)campo=mix(campo,.50+(.36-u.y)*.8+r*.10,ceu);
 float k=K-campo,m=smoothstep(0.,modo<1.5?mix(.17,.50,ceu):.07,k),b=smoothstep(-.02,.05,k)*(1.-smoothstep(.05,.24,k));
 if(modo>1.5&&modo<2.5){float qt=smoothstep(.18,.5,f.r-f.b)*smoothstep(.45,.9,f.r);f*=1.+qt*.16*(n(vec2(T*3.+u.x*40.,u.y*40.))-.4);f=mix(f,f*vec3(.66,.76,1.0),(1.-qt)*.7*smoothstep(.5,.75,u.y));f+=vec3(.20,.12,.04)*(1.-qt)*smoothstep(.24,.05,distance(u*vec2(1,1.5),vec2(.37,1.14)))*f*2.;}
 else f*=1.+.05*(1.-emenda)*(n(u*2.2+vec2(T*.06,0))-.5);
 vec3 agu=mix(papel,f,modo<1.5?mix(.62,.30,ceu):.55)*mix(vec3(1),vec3(1.05,.98,.88),1.);
 vec3 x=mix(des,mix(agu,f,smoothstep(modo<1.5?.02:.04,modo<1.5?mix(.34,.62,ceu):.2,k)),m);x=mix(x,x*mix(vec3(1),tinta,.65),tr*v*m*(1.-smoothstep(.12,.42,k))*(modo>1.5&&modo<2.5?0.:.8));
 if(modo>1.5&&modo<2.5)x+=vec3(1.,.66,.28)*b*(tr*.55+.05)*v;
 if(modo<1.5){float bo=smoothstep(0.,.012,k)*(1.-smoothstep(.012,.05,k));x=mix(x,mix(papel,f*1.1+.06,.8),bo*.2*(1.-ceu)*(1.-smoothstep(.85,1.1,cor)));x*=1.-.10*sin(3.14159*clamp(cor/1.1,0.,1.))*m;}
 if(modo<1.5){vec2 sc=gl_FragCoord.xy/tela.x;sc.y=tela.y/tela.x-sc.y;float ch=smoothstep(-.02,.12,chove)*smoothstep(1.05,.62,chove);if(ch>0.)x=mix(x,mix(tinta,vec3(1.,.97,.9),m),min(1.,fios(sc))*ch*mix(.34,.5,m));}
 float bx=smoothstep(.70,.94,1.-gl_FragCoord.y/tela.y);x*=1.-(modo>1.5&&modo<2.5?.68:.20*(1.-emenda))*bx*m;x*=1.-.45*smoothstep(1.,1.15,tela.x/tela.y/.5625)*smoothstep(.45,.85,cor)*smoothstep(.40,.10,1.-gl_FragCoord.y/tela.y)*m;o=vec4(x,passe>.5?(1.-ceu)*max(max(m,tr*v),tapa):1.);o.rgb*=o.a;}`,
VQ=CAB+`layout(location=0)in vec2 a;uniform vec4 pos,rec;uniform float giro;uniform vec2 tela;out vec2 u,l;
void main(){l=a;u=mix(rec.xy,rec.zw,a);vec2 p=(a-.5)*pos.zw;float s=sin(giro),c=cos(giro);p=mat2(c,s,-s,c)*p;p+=pos.xy;gl_Position=vec4(p.x/tela.x*2.-1.,1.-p.y/tela.y*2.,0,1);}`,
FQ=CAB+`in vec2 u,l;out vec4 o;uniform sampler2D img;uniform vec2 tela;uniform float tipo,alfa,lod,q1,q2;uniform vec3 cA,cB;
void main(){vec4 t=texture(img,u,lod);
 if(tipo<.5){o=vec4(t.rgb,t.a);o*=alfa;}                                                   // ramos (ja multiplicado)
 else if(tipo<1.5){float a=t.r,b=smoothstep(.15,.95,a);vec2 e=smoothstep(vec2(0),vec2(.10),l)*smoothstep(vec2(0),vec2(.10),1.-l);a=smoothstep(.02,.62,a)*alfa*e.x*e.y;o=vec4(mix(cA,cB,b)*a,a);}  // nuvem
 else{float yy=1.-gl_FragCoord.y/tela.y;float a=smoothstep(.055,.10,yy)*max(t.r*(1.-smoothstep(q1-.10,q1,t.b)),t.g*(1.-smoothstep(q2-.22,q2,t.b)))*alfa;float br=smoothstep(q2-.34,q2-.12,t.b);o=vec4(mix(cA,cB,br)*a,a);}}`;
function prog(v,f){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(h);gl.attachShader(p,h)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw gl.getProgramInfoLog(p);const u={};for(let i=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i--;){const n=gl.getActiveUniform(p,i).name;u[n]=gl.getUniformLocation(p,n)}return{p,u}}
const[F,Q]=await Promise.all([progG(VF,FF),progG(VQ,FQ)]);
const NX=72,NY=128,pts=[],ind=[];for(let j=0;j<=NY;j++)for(let i=0;i<=NX;i++){pts.push(i/NX,j/NY);if(i<NX&&j<NY){const a=j*(NX+1)+i;ind.push(a,a+1,a+NX+1,a+1,a+NX+2,a+NX+1)}}
function malha(p,i){const v=gl.createVertexArray();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(p),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(i),gl.STATIC_DRAW);return v}
const MF=malha(pts,ind),MQ=malha([0,0,1,0,0,1,1,1],[0,1,2,1,3,2]);
function tex(im,mip=true,pre=false){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pre);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);for(const w of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,w,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);if(mip)gl.generateMipmap(gl.TEXTURE_2D);return t}
const abre=(n,o)=>fetch(n).catch(()=>new Promise(r=>setTimeout(r,600)).then(()=>fetch(n))).then(r=>r.blob()).then(b=>createImageBitmap(b,o));
// texto vira parte da cena: vermelho = contorno, verde = cheio, azul = ordem da escrita
const G='Gloock, serif',I='italic 400 {}px "Instrument Serif", serif';
function escreve(linhas){const L=1400,ls=linhas.map(l=>({alt:0,...l})),A=ls.reduce((s,l)=>s+l.t*l.e,0)+140,mk=()=>{const c=document.createElement('canvas');c.width=L;c.height=A;return c.getContext('2d',{willReadFrequently:true})},a=mk(),b=mk(),d=mk();let y=60;
 ls.forEach((l,i)=>{y+=l.t*l.e;const fo=t=>l.i?I.replace('{}',t):`400 ${t}px ${G}`;b.font=fo(l.t);const lg=b.measureText(l.s).width,f=fo(l.t*Math.min(1,(l.m||1330)/lg));for(const c of[a,b]){c.font=f;c.textAlign=l.a||'center';c.fillStyle=c.strokeStyle='#fff';c.lineWidth=3;c.lineJoin='round'}const x=L*(l.x??.5);a.strokeText(l.s,x,y);b.fillText(l.s,x,y);
  const w=b.measureText(l.s).width,x0=l.a=='left'?x:l.a=='right'?x-w:x-w/2,g=d.createLinearGradient(x0,0,x0+w,0),n=ls.length;g.addColorStop(0,`rgb(0,0,${255*i/n|0})`);g.addColorStop(1,`rgb(0,0,${255*(i+1)/n|0})`);d.fillStyle=g;d.fillRect(0,y-l.t*l.e,L,l.t*l.e+l.t*.3)});
 const R=a.getImageData(0,0,L,A),B=b.getImageData(0,0,L,A).data,D=d.getImageData(0,0,L,A).data,r=R.data;for(let i=0;i<r.length;i+=4){r[i]=r[i+3];r[i+1]=B[i+3];r[i+2]=D[i+2];r[i+3]=255}return{t:tex(R),r:A/L}}
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255);
const TX={1:[[{s:'Uma fazenda',t:232,e:1},{s:'inteira para um',t:200,e:1.0},{s:'sim.',t:470,e:.86,i:1,x:.56}],[{s:'Com sol',t:280,e:1},{s:'ou com chuva.',t:330,e:.86,i:1}]],
 2:[[{s:'Um fim',t:300,e:.95},{s:'de semana.',t:262,e:.98}],[{s:'Um',t:230,e:1,x:.025,a:'left'},{s:'casamento.',t:372,e:.80,i:1,x:.025,a:'left'}]],
 3:[[{s:'Sol',t:640,e:.8,x:.36},{s:'com',t:210,e:.8,i:1,x:.80},{s:'Chuva',t:500,e:.9}],[{s:'Na serra',t:270,e:1},{s:'paulista.',t:400,e:.80,i:1}],[{s:'Das dez',t:270,e:1},{s:'às quatro.',t:380,e:.80,i:1}]]};
const CENAS={
1:{papA:'#f4f1ea',papB:'#ece6da',tinta:'#23392f',foto:'tarde',cab:()=>'#23392f',
 foco:[.285,.56],t:[[0,1.75],[.40,0],[.54,.05],[0.78,.215]],z:[[0,1.12],[.40,1]],x:[[0,.02],[.4,0],[0.78,.043]],y:[[0,.12],[.4,0],[0.78,.004]],
 risco:[[0,.16],[.36,1.12]],cor:[[.30,0],[.70,1.28]],fim:''},
2:{papA:'#0a1730',papB:'#0e1d33',tinta:'#e0b063',foto:'noite',cab:()=>'#f6ead2',
 foco:[.42,.60],t:[[0,0],[.34,.05],[.62,.14],[1,.46]],z:[[0,1.42],[.34,1],[1,1]],x:[[0,-.16],[.34,0],[1,.04]],y:[[0,-.02],[.34,0],[1,-.03]],
 risco:[[0,.12],[.36,1.12]],cor:[[.32,0],[.86,1.14]],fim:'Uma festa por fim de semana, para até 180 convidados.'},
3:{papA:'#cfdbe4',papB:'#f7ebdc',tinta:'#23392f',foto:'tarde',cab:p=>p>.285&&p<.655?'#ffffff':'#23392f',
 foco:[.40,.60],t:[[0,0],[.45,0],[.72,.18],[1,.60]],z:[[0,1.02],[.45,1.02],[1,1.04]],x:[[0,0],[.5,0],[.72,.02],[1,.05]],y:[[0,0],[.5,0],[1,-.03]],
 risco:[[.22,0],[.32,.42],[.54,1.12]],cor:[[.56,0],[.86,1.14]],fim:'Casamento no campo, a 1h30 de São Paulo.'}},C=CENAS[V];
const REC=[[.29,.185,.94,.37],[.03,.415,.61,.60],[.36,.625,.95,.815]];
// nuvens: x e y no plano, z = quando passam pela camera
const NU=[[-.95,.50,.09,0,2.6],[1.05,-.50,.17,1,3.0],[-1.0,-.42,.27,2,3.2],[1.05,.62,.36,0,3.4]];
let nit=2,lento=0,I_,X,mx=0,my=0,sx=0,sy=0;
function dim(){const d=Math.min(devicePixelRatio||1,NIT.v),b=cv.getBoundingClientRect(),w=Math.round(b.width*d),h=Math.round(b.height*d);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}return[w,h]}
function fazenda(c,passe,T,W,H){gl.useProgram(F.p);gl.bindVertexArray(MF);const u=F.u;['foto','tracos','campos','prof'].forEach((n,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,I_[n]);gl.uniform1i(u[n],i)});
 gl.uniform2f(u.tela,W,H);gl.uniform2fv(u.foco,C.foco);gl.uniform4f(u.cam,c.t,c.z,c.x,c.y);gl.uniform1f(u.tapa,TT==2?1:0);gl.uniform1f(u.T,T);gl.uniform1f(u.emenda,c.emenda);gl.uniform1f(u.chove,c.chove);gl.uniform1f(u.risco,c.risco);gl.uniform1f(u.cor,c.cor);gl.uniform1f(u.modo,V);gl.uniform1f(u.passe,passe);gl.uniform3fv(u.papA,hex(C.papA));gl.uniform3fv(u.papB,hex(C.papB));gl.uniform3fv(u.tinta,hex(C.tinta));
 gl.enable(gl.DEPTH_TEST);gl.drawElements(gl.TRIANGLES,ind.length,gl.UNSIGNED_SHORT,0);gl.disable(gl.DEPTH_TEST)}
function quad(o,W,H){gl.useProgram(Q.p);gl.bindVertexArray(MQ);const u=Q.u;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,o.t);gl.uniform1i(u.img,0);gl.uniform2f(u.tela,W,H);gl.uniform4f(u.pos,o.x*W,o.y*H,o.w,o.h);gl.uniform4fv(u.rec,o.rec||[0,0,1,1]);gl.uniform1f(u.giro,o.g||0);gl.uniform1f(u.tipo,o.tipo);gl.uniform1f(u.alfa,o.a);gl.uniform1f(u.lod,o.lod||0);gl.uniform1f(u.q1,o.q1??2);gl.uniform1f(u.q2,o.q2??2);gl.uniform3fv(u.cA,o.cA||[1,1,1]);gl.uniform3fv(u.cB,o.cB||[1,1,1]);gl.drawElements(gl.TRIANGLES,6,gl.UNSIGNED_SHORT,0)}
// texto que vem de longe, para e passa pela camera
function texto(i,p,T,W,H,o){const e=sua(lin(o.vem[0],o.vem[1],p)),s=lin(o.vai[0],o.vai[1],p),esc=(.55+.45*e)*(1+2.6*s*s),a=(o.vem[1]>0?lim(e*2):1)*(1-sua(lin(...(o.some||[.5,.8]),s)));if(a<=.003)return;const w=W*o.l*esc,tt=X[i];
 quad({t:tt.t,x:o.x+(o.dx||0)*s*s,y:o.y+(o.dy||0)*s*s+Math.sin(T*.5)*.0015,w,h:w*tt.r,tipo:2,a,lod:-.4+(1-e)*2.4+s*2.2,q1:o.q1,q2:o.q2,cA:hex(o.cA),cB:hex(o.cB)},W,H)}
function cena(p,T){const[W,H]=dim(),r=1-Math.min(1,p*3);gl.viewport(0,0,W,H);gl.clearColor(...hex(C.papA),1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthFunc(gl.LEQUAL);
 if(ok&&TI<0)TI=location.hash=='#q'?0:T;const ent=TI<0?0:parado?1:sua(lin(0,2.6,T-TI)),c={t:K(p,C.t)+Math.sin(T*.35)*.018,z:K(p,C.z),x:K(p,C.x)+sx*.010*(1-lin(.60,0.76,p))+Math.sin(T*.27)*.003,y:K(p,C.y)+sy*.006*(1-lin(.60,0.76,p)),risco:K(p,C.risco)*(V==3?1:ent),cor:K(p,C.cor),chove:-1,emenda:sua(lin(.66,0.77,p))};
 if(V==3&&p<.3)c.risco=K(p,C.risco);
 fazenda(c,0,T,W,H);
 const wq=parado?2:T;
 letras(p,T,W,H,c);
 if(V==2){texto(0,p,T,W,H,{l:.90,x:.5,y:.205,vem:[-1,0],vai:[.15,.38],dy:-.2,q1:lin(.2,2.2,wq)*1.12,q2:lin(.8,2.8,wq)*1.24,cA:'#f6ead2',cB:'#ffb84d'});
  texto(1,p,T,W,H,{l:.94,x:.5,y:.19,vem:[.25,.38],vai:[1.2,1.5],q1:lin(.27,.40,p)*1.12,q2:lin(.30,.50,p)*1.24,cA:'#fff3da',cB:'#ffb84d'});}
 if(TT==2&&p<.99){gl.enable(gl.SCISSOR_TEST);gl.scissor(0,TT==2?0:Math.round(H*.54),W,Math.round(H*(TT==2?.85:.31)));fazenda(c,1,T,W,H);gl.disable(gl.SCISSOR_TEST)}lagoTexto(p,T,W,H,c);
 if(V==3){const nuv=(k,camada)=>{const[x,y,z,q,b]=NU[k],av=p*1.0+.0,d=(z-av)*3.2+.16;if(d<.13||(camada?d>=.62:d<.62))return;const s=.42/d,al=lin(.13,.30,d)*(1-lin(1.75,2.6,d)*.35),R=REC[q],w=W*b*s*.62,as=(R[3]-R[1])/(R[2]-R[0])*1344/756;
   quad({t:I_.nuvens,x:.5+(x*s*.9)+Math.sin(T*.12+k)*.012,y:.46+y*s*.5,w,h:w*as,rec:k%2?[R[2],R[1],R[0],R[3]]:R,tipo:1,a:al*.97,lod:lin(.5,.14,d)*3,cA:[.84,.88,.92],cB:[1,.99,.97],g:(k%3-1)*.06},W,H)};
  for(let k=NU.length;k--;)nuv(k,0);
  texto(0,p,T,W,H,{l:.94,x:.5,y:.44,vem:[-1,0],vai:[.12,.40],dy:.02,q1:lin(.1,1.6,wq)*1.12,q2:lin(.4,2.2,wq)*1.24,cA:'#23392f',cB:'#7d8f86'});
  for(let k=NU.length;k--;)nuv(k,1);
  const re=sua(lin(.27,.44,p)),b=lin(.45,.68,p),s=2.7-1.68*re+.45*b+5.6*b*b*b,w=Math.max(W,H*.5625)*1.06*s;if(p>.27&&b<1)quad({t:I_.ramos,x:.5+(.5-.52)*(s-1),y:.5+.10*(s-1)+Math.sin(T*.6)*.002,w,h:w/.5625,g:Math.sin(T*.4)*.004-(1-re)*.10,tipo:0,a:lin(.27,.32,p)*(1-lin(.90,1,b)),lod:(1-re)*3.4+b*b*2.6},W,H);
  texto(1,p,T,W,H,{l:.56,x:.52,y:.40,vem:[.27,.40],vai:[.51,.74],dy:.0,some:[.30,.56],q1:lin(.27,.36,p)*1.12,q2:lin(.29,.41,p)*1.24,cA:'#23392f',cB:'#a5762f'});
  texto(2,p,T,W,H,{l:.80,x:.5,y:.20,vem:[.56,.70],vai:[1.2,1.5],q1:lin(.565,.66,p)*1.12,q2:lin(.59,.76,p)*1.24,cA:'#23392f',cB:'#a5762f'})}
 document.querySelector('header').style.setProperty('--c',LARGA()&&p>.485?'#fbf1de':C.cab(p));0&&$('header').style.setProperty('--g',V==3?lin(.255,.285,p)*(1-lin(.60,.655,p)):0);}
const ler=()=>lim(scrollY/(document.body.scrollHeight-innerHeight));let p=0,ok=false;
let foto=false,TI=-1;const vazio=(r,g,b)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([r,g,b,255]));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);return t};
I_={foto:vazio(255,255,255),tracos:vazio(255,255,255),campos:vazio(0,0,0),prof:vazio(0,0,0)};
const carrega=async es=>{const p=async n=>createImageBitmap(await BX[n],{colorSpaceConversion:'none',premultiplyAlpha:'none'}),ft=p('tarde');ft.catch(()=>{});const[b,d,e]=await Promise.all(['tracos','campos','prof'].map(p)),N={};N.tracos=tex(b);await dorme(8);N.campos=tex(d,false);N.prof=tex(e,false);Object.assign(I_,N);ok=true;I_.foto=tex(await ft);await es;foto=true};
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1});
const cena1=(p,T)=>{sx+=(mx-sx)*.05;sy+=(my-sy)*.05;cena(p,T)};

// Letras da abertura da chuva, uma a uma. ?t=1 tinta, ?t=2 paisagem, ?t=3 agua
const TT=1;
const FRASES=[{l:.94,y:.245,ls:[{s:'Uma fazenda',t:232,e:1},{s:'inteira para um',t:200,e:1},{s:'sim.',t:470,e:.86,i:1,x:.56}]},
 {l:.86,y:.20,ls:[{s:'Com sol,',t:300,e:1},{s:'é lá fora.',t:350,e:.92,i:1}]}];
const VL=`#version 300 es
precision highp float;layout(location=0)in vec2 a;uniform vec4 pos;uniform float giro,ext;uniform vec2 tela;out vec2 l;
void main(){l=vec2(a.x,a.y*(1.+ext));vec2 p=(l-.5)*pos.zw;float s=sin(giro),c=cos(giro);p=mat2(c,s,-s,c)*p+pos.xy;gl_Position=vec4(p.x/tela.x*2.-1.,1.-p.y/tela.y*2.,0,1);}`,
FL=`#version 300 es
precision highp float;in vec2 l;out vec4 o;uniform sampler2D img,fundo;uniform vec4 rec,pos;uniform float ext,modo,e,s,T,sem,sol,alfa,lod;uniform vec3 cA,cB;uniform vec2 tela;
float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
vec3 g(vec2 p,float d){vec2 q=clamp(p,0.,1.);vec3 r=textureLod(img,mix(rec.xy,rec.zw,q),max(0.,lod+d)).rgb;vec2 b=step(vec2(0),p)*step(p,vec2(1));return r*b.x*b.y;}
void main(){vec2 r=l*pos.zw/tela.x;vec3 t=g(l,0.);vec3 c=cA;float a=0.;
 if(modo<1.5){ // pena: contorno na ordem do traco, hachura, tinta cheia; depois a chuva faz escorrer
  float fr=e*1.75,li=t.r*(1.-smoothstep(fr-.03,fr,t.b)),pt=li*smoothstep(fr-.22,fr-.02,t.b)*step(fr,1.2);
  float ha=abs(fract((r.x*1.+r.y*.75)*92.)-.5)*2.,f=smoothstep(.34,.80,e-(l.x-.5)*.12),ch=t.g*smoothstep(1.-f*1.15,1.-f*1.15+.25,ha*.8+n(l*20.+sem)*.2)*step(.001,f);ch=mix(ch,t.g,smoothstep(.78,1.,e));
  a=max(li,ch);c=mix(cA,cB,max(pt,.85*(1.-smoothstep(.75,1.,e))*ch));
  if(s>0.){vec2 wa=(vec2(n(l*4.+sem*5.),n(l*4.+sem*5.+20.))-.5)*.07*s+(vec2(n(l*15.),n(l*15.+9.))-.5)*.018*s;float v=g(l+wa,.4+s*3.6).g,th=mix(.5,.07,smoothstep(0.,.7,s)),bd=smoothstep(th-.34*(1.-smoothstep(0.,.5,s)),th+.30+.2*s,v),an=bd*(1.-smoothstep(th+.08,th+.30,v));
   float nu=(1.-smoothstep(.0,.62,s))*(.82+.18*n(l*6.+sem*6.));a=bd*(1.-smoothstep(.30,1.,s));c=mix(cA,vec3(.27,.41,.35),smoothstep(.25,.9,s)*.6);}}
 else if(modo<2.5){ // aquarela: a gota cai na letra e a cor se espalha ate a borda
  vec2 go=vec2(.35+.3*h(vec2(sem,1.)),.35+.35*h(vec2(sem,2.)));float ca=distance(l,go)*.85+(n(l*5.+sem)-.5)*.35+(n(l*17.)-.5)*.10,k=e*1.35-ca,m=smoothstep(0.,.05,k),mo=g(l,3.6).g;
  float bo=smoothstep(0.,.02,k)*(1.-smoothstep(.02,.12,k)),be=1.-smoothstep(.35,.95,g(l,2.2).g);
  a=t.g*m*mix(.62,1.,smoothstep(.1,.75,k));a=max(a,mo*m*.42*(1.-smoothstep(.45,1.,e)));
  c=mix(cB,cA,clamp(smoothstep(.05,.6,k)*.95+be*.45+(n(l*4.+sem*3.)-.5)*.5*(1.-e*.6),0.,1.));c=mix(c,cA*.8,bo*.6);
  a=max(a,t.r*smoothstep(0.,.25,e)*.5*(1.-m));}
 else if(modo<3.5){ // letra na paisagem: solida, com a luz passando por ela
  float br=smoothstep(.10,.0,abs(r.x*.8+r.y*.5-fract(T*.10+.15)*1.6+pos.x/tela.x-.4));a=g(l,s*2.).g;c=mix(cA,cB,clamp(sol+br*.35+(1.-smoothstep(.0,.9,g(l,1.6).g))*.55,0.,1.));}
 else if(modo<4.5){ // escrita na agua: a onda abre e acalma
  float am=.055*(1.-e)+.010,o1=n(vec2(l.x*1.4+sem,l.y*9.-T*1.2))-.5,o2=n(vec2(l.x*2.,l.y*17.+T*1.+sem))-.5;vec2 q=l+vec2(o1*am*2.2+o2*am,o2*am*.5);a=g(q,(1.-e)*3.2).g*smoothstep(0.,.8,e)*(.80+.2*n(vec2(l.x*3.,l.y*26.-T*1.6)));c=mix(cA,cB,smoothstep(.55,.9,n(vec2(l.x*4.+sem,l.y*22.-T*1.4)))*.6);float so=g(q+vec2(0,-.01),3.).g*.75*e;a*=alfa;o=vec4(c*a+vec3(.13,.10,.05)*so*(1.-a),a+so*(1.-a));return;}
 else if(modo<5.5){ // cai como gota de tinta, bate e respinga
  float dg=smoothstep(.10,.42,s);vec2 dp=(l-vec2(.5,.56))*vec2(pos.z/pos.w,1.);dp.x*=1.+1.6*smoothstep(.05,-.16,dp.y);a=max(g((l-vec2(.5,.56))*(1.+dg*1.5)+vec2(.5,.56),dg*3.).g*(1.-smoothstep(.55,1.,dg)),smoothstep(.055,.035,length(dp*vec2(1.,.55)))*smoothstep(.35,.9,dg));float w=e;for(int k=0;k<7;k++){float q=float(k),v=h(vec2(q,sem));vec2 pp=vec2(.5+(h(vec2(q,sem+4.))-.5)*w*1.7,.80-w*(1.1+v)*.55+w*w*(1.3+v*.5));a=max(a,smoothstep(.035*(1.-w),.0,distance((l-pp)*vec2(pos.z/pos.w,1.),vec2(0)))*step(.01,w)*step(w,.99));}
  c=mix(cA,cB,smoothstep(.9,.1,w)*step(.001,w)*step(w,.99)*.6);}
 else{ // agua: a fazenda aparece torta por dentro da letra; o sol deixa a agua verde
  vec2 px=vec2(1.2)/pos.zw*2.;float hh=g(l,3.).g*.6+g(l,2.).g*.4;vec2 gr=vec2(g(l+vec2(px.x*3.,0),2.4).g-g(l-vec2(px.x*3.,0),2.4).g,g(l+vec2(0,px.y*3.),2.4).g-g(l-vec2(0,px.y*3.),2.4).g);
  float fo=smoothstep(.0,1.,e),co=smoothstep(.62-.42*fo,.72-.42*fo,mix(n(l*8.+sem)*.75+t.g*.2,t.g,fo*fo));a=t.g*co;
  vec2 uv=gl_FragCoord.xy/tela;vec3 re=texture(fundo,uv+vec2(-gr.x,gr.y)*.14+vec2(0,.03)).rgb;vec3 ve=re*mix(vec3(.94,.97,1.),vec3(.16,.30,.23),sol);
  float es=pow(clamp(dot(normalize(vec3(-gr*2.6,.8)),normalize(vec3(-.45+.25*sin(T*.7),-.65,.62))),0.,1.),22.);c=ve*(1.-.25*length(gr))+es*vec3(1.,.95,.84)*.42;c=mix(c,c*.86,smoothstep(.9,.35,g(l,1.2).g)*.8);
  float sb=g(l-vec2(.012,.018),2.2).g*fo*.28;o=vec4(c*a,a+sb*(1.-a));float y0=1.-gl_FragCoord.y/tela.y;o*=alfa*smoothstep(.055,.10,y0);return;}
 float yy=1.-gl_FragCoord.y/tela.y;a*=alfa*smoothstep(.055,.10,yy);o=vec4(c*a,a);}`;
let LP,LX=[],LF;const ruidoJ=j=>{const x=Math.sin(j*91.7+3.1)*4375.85;return x-Math.floor(x)},EA=.62,BASE=.74,ALT=1.34,PAD=.24;
async function prontas(){LP=await progG(VL,FL);LF=gl.createTexture();const js=await(await BX.letras).json(),f=[];for(const k of[0,1]){f.push({...js[k],F:FRASES[k],t:tex(await createImageBitmap(await BX['letras'+k],{colorSpaceConversion:'none',premultiplyAlpha:'none'}))});LX=f}}
async function prepara(){LP=await progG(VL,FL);LF=gl.createTexture();const feito=LX=[];for(const F of FRASES)feito.push(await(async()=>{const L=1400,m=document.createElement('canvas').getContext('2d'),fo=(q,t)=>q.i?I.replace('{}',t):`400 ${t}px ${G}`,gs=[];let y=60;const A=F.ls.reduce((s,q)=>s+q.t*q.e,0)+140;
 F.ls.forEach((q,li)=>{y+=q.t*q.e;m.font=fo(q,q.t);const t=q.t*Math.min(1,1330/m.measureText(q.s).width);m.font=fo(q,t);const w=m.measureText(q.s).width,x0=L*(q.x??.5)-w/2;[...q.s].forEach((ch,k)=>{if(ch==' ')return;const wc=m.measureText(ch).width;gs.push({ch,li,k,q,t,x:x0+m.measureText(q.s.slice(0,k+1)).width-wc,y,w:wc})})});
 const LA=2048;let cx=0,cy=0,al=0;gs.forEach(g=>{g.cw=Math.ceil((g.w+2*PAD*g.t)*EA);g.ca=Math.ceil(ALT*g.t*EA);if(cx+g.cw+4>LA){cx=0;cy+=al+4;al=0}g.cx=cx;g.cy=cy;cx+=g.cw+4;al=Math.max(al,g.ca)});const HA=cy+al;
 const mk=()=>{const c=document.createElement('canvas');c.width=LA;c.height=HA;const x=c.getContext('2d',{willReadFrequently:true});x.lineJoin='round';return x},a=mk(),b=mk(),d=mk();
 const NK=34;for(const g of gs){await dorme(0);const f=fo(g.q,g.t*EA),px=g.cx+PAD*g.t*EA,py=g.cy+BASE*g.ca;for(const c of[a,b,d]){c.font=f;c.fillStyle=c.strokeStyle='#fff'}a.lineWidth=2.6;a.strokeText(g.ch,px,py);b.fillText(g.ch,px,py);
  d.lineWidth=9;const sg=g.t*EA*.26;d.setLineDash([sg*1.15,1e5]);for(let k=0;k<NK;k++){d.lineDashOffset=-k*sg;d.strokeStyle=`rgb(${k+1},0,0)`;d.strokeText(g.ch,px,py)}}
 const R=a.getImageData(0,0,LA,HA),r=R.data,B=b.getImageData(0,0,LA,HA).data,D=d.getImageData(0,0,LA,HA).data;
 for(const g of gs){await dorme(0);let mx=1;for(let q=0;q<2;q++)for(let yy=g.cy;yy<g.cy+g.ca;yy++)for(let xx=g.cx;xx<g.cx+g.cw;xx++){const i=(yy*LA+xx)*4;if(!q){if(D[i+3]>250&&D[i]>mx)mx=D[i]}else{r[i]=r[i+3];r[i+1]=B[i+3];r[i+2]=D[i+3]?Math.min(255,D[i]/mx*255):0;r[i+3]=255}}g.rec=[g.cx/LA,g.cy/HA,(g.cx+g.cw)/LA,(g.cy+g.ca)/HA]}
 if(location.hash=="#assa")(window.ASSA??=[]).push({gs,A,L,w:LA,h:HA,R:R.data});return{F,gs,A,L,t:tex(R)}})());LX=feito}
function letra(f,g,W,H,o){const X=LX[f],E=Math.min(W,H*.5625)*X.F.l/X.L*(o.z||1),cx=W*(o.cx??.5),cy=H*(o.cy??X.F.y),w=g.cw/EA*E,h=g.ca/EA*E,x=cx+(g.x+g.w/2-(o.ox??X.L/2))*E,y=cy+(g.y-(o.oy??X.A/2))*E-(BASE-.5)*h,u=LP.u;
 gl.uniform4f(u.pos,x+(o.dx||0),y+(o.dy||0),w*(o.sx||1),h*(o.sy||1));gl.uniform4fv(u.rec,g.rec);gl.uniform1f(u.giro,o.g||0);gl.uniform1f(u.ext,o.ext||0);gl.uniform1f(u.modo,o.m);gl.uniform1f(u.e,o.e??1);gl.uniform1f(u.s,o.s||0);gl.uniform1f(u.sem,ruidoJ(g.x+g.li*7));gl.uniform1f(u.sol,o.sol||0);gl.uniform1f(u.alfa,o.a??1);gl.uniform1f(u.lod,Math.max(0,Math.log2(EA/E/ (o.sx||1))-.3));gl.uniform3fv(u.cA,hex(o.cA||'#23392f'));gl.uniform3fv(u.cB,hex(o.cB||'#b8822f'));gl.drawElements(gl.TRIANGLES,6,gl.UNSIGNED_SHORT,0)}
function sobe(g,j,p,T,W,H,wq){const r=ruidoJ(j*3+1),k=j/LX[0].gs.length,e=sai(lin(.25+k*1.7,1.65+k*1.7,wq)),rl=g.li/2,s=lin(.40+.02*rl,.56+.02*rl,p),z=(1+(2.2+1.4*rl)*s*s)*Math.min(1,Math.pow(H/W/2.164,1.15));
 if(e>0&&s<1)letra(0,g,W,H,{m:3,s:s*.7,z:.92*z,cy:.213-.05*Math.max(0,z-1),dy:(1-e)*H*.30+Math.sin(T*.9+j)*H*.0012,g:(1-e)*(r-.5)*.5,a:1-lin(.55,.85,s),sol:(1-e)*.7})}
const mola=x=>x<=0?0:x>=1?1:1-Math.exp(-6*x)*Math.cos(9.5*x),sai=x=>1-Math.pow(1-x,3);
function letras(p,T,W,H,c){gl.useProgram(LP.p);gl.bindVertexArray(MQ);const u=LP.u,X0=LX[0],X1=LX[1]||{t:null,gs:[]},n0=X0.gs.length;gl.uniform2f(u.tela,W,H);gl.uniform1f(u.T,T);gl.uniform1i(u.img,0);gl.uniform1i(u.fundo,1);
 const wq=parado?9:Math.max(T,p*22);
 if(TT==3&&p>.52){gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,LF);gl.copyTexImage2D(gl.TEXTURE_2D,0,gl.RGB,0,0,W,H,0);for(const q of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,q,gl.LINEAR);for(const q of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,q,gl.CLAMP_TO_EDGE)}
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,X0.t);
 X0.gs.forEach((g,j)=>{const r=ruidoJ(j*3+1),k=j/n0;
  if(TT==1){const e=lin(.25+k*1.9,1.55+k*1.9,wq),s=lin(.44+.008*g.li+.012*k,.54+.008*g.li+.012*k,p+(LARGA()?.075:0));if(e>0&&s<1)letra(0,g,W,H,{m:1,e,s,z:1+.04*s})}
  if(TT==2&&p<=.40)sobe(g,j,p,T,W,H,wq);
  if(TT==3){const t0=.2+1.9*((j*.618)%1),q=lin(t0,t0+.42,wq),po=lin(t0+.42,t0+1.1,wq),s=lin(.41+.10*r,.56+.08*r,p),am=po<1?Math.sin(po*13)*Math.exp(-po*5)*.22:0;if(q>0&&s<1)letra(0,g,W,H,{m:5,e:po<1?po:0,s,dy:-(1-q*q)*H*.45+s*s*H*.75,sx:1-(1-q)*.35+am-(s*.3),sy:1+(1-q)*.8-am+s*.5,a:Math.min(1,q*3)*(1-lin(.8,1,s))})}});
 gl.bindTexture(gl.TEXTURE_2D,X1.t);
 X1.gs.forEach((g,j)=>{const k=j/X1.gs.length,r=ruidoJ(j*5+2);
  if(TT==1){const e=g.li?lin(.615+k*.05,.70+k*.05,p):lin(.532+k*.06,.615+k*.06,p+(LARGA()?.062:0));if(e>0)letra(1,g,W,H,{m:2,e,cA:LARGA()?"#fbf1de":0,cB:LARGA()?"#e2ab58":0})}
  if(TT==2&&g.li==0){const e=sai(lin(.535+k*.12,.65+k*.12,p));if(e>0)letra(1,g,W,H,{m:3,z:1.12,cy:.255,dy:(1-e)*H*.26+Math.sin(T*.8+j)*H*.0012,sol:(1-e)*.9,g:(1-e)*(r-.5)*.4})}
  if(TT==3){const e=g.li?lin(.74+.06*r,.86+.06*r,p):lin(.53+.06*r,.64+.06*r,p);if(e>0)letra(1,g,W,H,{m:6,e,sol:.42+.58*lin(g.li?.80:.62,g.li?.94:.74,p),dy:Math.sin(T*1.1+j*.9)*H*.0014})}})}
// a segunda linha escrita no lago acompanha a agua quando a camera avanca
function lagoTexto(p,T,W,H,c){if(TT!=2)return;gl.useProgram(LP.p);gl.bindVertexArray(MQ);gl.uniform2f(LP.u.tela,W,H);gl.uniform1f(LP.u.T,T);gl.uniform1i(LP.u.img,0);gl.uniform1i(LP.u.fundo,0);const X1=LX[1];gl.activeTexture(gl.TEXTURE0);if(p>.40&&p<.70){gl.bindTexture(gl.TEXTURE_2D,LX[0].t);LX[0].gs.forEach((g,j)=>sobe(g,j,p,T,W,H,9))}gl.bindTexture(gl.TEXTURE_2D,X1.t);
 const w=.425,d=1/(1-c.t*w)*c.z,fx=C.foco[0],fy=C.foco[1],u0=.372,v0=.648,r=W/H/.5625,px=(u0-fx)*d+fx+c.x*(.25+w),py=(v0-fy)*d+fy+c.y*(.25+w),ls=X1.gs.filter(g=>g.li==1);
 ls.forEach((g,j)=>{const e=lin(.74+j*.007,.86+j*.007,p);if(e>0)letra(1,g,W,H,{m:4,e,z:.65*d*Math.max(1,.8/r*.75+.25),cx:(px-.5)/Math.min(1,r)+.5,cy:py,oy:g.y-g.t*.25,sy:.86,cA:'#fdf6e6',cB:'#ffd58a'})})}

return{cena:cena1,carrega,escrita:()=>location.hash=="#assa"?fontes().then(prepara):prontas().catch(()=>fontes().then(prepara)),titulo:()=>LX.length>0,aquece:async()=>{const[W,H]=dim();gl.viewport(0,0,W,H);gl.clearColor(...hex(C.papA),1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);await dorme(20);fazenda({t:1.7,z:1.1,x:0,y:0,risco:0,cor:0,chove:-1,emenda:0},0,0,W,H);await dorme(20);while(!LX.length)await dorme(8);gl.enable(gl.BLEND);gl.useProgram(LP.p);gl.bindVertexArray(MQ);gl.uniform2f(LP.u.tela,W,H);gl.uniform1i(LP.u.img,0);gl.uniform1i(LP.u.fundo,1);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,LX[0].t);letra(0,LX[0].gs[0],W,H,{m:1,e:.5,a:0});await dorme(20)},ok:()=>ok,foto:()=>foto,I:()=>I_}};
const montaV=async()=>{
// Segunda dobra: a camera vai ate a arvore da festa, volta, chove e a palavra vira a gota. ?v=1 reto, ?v=2 curva, ?v=3 mergulho
const V=3,$=q=>document.querySelector(q),cv=$('canvas'),gl=window.GL;
const lim=x=>Math.max(0,Math.min(1,x)),lin=(a,b,x)=>lim((x-a)/(b-a)),sua=x=>x*x*(3-2*x),hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255);
function K(p,k){if(p<=k[0][0])return k[0][1];const n=k.length;if(p>=k[n-1][0])return k[n-1][1];let i=0;while(p>k[i+1][0])i++;
 const d=j=>(k[j+1][1]-k[j][1])/(k[j+1][0]-k[j][0]),m=j=>{if(j==0||j==n-1)return 0;const a=d(j-1),b=d(j);return a*b<=0?0:2*a*b/(a+b)},h=k[i+1][0]-k[i][0],t=(p-k[i][0])/h,q=t*t,c=q*t;
 return (2*c-3*q+1)*k[i][1]+(c-2*q+t)*h*m(i)+(3*q-2*c)*k[i+1][1]+(c-q)*h*m(i+1)}
const G='Gloock, serif',I='italic 400 {}px "Instrument Serif", serif',parado=matchMedia('(prefers-reduced-motion:reduce)').matches,VERDE='#23392f',CREME='#fbf1de',OURO='#e2ab58';
const FRASES=[{l:.86,y:.20,ls:[{s:'Com sol,',t:300,e:1},{s:'é lá fora.',t:350,e:.92,i:1}]},{l:.88,y:.185,ls:[{s:'Céu aberto,',t:255,e:1},{s:'festa na árvore.',t:290,e:.95,i:1}]},{l:.86,y:.20,ls:[{s:'E com',t:300,e:1},{s:'chuva?',t:400,e:.88,i:1}]},{l:.88,y:.185,ls:[{s:'A festa só',t:300,e:1},{s:'muda de teto.',t:325,e:.95,i:1}]},{l:.88,y:.195,ls:[{s:'Lá fora, chove.',t:215,e:1},{s:'Aqui, valsa.',t:330,e:1,i:1}]}];
// g = tempo da gota, depois que a palavra esta escrita
const G0=.60,g=x=>G0+x*(1-G0),HORA=[V==3?[-1,-.5,.035,.095,VERDE]:[-1,-.5,.055,.125,VERDE],[V==3?.085:.11,.26,.385,.45,CREME],[.435,.55,g(.07),g(.165),CREME],[g(.15),g(.34),g(.50),g(.59),CREME],[g(.575),g(.78),2,3,CREME]];
const CAB=`#version 300 es
precision highp float;
`,
VF=CAB+`layout(location=0)in vec2 a0;uniform sampler2D prof;uniform vec4 cam;uniform vec2 foco,tela;uniform vec4 voo;out vec2 u;out float w;
void main(){vec2 a=a0*vec2(1.,1.);u=a;w=textureLod(prof,vec2(1.-abs(1.-a.x),a.y),0.).r;vec2 p=(a-foco)/max(.04,1.-cam.x*w)*cam.y+foco;p+=cam.zw*(.25+w);
 float r=tela.x/tela.y/.5625;p=mix(p,(p-vec2(1.,.5))*1.055+vec2(1.,.5),smoothstep(1.,1.15,r));vec2 s=r<1.?vec2(1./r,1.):vec2(1.,r);vec2 e=(p-voo.xy)*voo.z*vec2(1.,1.7778);float gi=voo.w;p=mat2(cos(gi),sin(gi),-sin(gi),cos(gi))*e*vec2(1.,.5625)+.5;gl_Position=vec4((p-.5)*2.*s*vec2(1,-1),.9-w*.8,1);}`,
FF=CAB+`in vec2 u;in float w;out vec4 o;uniform sampler2D foto,noite,prof,arv,arvm;uniform vec2 tela;uniform vec4 enc;uniform float T,anoitece,luz,brisa;
float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){vec2 uu=u;vec2 e=vec2(1.-abs(1.-u.x),u.y);vec2 q=e;float ceu=texture(prof,e).g;
 float lago=smoothstep(.605,.625,u.y)*(1.-smoothstep(.69,.705,u.y))*smoothstep(.0,.05,u.x)*(1.-smoothstep(.40,.56,u.x));q.x+=lago*(n(vec2(u.x*18.,u.y*130.-T*1.1))-.5)*.0075;q+=ceu*vec2(n(u*3.+T*.05)-.5,n(u*3.-T*.04+9.)-.5)*.012;
 float copa=smoothstep(.27,.12,distance(u*vec2(1,1.3),vec2(.80,.735)));q+=copa*(vec2(n(u*26.+T*.7),n(u*26.-T*.6+5.))-.5)*.0032;
 vec3 d=texture(foto,q).rgb,k=texture(noite,q).rgb;float f=smoothstep(0.,1.,anoitece*1.5-(1.-u.y)*.5*(1.-ceu)-.12*n(u*4.)*(1.-ceu));
 // janelas e velas acendem antes de tudo escurecer
 float q1=smoothstep(.10,.35,k.r-k.b)*smoothstep(.35,.7,k.r);vec3 x=mix(d,k,f);x=max(x,k*q1*smoothstep(.25,.6,anoitece));x*=1.+q1*f*.18*(n(vec2(T*3.+u.x*60.,u.y*60.))-.4);
 {float hal=smoothstep(.34,.10,distance(u*vec2(1.,1.35),vec2(.78,.925)));float lz=dot(x,vec3(.3,.6,.1));lz=lz/(1.+lz*2.2);x=mix(x,lz*vec3(2.05,1.62,.85)+vec3(.045,.028,.008),hal*.85*(1.-q1)*luz*anoitece);}float am=0.;vec2 a=(u-enc.xy)/enc.zw;if(a.x>0.&&a.y>0.&&a.x<1.&&a.y<1.){float m=texture(arvm,a).r;am=m;vec2 b=a;float co=smoothstep(.62,.50,a.y);b+=co*(vec2(n(a*14.+T*.7),n(a*14.-T*.6+5.))-.5)*.0032;vec3 z=texture(arv,b).rgb;
  // a luz sai do tronco e se espalha pela festa
  float r=distance(a*vec2(1.,1.5),vec2(.64,.86)),ac=smoothstep(0.,.22,luz*1.25-r+(n(a*9.)-.5)*.16);float br=smoothstep(.55,.95,z.r)*smoothstep(.2,.5,z.r-z.b);
  z*=1.+br*.22*(n(vec2(T*2.2+a.x*70.,a.y*70.))-.45);z*=1.+.5*ac*(1.-ac)*4.*.35;x=mix(x,z,m*ac);
 }
 o=vec4(x,1.);}`,
VC=CAB+`layout(location=0)in vec2 a;out vec2 s;void main(){s=a;gl_Position=vec4(a.x*2.-1.,1.-a.y*2.,0,1);}`,
FC=CAB+`in vec2 s;out vec4 o;uniform sampler2D ini,festa,traco,pal;uniform vec2 tela,wc,ext;uniform float T,z3,gota,vira,agua,cai,mergulho,congela,chove,veu;
float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fios(vec2 p){float r=0.;for(int j=0;j<3;j++){float e=1.+float(j)*.55;vec2 g=vec2((p.x+p.y*.07)*26.*e,p.y*3.2*e-T*(2.6-float(j)*.35));vec2 c=vec2(floor(g.x),0.);g.y+=h(c+float(j)*9.)*7.;c.y=floor(g.y);
 float a=h(c+float(j)*3.7);vec2 f=fract(g);r+=step(.62,a)*smoothstep(.09*e*.6,.0,abs(f.x-.5))*smoothstep(.05,.55,f.y)*smoothstep(.62,.55,f.y)*(1.-float(j)*.25);}return r;}
vec2 cob(vec2 q,vec2 f,float z){float as=tela.x/tela.y/.5625;vec2 k=as<1.?vec2(as,1.):vec2(1.,1./as),u=.5+(q-.5)*k;return f+(u-f)/z;}
vec3 vao(vec3 c,vec2 u,float m){vec2 b=smoothstep(vec2(.397,.416),vec2(.402,.420),u)*smoothstep(vec2(.604,.606),vec2(.599,.598),u);return mix(c,vec3(.97,.98,1.),min(1.,fios(u*vec2(2.6,2.6)))*.55*b.x*b.y*(1.-m));}
vec3 salao(vec2 u){vec4 k=texture(traco,u);vec3 c=texture(festa,u).rgb;float l=smoothstep(.62,.95,c.r)*smoothstep(.25,.55,c.r-c.b)*step(u.y,.47);c+=c*l*.35*sin(T*2.3+floor(u.x*19.)*4.)*.5;c=vao(c,u,k.g);return c;}
vec3 I(vec2 u,float l){return textureLod(ini,clamp(vec2(u.x,1.-u.y),.001,.999),l).rgb;}
void main(){float y=s.y;vec3 x;vec2 sc=gl_FragCoord.xy/tela.x;sc.y=tela.y/tela.x-sc.y;
  float as=tela.x/tela.y;float lb=congela*2.2+gota*2.;x=I(s,lb);if(lb>.6){vec2 px=exp2(lb-.5)*1.2/tela;vec3 so=vec3(0.);for(int i=0;i<12;i++){float q=float(i),an=q*2.39996;so+=I(s+vec2(cos(an),sin(an))*sqrt((q+.5)/12.)*px*1.6,max(0.,lb-1.));}x=mix(x,so/12.,smoothstep(.6,1.4,lb));}x=mix(x,vec3(.96,.95,.92),min(1.,fios(sc))*chove*.42*(1.-congela));
  vec2 C=vec2(.5,.555);
  // gotas paradas no ar; cada uma mostra a fazenda de cabeca para baixo
  if(congela>0.&&mergulho<1.)for(int i=0;i<16;i++){float q=float(i),pr=h(vec2(q,3.));vec2 p0=vec2(h(vec2(q,1.)),h(vec2(q,2.))*.92+.05);p0=C+(p0-C)*(1.+(gota*1.4+mergulho*2.)*(.3+pr*1.3));p0.y+=sin(T*.5+q)*.002-(1.-congela)*(.25+pr*.4);
   float r=(.0055+.020*pr*pr)*(1.+gota*.9*pr)*smoothstep(.30,.36,p0.y);if(r<.001)continue;vec2 d=(s-p0)*vec2(as,1.)/r;d.y*=.94;float l=length(d);if(l<1.12){float bl=.04+.22*pr*pr,m=smoothstep(1.+bl*.4,1.-bl,l);vec2 ur=vec2(.5,.45)-d*(.30+.18*l*l)*vec2(1.,.8);vec3 g=I(ur,3.6);g*=mix(1.08,.42,smoothstep(.55,1.,l));g+=vec3(1.,.97,.9)*smoothstep(.30,.0,distance(d,vec2(-.34,-.42)))*.9+vec3(1.,.93,.8)*.22*smoothstep(.55,.0,distance(d,vec2(.25,.5)));x=mix(x,g,m*congela);}}
  if(agua>0.||vira>0.){float r=mix(.040,.205,gota)+mergulho*mergulho*.95;float qd=sin(3.1416*cai);vec2 D=mix(wc,C,cai),q=(s-D)*vec2(as,1.),d=q/r;
   vec2 dd=d;dd.y*=1.-.22*qd*(1.-gota);dd.x*=1.+.55*qd*(1.-gota)*smoothstep(.2,-1.2,d.y);float an=atan(d.y,d.x);dd*=1.+(.018*sin(an*2.+T*1.7)+.010*sin(an*3.-T*2.3))*(1.-mergulho);
   float l=length(dd);
   if(vira<1.){vec2 w=q;float es=vira*(1.-vira)*4.;w.y-=es*.026*(n(vec2(q.x/ext.x*6.,3.))-.2)+agua*.0012*sin(q.x*90.+T*3.);w.x/=1.-.45*smoothstep(.15,1.,vira);vec2 fo=max(abs(w)-ext*.49,0.);vec4 pc=texture(pal,.5+clamp(w,-ext*.49,ext*.49)/ext);float f1=smoothstep(0.,.20,vira),f2=smoothstep(.10,.34,vira),f3=smoothstep(.26,.52,vira);float dw=mix(mix(mix(pc.r,pc.g-.0035,f1),pc.b-.013,f2),pc.a-.030,f3)*ext.x+length(fo);
    float t=smoothstep(.30,1.,vira),dc=(l-1.)*r,k=.020*es+1e-5,h2=clamp(.5+.5*(dw-dc)/k,0.,1.);l=1.+mix(dw,dc,t)/r;}
   float px=1.6/(r*tela.y),m=smoothstep(1.,1.-px-.004,l);
   if(l<1.){float e=smoothstep(0.,.5,mergulho);vec2 le=vec2(.5,.585)+d*(.40+.16*l*l*l*l)*vec2(1.,.5625)*mix(1.,1.15,gota)*max(1.,r/.205)/mix(1.,1.27,e),pl=cob(s,vec2(.5,.56),z3);
    float on=sin(l*26.-T*3.-mergulho*9.)*.010*sin(3.1416*clamp(mergulho*1.1,0.,1.));vec2 ui=mix(le,pl,e)+normalize(d+1e-4)*on*smoothstep(.45,.85,l);vec3 g=salao(ui);
    if(vira<1.){vec2 gr=vec2(dFdx(l),-dFdy(l));gr/=length(gr)+1e-4;float al=mix(.0045,r*.9,smoothstep(.25,1.,vira)),fu=clamp((1.-l)*r/al,0.,1.),in_=1.-fu*(2.-fu);vec3 ag=I(vec2(.5,.315)-(d*vec2(.10,.05)+gr*in_*vec2(.16,.13)),2.2);ag=mix(ag*1.5+vec3(.05,.07,.10),vec3(.93,.93,.90),mix(.66,.06,smoothstep(.05,.42,vira)));ag+=vec3(.62,.74,.95)*.34*in_*in_*in_;float lu=dot(gr*in_,normalize(vec2(-.6,-.8)));ag+=vec3(1.,.97,.9)*smoothstep(.45,.85,lu)*(1.-smoothstep(.90,1.,in_))*.60;ag+=vec3(1.,.93,.8)*.20*smoothstep(.35,.95,-lu);ag=mix(vec3(.984,.945,.87),ag,agua);g=mix(ag,g,smoothstep(.62,1.,vira));}
    float bo=(1.-smoothstep(.35,1.,mergulho))*smoothstep(.62,1.,vira);vec3 rf=I(vec2(.5,.45)-d*vec2(.42,.36),2.5);float fr=smoothstep(.80,1.,l);g=mix(g,rf*.75,fr*.85*bo);g*=1.-.45*smoothstep(.62,.93,l)*(1.-smoothstep(.95,1.,l))*bo;
    vec2 j=d-vec2(-.42,-.50);j=mat2(.82,.57,-.57,.82)*j;float br=smoothstep(.20,.10,abs(j.x)*.72)*smoothstep(.13,.07,abs(j.y));g+=vec3(1.,.98,.94)*(br*.60+smoothstep(.035,.0,abs(l-.93))*smoothstep(.2,1.,dot(normalize(d+1e-4),vec2(.55,.83)))*.42)*bo;x=mix(x,g,m);}
   else{float sb=smoothstep(1.35,1.,l)*(1.-mergulho);x*=1.-.12*sb*smoothstep(.5,1.,vira);}}
  x*=1.-.50*veu*smoothstep(.40,.10,y);x+=(h(gl_FragCoord.xy+fract(T))-.5)*.012;o=vec4(x,1.);}`;
function prog(v,f){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(h);gl.attachShader(p,h)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw gl.getProgramInfoLog(p);const u={};for(let i=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i--;){const n=gl.getActiveUniform(p,i).name;u[n]=gl.getUniformLocation(p,n)}return{p,u}}
const[F,Q]=await Promise.all([progG(VF,FF),progG(VC,FC)]);const MQ=(()=>{const v=gl.createVertexArray();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array([0,1,2,1,3,2]),gl.STATIC_DRAW);return v})();
const NX=79,NY=128,MF=(()=>{const p=[],i=[];for(let j=0;j<=NY;j++)for(let k=0;k<=NX;k++){p.push(k/72,j/NY);if(k<NX&&j<NY){const a=j*(NX+1)+k;i.push(a,a+1,a+NX+1,a+1,a+NX+2,a+NX+1)}}const v=gl.createVertexArray();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(p),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(i),gl.STATIC_DRAW);v.n=i.length;return v})();
function tex(im,rep){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);for(const w of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,w,rep?gl.REPEAT:gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.generateMipmap(gl.TEXTURE_2D);im.close&&im.close();return t}
const abre=n=>fetch(n).then(r=>r.blob()).then(b=>createImageBitmap(b,{colorSpaceConversion:'none'}));
let I_,nit=2,lento=0,ok=false,FB,FT,FD,fw=0,fh=0;
function dim(){const d=Math.min(devicePixelRatio||1,NIT.v),b=cv.getBoundingClientRect(),w=Math.round(b.width*d),h=Math.round(b.height*d);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}return[w,h]}
function alvo(W,H){if(fw==W&&fh==H)return;fw=W;fh=H;for(const t of[FT])t&&gl.deleteTexture(t);FD&&gl.deleteRenderbuffer(FD);FB??=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,FB);FT=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,FT);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,W,H,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const q of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,q,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,FT,0);FD=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,FD);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,W,H);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,FD)}
// a camera da abertura (foco, t, z, x, y) e, por cima, o voo ate a arvore: centro na foto, aproximacao, giro
const FOCO=[.285,.56],ENC=[.815-.64*.46,.63-.58*.46,.46,.46],WA=.33;
const VOO={
1:p=>{const k=K(p,[[.05,0],[.31,1],[.37,1.03],[.58,0]]);return{t:.215+.22*k,u:.5+.262*k,v:.5+.112*k,z:Math.exp(Math.log(2.12)*k),g:0}},
2:p=>({t:K(p,[[.05,.215],[.32,.50],[.38,.50],[.58,.215]]),u:K(p,[[.05,.5],[.17,.50],[.31,.735],[.39,.79],[.48,.62],[.58,.5]]),v:K(p,[[.05,.5],[.17,.615],[.31,.63],[.39,.60],[.48,.50],[.58,.5]]),z:Math.exp(K(p,[[.05,0],[.17,.34],[.31,.86],[.39,.84],[.48,.40],[.58,0]])),g:K(p,[[.05,0],[.17,-.06],[.30,.0],[.39,.03],[.48,.012],[.58,0]])}),
3:p=>({t:K(p,[[.04,.215],[.12,.0],[.29,.42],[.38,.46],[.58,0]]),u:K(p,[[.10,.5],[.29,.748],[.38,.745],[.58,.5]]),v:K(p,[[.10,.5],[.29,.632],[.38,.638],[.58,.5]]),z:Math.exp(K(p,[[.10,0],[.29,1.12],[.38,1.26],[.58,0]])),g:0})}[V];
function cena(p,T){const[W,H]=dim(),c=VOO(p),q=lin(G0,1,p),lg=lin(1.15,1.6,W/H/.5625);c.z=Math.pow(c.z,1-.20*lg);alvo(W,H);const luz=V==1?lin(.13,.29,p):V==2?lin(.13,.27,p):lin(.11,.22,p),an=V==3?lin(.065,.18,p):lin(.06,.24,p);
 const ab=[.043,.004],r=W/H/.5625,k0=(a,f,w,x)=>(a-f)/(1-c.t*w)+f+x*(.25+w);
 // o centro do voo acompanha o ponto da foto depois da profundidade
 const wc=.02+WA*lin(.5,.75,c.u),X0=k0(c.u,FOCO[0],wc,ab[0]),Y0=k0(c.v,FOCO[1],wc,ab[1]);const lx=1.085-(.5*Math.min(1,r)+Math.abs(c.g)*1.1)/c.z,u0=.5+(X0-.5)*Math.min(1,(c.z-1)*2.2),ux=u0-Math.min(1,(c.z-1)*4)*.018*Math.log(1+Math.exp((u0-lx)/.018)),uy=.5+(Y0-.5)*Math.min(1,(c.z-1)*2.2)+.036*lg*Math.min(1,(c.z-1)*.7);
 gl.bindFramebuffer(gl.FRAMEBUFFER,FB);gl.viewport(0,0,W,H);gl.disable(gl.BLEND);gl.clearColor(.05,.07,.12,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
 gl.useProgram(F.p);gl.bindVertexArray(MF);let u=F.u;['foto','noite','prof','arv','arvm'].forEach((n,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,I_[n]);gl.uniform1i(u[n],i)});gl.uniform2f(u.tela,W,H);gl.uniform2fv(u.foco,FOCO);gl.uniform4f(u.cam,c.t+Math.sin(T*.35)*.018,1,ab[0]+Math.sin(T*.27)*.003,ab[1]);gl.uniform4f(u.voo,ux,uy,c.z,c.g);gl.uniform4fv(u.enc,ENC);gl.uniform1f(u.T,T);gl.uniform1f(u.anoitece,an);gl.uniform1f(u.luz,luz);gl.drawElements(gl.TRIANGLES,MF.n,gl.UNSIGNED_SHORT,0);gl.disable(gl.DEPTH_TEST);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);gl.useProgram(Q.p);gl.bindVertexArray(MQ);u=Q.u;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,FT);if(q>0)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,q>0?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.uniform1i(u.ini,0);
 [['festa',I_.festa],['traco',I_.traco],['pal',PAL.t]].forEach(([n,t],i)=>{gl.activeTexture(gl.TEXTURE1+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(u[n],1+i)});gl.uniform2f(u.tela,W,H);gl.uniform1f(u.T,T);
 const f2=FRASES[2],E=Math.min(W,H*.5625)*f2.l/PAL.X.L;gl.uniform2f(u.wc,.5+(PAL.cx-PAL.X.L/2)*E/W,f2.y+(PAL.cy-PAL.X.A/2)*E/H);gl.uniform2f(u.ext,900*E/H,450*E/H);
 const U={congela:sua(lin(.03,.15,q)),agua:lin(.015,.07,q),vira:lin(.045,.20,q),cai:sua(lin(.11,.29,q)),gota:sua(lin(.19,.50,q)),mergulho:sua(lin(.48,.72,q)),z3:K(q,[[.5,1],[1,1.12]]),chove:.95*lin(.47,.57,p),veu:LARGA()?Math.max(an,.9):an};for(const n in U)gl.uniform1f(u[n],U[n]);gl.drawElements(gl.TRIANGLES,6,gl.UNSIGNED_SHORT,0);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.useProgram(LP.p);gl.uniform2f(LP.u.tela,W,H);gl.uniform1f(LP.u.T,T);gl.uniform1i(LP.u.img,0);gl.uniform1i(LP.u.fundo,0);gl.activeTexture(gl.TEXTURE0);
 LX.forEach((X,f)=>{const[a,b,d,e,co0]=HORA[f],cor=LARGA()?CREME:co0;if(p<a||p>e+.03)return;gl.bindTexture(gl.TEXTURE_2D,X.t);X.gs.forEach((g,j)=>{const k=j/X.gs.length,q1=lin(a+k*(b-a)*.55,a+(k*.55+.45)*(b-a),p),s=lin(d+.012*k,e+.012*k,p),ch=f==2&&g.li==1;if(f==0&&p<.03)letra(f,g,W,H,{m:2,e:1,cA:LARGA()?CREME:0});if(q1>0&&s<1)letra(f,g,W,H,{a:ch?1-lin(.004,.018,q):f==0?lin(.002,.028,p):1,m:1,e:q1,s,z:1+.04*s,cA:cor,cB:cor==CREME?OURO:'#b8822f'})})});
 $('header').style.setProperty('--c',LARGA()||an>.40?CREME:VERDE)}
let PAL;async function palavra(){const X=LX[2],gs=X.gs.filter(g=>g.li==1),w=768,h=384,e=w/900,c=document.createElement('canvas');c.width=w;c.height=h;const m=c.getContext('2d',{willReadFrequently:true}),a=gs[0],z=gs.at(-1),cx=(a.x+z.x+z.w)/2,cy=a.y-a.t*.24;m.font=I.replace('{}',a.t*e);m.fillStyle='#fff';gs.forEach(g=>m.fillText(g.ch,w/2+(g.x-cx)*e,h/2+(g.y-cy)*e));
 const conta=(D,w,h)=>{const dt=dentro=>{const f=new Float32Array(w*h),q=Math.max(w,h),v=new Int32Array(q),zz=new Float32Array(q+1),g=new Float32Array(q);for(let i=0;i<w*h;i++){const o=D[i*4+3]/255,b=dentro?1-o:o;f[i]=b>=1?0:b<=0?1e9:Math.pow(Math.max(0,.5-b),2)}
  const um=(o,p,n)=>{for(let i=0;i<n;i++)g[i]=f[o+i*p];let k=0;v[0]=0;zz[0]=-1e9;zz[1]=1e9;for(let i=1;i<n;i++){let s;do{const r=v[k];s=(g[i]+i*i-g[r]-r*r)/(2*(i-r))}while(s<=zz[k]&&--k>-1);k++;v[k]=i;zz[k]=s;zz[k+1]=1e9}k=0;for(let i=0;i<n;i++){while(zz[k+1]<i)k++;f[o+i*p]=(i-v[k])*(i-v[k])+g[v[k]]}};
  for(let x=0;x<w;x++)um(x,w,h);for(let y=0;y<h;y++)um(y*w,1,w);return f};const fo=dt(0),de=dt(1),r=new Float32Array(w*h);for(let i=0;i<w*h;i++)r[i]=(Math.sqrt(Math.min(fo[i],1e6))-Math.sqrt(Math.min(de[i],1e6)))/w;
 const bor=(a,R)=>{let o=a;for(let z=0;z<3;z++)for(const[p,n,q,m]of[[1,w,w,h],[w,h,1,w]]){const d=new Float32Array(w*h);for(let j=0;j<m;j++){const b=j*q,at=i=>o[b+Math.max(0,Math.min(n-1,i))*p];let u=0;for(let i=-R;i<=R;i++)u+=at(i);for(let i=0;i<n;i++){d[b+i*p]=u/(2*R+1);u+=at(i+R+1)-at(i-R)}}o=d}return o},ca=[r,bor(r,3),bor(r,11),bor(r,26)],px=new Float32Array(w*h*4);for(let c=0;c<4;c++)for(let i=0;i<w*h;i++)px[i*4+c]=ca[c][i];return px};const px=await new Promise((r,x)=>{const b=URL.createObjectURL(new Blob(['const conta='+conta+';onmessage=e=>{const r=conta(...e.data);postMessage(r,[r.buffer])}'])),k=new Worker(b);k.onmessage=e=>{r(e.data);k.terminate();URL.revokeObjectURL(b)};k.onerror=x;k.postMessage([m.getImageData(0,0,w,h).data,w,h])});
 const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,w,h,0,gl.RGBA,gl.FLOAT,px);for(const q of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,q,gl.CLAMP_TO_EDGE);for(const q of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,q,gl.LINEAR);PAL={t,cx,cy,X}}
const ler=()=>lim(scrollY/(document.body.scrollHeight-innerHeight));let p=0;
const ARQ={noite:IMG+'noite.webp',arv:IMG+'arvore.webp',arvm:IMG+'festa-m.webp',festa:IMG+'galpao.webp',traco:IMG+'traco.webp'};const pausa=()=>new Promise(r=>setTimeout(r,60));
const carrega=async I0=>{const r=await Promise.all(Object.values(ARQ).map(abre));I_={foto:I0.foto,prof:I0.prof};const ns=Object.keys(ARQ);for(let i=0;i<ns.length;i++){I_[ns[i]]=tex(r[i]);await pausa()}ok=true};const escrita=async()=>{await prepara();await palavra()};

// Letras a pena (mesmo motor da abertura). FRASES e definido em motor.js
const VL=`#version 300 es
precision highp float;layout(location=0)in vec2 a;uniform vec4 pos;uniform float giro,ext;uniform vec2 tela;out vec2 l;
void main(){l=vec2(a.x,a.y*(1.+ext));vec2 p=(l-.5)*pos.zw;float s=sin(giro),c=cos(giro);p=mat2(c,s,-s,c)*p+pos.xy;gl_Position=vec4(p.x/tela.x*2.-1.,1.-p.y/tela.y*2.,0,1);}`,
FL=`#version 300 es
precision highp float;in vec2 l;out vec4 o;uniform sampler2D img,fundo;uniform vec4 rec,pos;uniform float ext,modo,e,s,T,sem,sol,alfa,lod;uniform vec3 cA,cB;uniform vec2 tela;
float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
vec3 g(vec2 p,float d){vec2 q=clamp(p,0.,1.);vec3 r=textureLod(img,mix(rec.xy,rec.zw,q),max(0.,lod+d)).rgb;vec2 b=step(vec2(0),p)*step(p,vec2(1));return r*b.x*b.y;}
void main(){vec2 r=l*pos.zw/tela.x;vec3 t=g(l,0.);vec3 c=cA;float a=0.;
 if(modo<1.5){ // pena: contorno na ordem do traco, hachura, tinta cheia; depois a chuva faz escorrer
  float fr=e*1.75,li=t.r*(1.-smoothstep(fr-.03,fr,t.b)),pt=li*smoothstep(fr-.22,fr-.02,t.b)*step(fr,1.2);
  float ha=abs(fract((r.x*1.+r.y*.75)*92.)-.5)*2.,f=smoothstep(.34,.80,e-(l.x-.5)*.12),ch=t.g*smoothstep(1.-f*1.15,1.-f*1.15+.25,ha*.8+n(l*20.+sem)*.2)*step(.001,f);ch=mix(ch,t.g,smoothstep(.78,1.,e));
  a=max(li,ch);c=mix(cA,cB,max(pt,.85*(1.-smoothstep(.75,1.,e))*ch));
  if(s>0.){vec2 wa=(vec2(n(l*4.+sem*5.),n(l*4.+sem*5.+20.))-.5)*.07*s+(vec2(n(l*15.),n(l*15.+9.))-.5)*.018*s;float v=g(l+wa,.4+s*3.6).g,th=mix(.5,.07,smoothstep(0.,.7,s)),bd=smoothstep(th-.34*(1.-smoothstep(0.,.5,s)),th+.30+.2*s,v),an=bd*(1.-smoothstep(th+.08,th+.30,v));
   float nu=(1.-smoothstep(.0,.62,s))*(.82+.18*n(l*6.+sem*6.));a=bd*(1.-smoothstep(.30,1.,s));c=mix(cA,vec3(.27,.41,.35),smoothstep(.25,.9,s)*.6);}}
 else if(modo<2.5){ // aquarela: a gota cai na letra e a cor se espalha ate a borda
  vec2 go=vec2(.35+.3*h(vec2(sem,1.)),.35+.35*h(vec2(sem,2.)));float ca=distance(l,go)*.85+(n(l*5.+sem)-.5)*.35+(n(l*17.)-.5)*.10,k=e*1.35-ca,m=smoothstep(0.,.05,k),mo=g(l,3.6).g;
  float bo=smoothstep(0.,.02,k)*(1.-smoothstep(.02,.12,k)),be=1.-smoothstep(.35,.95,g(l,2.2).g);
  a=t.g*m*mix(.62,1.,smoothstep(.1,.75,k));a=max(a,mo*m*.42*(1.-smoothstep(.45,1.,e)));
  c=mix(cB,cA,clamp(smoothstep(.05,.6,k)*.95+be*.45+(n(l*4.+sem*3.)-.5)*.5*(1.-e*.6),0.,1.));c=mix(c,cA*.8,bo*.6);
  a=max(a,t.r*smoothstep(0.,.25,e)*.5*(1.-m));}
 else if(modo<3.5){ // letra na paisagem: solida, com a luz passando por ela
  float br=smoothstep(.10,.0,abs(r.x*.8+r.y*.5-fract(T*.10+.15)*1.6+pos.x/tela.x-.4));a=g(l,s*2.).g;c=mix(cA,cB,clamp(sol+br*.35+(1.-smoothstep(.0,.9,g(l,1.6).g))*.55,0.,1.));}
 else if(modo<4.5){ // escrita na agua: a onda abre e acalma
  float am=.055*(1.-e)+.010,o1=n(vec2(l.x*1.4+sem,l.y*9.-T*1.2))-.5,o2=n(vec2(l.x*2.,l.y*17.+T*1.+sem))-.5;vec2 q=l+vec2(o1*am*2.2+o2*am,o2*am*.5);a=g(q,(1.-e)*3.2).g*smoothstep(0.,.8,e)*(.80+.2*n(vec2(l.x*3.,l.y*26.-T*1.6)));c=mix(cA,cB,smoothstep(.55,.9,n(vec2(l.x*4.+sem,l.y*22.-T*1.4)))*.6);float so=g(q+vec2(0,-.01),3.).g*.75*e;a*=alfa;o=vec4(c*a+vec3(.13,.10,.05)*so*(1.-a),a+so*(1.-a));return;}
 else if(modo<5.5){ // cai como gota de tinta, bate e respinga
  float dg=smoothstep(.10,.42,s);vec2 dp=(l-vec2(.5,.56))*vec2(pos.z/pos.w,1.);dp.x*=1.+1.6*smoothstep(.05,-.16,dp.y);a=max(g((l-vec2(.5,.56))*(1.+dg*1.5)+vec2(.5,.56),dg*3.).g*(1.-smoothstep(.55,1.,dg)),smoothstep(.055,.035,length(dp*vec2(1.,.55)))*smoothstep(.35,.9,dg));float w=e;for(int k=0;k<7;k++){float q=float(k),v=h(vec2(q,sem));vec2 pp=vec2(.5+(h(vec2(q,sem+4.))-.5)*w*1.7,.80-w*(1.1+v)*.55+w*w*(1.3+v*.5));a=max(a,smoothstep(.035*(1.-w),.0,distance((l-pp)*vec2(pos.z/pos.w,1.),vec2(0)))*step(.01,w)*step(w,.99));}
  c=mix(cA,cB,smoothstep(.9,.1,w)*step(.001,w)*step(w,.99)*.6);}
 else{ // agua: a fazenda aparece torta por dentro da letra; o sol deixa a agua verde
  vec2 px=vec2(1.2)/pos.zw*2.;float hh=g(l,3.).g*.6+g(l,2.).g*.4;vec2 gr=vec2(g(l+vec2(px.x*3.,0),2.4).g-g(l-vec2(px.x*3.,0),2.4).g,g(l+vec2(0,px.y*3.),2.4).g-g(l-vec2(0,px.y*3.),2.4).g);
  float fo=smoothstep(.0,1.,e),co=smoothstep(.62-.42*fo,.72-.42*fo,mix(n(l*8.+sem)*.75+t.g*.2,t.g,fo*fo));a=t.g*co;
  vec2 uv=gl_FragCoord.xy/tela;vec3 re=texture(fundo,uv+vec2(-gr.x,gr.y)*.14+vec2(0,.03)).rgb;vec3 ve=re*mix(vec3(.94,.97,1.),vec3(.16,.30,.23),sol);
  float es=pow(clamp(dot(normalize(vec3(-gr*2.6,.8)),normalize(vec3(-.45+.25*sin(T*.7),-.65,.62))),0.,1.),22.);c=ve*(1.-.25*length(gr))+es*vec3(1.,.95,.84)*.42;c=mix(c,c*.86,smoothstep(.9,.35,g(l,1.2).g)*.8);
  float sb=g(l-vec2(.012,.018),2.2).g*fo*.28;o=vec4(c*a,a+sb*(1.-a));float y0=1.-gl_FragCoord.y/tela.y;o*=alfa*smoothstep(.055,.10,y0);return;}
 float yy=1.-gl_FragCoord.y/tela.y;a*=alfa*smoothstep(.055,.10,yy);o=vec4(c*a,a);}`;
let LP,LX=[],LF;const ruidoJ=j=>{const x=Math.sin(j*91.7+3.1)*4375.85;return x-Math.floor(x)},EA=.62,BASE=.74,ALT=1.34,PAD=.24;
async function prepara(){LP=await progG(VL,FL);LF=gl.createTexture();const feito=[];for(const F of FRASES)feito.push(await(async()=>{const L=1400,m=document.createElement('canvas').getContext('2d'),fo=(q,t)=>q.i?I.replace('{}',t):`400 ${t}px ${G}`,gs=[];let y=60;const A=F.ls.reduce((s,q)=>s+q.t*q.e,0)+140;
 F.ls.forEach((q,li)=>{y+=q.t*q.e;m.font=fo(q,q.t);const t=q.t*Math.min(1,1330/m.measureText(q.s).width);m.font=fo(q,t);const w=m.measureText(q.s).width,x0=L*(q.x??.5)-w/2;[...q.s].forEach((ch,k)=>{if(ch==' ')return;const wc=m.measureText(ch).width;gs.push({ch,li,k,q,t,x:x0+m.measureText(q.s.slice(0,k+1)).width-wc,y,w:wc})})});
 const LA=2048;let cx=0,cy=0,al=0;gs.forEach(g=>{g.cw=Math.ceil((g.w+2*PAD*g.t)*EA);g.ca=Math.ceil(ALT*g.t*EA);if(cx+g.cw+4>LA){cx=0;cy+=al+4;al=0}g.cx=cx;g.cy=cy;cx+=g.cw+4;al=Math.max(al,g.ca)});const HA=cy+al;
 const mk=()=>{const c=document.createElement('canvas');c.width=LA;c.height=HA;const x=c.getContext('2d',{willReadFrequently:true});x.lineJoin='round';return x},a=mk(),b=mk(),d=mk();
 const NK=34;for(const g of gs){await dorme(0);const f=fo(g.q,g.t*EA),px=g.cx+PAD*g.t*EA,py=g.cy+BASE*g.ca;for(const c of[a,b,d]){c.font=f;c.fillStyle=c.strokeStyle='#fff'}a.lineWidth=2.6;a.strokeText(g.ch,px,py);b.fillText(g.ch,px,py);
  d.lineWidth=9;const sg=g.t*EA*.26;d.setLineDash([sg*1.15,1e5]);for(let k=0;k<NK;k++){d.lineDashOffset=-k*sg;d.strokeStyle=`rgb(${k+1},0,0)`;d.strokeText(g.ch,px,py)}}
 const R=a.getImageData(0,0,LA,HA),r=R.data,B=b.getImageData(0,0,LA,HA).data,D=d.getImageData(0,0,LA,HA).data;
 for(const g of gs){await dorme(0);let mx=1;for(let q=0;q<2;q++)for(let yy=g.cy;yy<g.cy+g.ca;yy++)for(let xx=g.cx;xx<g.cx+g.cw;xx++){const i=(yy*LA+xx)*4;if(!q){if(D[i+3]>250&&D[i]>mx)mx=D[i]}else{r[i]=r[i+3];r[i+1]=B[i+3];r[i+2]=D[i+3]?Math.min(255,D[i]/mx*255):0;r[i+3]=255}}g.rec=[g.cx/LA,g.cy/HA,(g.cx+g.cw)/LA,(g.cy+g.ca)/HA]}
 return{F,gs,A,L,t:tex(R)}})());LX=feito}
function letra(f,g,W,H,o){const X=LX[f],E=Math.min(W,H*.5625)*X.F.l/X.L*(o.z||1),cx=W*(o.cx??.5),cy=H*(o.cy??X.F.y),w=g.cw/EA*E,h=g.ca/EA*E,x=cx+(g.x+g.w/2-(o.ox??X.L/2))*E,y=cy+(g.y-(o.oy??X.A/2))*E-(BASE-.5)*h,u=LP.u;
 gl.uniform4f(u.pos,x+(o.dx||0),y+(o.dy||0),w*(o.sx||1),h*(o.sy||1));gl.uniform4fv(u.rec,g.rec);gl.uniform1f(u.giro,o.g||0);gl.uniform1f(u.ext,o.ext||0);gl.uniform1f(u.modo,o.m);gl.uniform1f(u.e,o.e??1);gl.uniform1f(u.s,o.s||0);gl.uniform1f(u.sem,ruidoJ(g.x+g.li*7));gl.uniform1f(u.sol,o.sol||0);gl.uniform1f(u.alfa,o.a??1);gl.uniform1f(u.lod,Math.max(0,Math.log2(EA/E/ (o.sx||1))-.3));gl.uniform3fv(u.cA,hex(o.cA||'#23392f'));gl.uniform3fv(u.cB,hex(o.cB||'#b8822f'));gl.drawElements(gl.TRIANGLES,6,gl.UNSIGNED_SHORT,0)}

return{cena,carrega,escrita,ok:()=>ok,I:()=>I_}};
// a quarta dobra so e montada depois que as outras ja estao na tela
let SX=null;const monta=()=>(async()=>{
// Quarta dobra: a camera sai pela porta, contorna na chuva e encontra o salao cheio. Gerado por gera.py
const $=q=>document.querySelector(q),cv=$('canvas'),gl=window.GL;
const lim=x=>Math.max(0,Math.min(1,x)),lin=(a,b,x)=>lim((x-a)/(b-a)),sua=x=>x*x*(3-2*x),hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255);
function K(p,k){if(p<=k[0][0])return k[0][1];const n=k.length;if(p>=k[n-1][0])return k[n-1][1];let i=0;while(p>k[i+1][0])i++;
 const d=j=>(k[j+1][1]-k[j][1])/(k[j+1][0]-k[j][0]),m=j=>{if(j==0||j==n-1)return 0;const a=d(j-1),b=d(j);return a*b<=0?0:2*a*b/(a+b)},h=k[i+1][0]-k[i][0],t=(p-k[i][0])/h,q=t*t,c=q*t;
 return (2*c-3*q+1)*k[i][1]+(c-2*q+t)*h*m(i)+(3*q-2*c)*k[i+1][1]+(c-q)*h*m(i+1)}
const G='Gloock, serif',I='italic 400 {}px "Instrument Serif", serif',parado=matchMedia('(prefers-reduced-motion:reduce)').matches,CREME='#fbf1de',OURO='#e2ab58';
const FRASES=[{l:.88,y:.195,ls:[{s:'Lá fora, chove.',t:215,e:1},{s:'Aqui, valsa.',t:330,e:1,i:1}]},{l:.86,y:.20,ls:[{s:'Cabe',t:330,e:1},{s:'todo mundo?',t:330,e:.95,i:1}]},{l:.86,y:LARGA()?.215:.185,ls:[{s:'180',t:470,e:.80},{s:'sentados.',t:330,e:.86,i:1}]},{l:.86,y:.2,ls:['012','345','678','9'].map(s=>({s,t:470,e:1.1}))}];
const OLHO=1.6,F0=1.17,PP=.5455;
const CAB=`#version 300 es
precision highp float;
`,
CAM=`uniform vec3 C;uniform mat3 B;uniform vec4 jan;uniform vec2 tela;uniform float foco,pv;
vec4 proj(vec3 P){vec3 d=P-C;float X=dot(d,B[0]),Y=dot(d,B[1]),Z=dot(d,B[2]);float as=tela.x/tela.y/.5625;vec2 k=as<1.?vec2(as,1.):vec2(1.,1./as);
 vec2 i=vec2(.5*Z+foco*X,pv*Z-foco*Y*.5625),q=.5*Z+((i-jan.xy*Z)*jan.z+(jan.xy-.5)*Z)/k;return vec4((q.x*2.-Z),(Z-q.y*2.),(80.04*Z-6.4)/79.96,Z);}`,
RUI=`float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}`,
VS=CAB+CAM+`layout(location=0)in vec2 a;layout(location=1)in vec3 b;out vec2 u;out vec3 w;void main(){u=a;w=b;gl_Position=proj(b);}`,
FS=CAB+RUI+`in vec2 u;in vec3 w;out vec4 o;uniform sampler2D foto,traco;uniform float T,so,dim,some,piso;
float fios(vec2 p){float r=0.;for(int j=0;j<3;j++){float e=1.+float(j)*.55;vec2 g=vec2((p.x+p.y*.07)*26.*e,p.y*3.2*e-T*(2.6-float(j)*.35));vec2 c=vec2(floor(g.x),0.);g.y+=h(c+float(j)*9.)*7.;c.y=floor(g.y);
 float a=h(c+float(j)*3.7);vec2 f=fract(g);r+=step(.62,a)*smoothstep(.09*e*.6,.0,abs(f.x-.5))*smoothstep(.05,.55,f.y)*smoothstep(.62,.55,f.y)*(1.-float(j)*.25);}return r;}
void main(){float so2=so>.5?1.:smoothstep(0.,2.2,some*19.-4.2-w.z);if(so>.5&&(w.y<1.1||w.y>3.9))discard;float al=1.;if((abs(w.x)>.66&&abs(w.x)<3.5&&w.z<14.1&&w.y<2.4)||(abs(w.x)>.5&&w.y<1.05&&w.z<14.2)){al=1.-so2;if(al<=0.)discard;}float m=texture(traco,u).g;vec3 c=texture(foto,u).rgb;float l=smoothstep(.62,.95,c.r)*smoothstep(.25,.55,c.r-c.b)*step(u.y,.47);c+=c*l*.35*sin(T*2.3+floor(u.x*19.)*4.)*.5;
 vec2 b=smoothstep(vec2(.397,.416),vec2(.402,.420),u)*smoothstep(vec2(.604,.606),vec2(.599,.598),u);c=mix(c,vec3(.97,.98,1.),min(1.,fios(u*2.6))*.55*b.x*b.y*(1.-m));{float y=dot(c,vec3(.35,.5,.15));c=mix(c,y*vec3(.62,.36,.20),so2*.9*smoothstep(.20,.05,w.y));}{float lu=dot(c,vec3(.3,.6,.1)),dx=abs(u.x-.5),q=piso*smoothstep(.596,.606,u.y)*smoothstep(.80,.64,u.y)*smoothstep(.115+(u.y-.6)*.55,.095+(u.y-.6)*.5,dx);vec2 e=(u-vec2(.497,.600))/vec2(.052,.046);q*=max(smoothstep(.80,1.05,length(e)),smoothstep(.13,.05,c.r-c.b)*smoothstep(.606,.616,u.y)*smoothstep(.45,.6,lu));float al2=lu/(1.+max(0.,lu-.22)*2.6);c=mix(c,c*(al2/max(lu,.01))*vec3(1.10,.94,.78),q);}o=vec4(c*dim*al,al);}`,

VC=CAB+`layout(location=0)in vec2 a;out vec2 s;void main(){s=a;gl_Position=vec4(a.x*2.-1.,1.-a.y*2.,0,1);}`,
// o salao visto de tras dos noivos
FX=CAB+RUI+`in vec2 s;out vec4 o;uniform sampler2D cheio,noivos;uniform vec2 tela;uniform float T,P,luz,veu,a;
// linha do tecido na tela: 0 na esquerda, cresce para a direita
float reto(vec2 p,float i){return p.x*.92+p.y*.15-.13*(n(vec2(p.y*1.25+i*2.3,T*.14+i*.6))-.5)*2.-.022*sin(p.y*5.+i*2.+T*.5);}
float fios(vec2 p){float r=0.;for(int j=0;j<3;j++){float e=1.+float(j)*.6;vec2 g=vec2((p.x+p.y*.07)*20.*e,p.y*2.6*e-T*(2.7-float(j)*.35));vec2 c=vec2(floor(g.x),0.);g.y+=h(c+float(j)*9.)*7.;c.y=floor(g.y);
 float a=h(c+float(j)*3.7);vec2 f=fract(g);r+=step(.58,a)*smoothstep(.09*e*.6,.0,abs(f.x-.5))*smoothstep(.05,.55,f.y)*smoothstep(.62,.55,f.y)*(1.-float(j)*.25);}return r;}
const float DV=2.45;
vec3 salao(vec2 u){float r=length((u-vec2(.5,.375))*vec2(.95,1.15));float R=mix(.19,-.13,luz),no=texture(noivos,u).r;float fr=u.y>.36?(u.y-.36)*1.05+abs(u.x-.5)*.16:(.36-u.y)*.80+abs(u.x-.5)*.10;float a=smoothstep(R-.02,R+.12,fr+(n(u*9.)-.5)*.05);float fu=smoothstep(.20,.02,r);
 vec3 c=textureLod(cheio,u,log2(float(textureSize(cheio,0).x)/(tela.x*P))+fu*1.9).rgb;c=mix(c,texture(cheio,u).rgb,1.-fu);
 float br=smoothstep(.62,.92,c.r)*smoothstep(.14,.42,c.r-c.b)*step(u.y,.68);c*=1.+br*.42*(n(vec2(T*2.6+u.x*70.,u.y*70.))-.45);
 float g=dot(c,vec3(.3,.6,.1));vec3 esc=g*vec3(.27,.22,.23)+c*vec3(.05,.03,.015);a=max(a,no*.92);vec3 x=mix(esc,c,a);x+=c*vec3(1.,.66,.30)*a*(1.-a)*4.*.55*step(-.09,R)*(1.-no);
 // chuva nos vidros
 float ja=smoothstep(.10,.06,u.x)+smoothstep(.915,.95,u.x);ja*=smoothstep(.26,.28,u.y)*smoothstep(.44,.42,u.y);x+=ja*fios(u*1.6)*vec3(.30,.38,.50)*.30*smoothstep(.0,.08,c.b-c.r);
 return x;}
void main(){float as=tela.x/tela.y/.5625;vec2 k=as<1.?vec2(as,1.):vec2(1.,1./as),q=.5+(s-.5)*k;q.y+=.075*smoothstep(1.3,3.,as);vec2 u=vec2(.5+(q.x-.5)/P,.62+(q.y-.62)/P);vec3 x=salao(clamp(u,.001,.999));x*=1.-veu*smoothstep(.52,.10,s.y);x+=(h(gl_FragCoord.xy+fract(T))-.5)*.013;float vm=smoothstep(.012,-.012,reto(vec2(s.x,s.y*tela.y/tela.x),1.)-a);o=vec4(x*vm,vm);}`,
// o veu: tres panos de tule. Fino deixa ver as velas; dobrado, fica branco
FW=CAB+RUI+`in vec2 s;out vec4 o;uniform sampler2D cheio;uniform vec2 tela;uniform float T,F,W;
// linha do tecido na tela: 0 na esquerda, cresce para a direita
float reto(vec2 p,float i){return p.x*.92+p.y*.15-.13*(n(vec2(p.y*1.25+i*2.3,T*.14+i*.6))-.5)*2.-.022*sin(p.y*5.+i*2.+T*.5);}
float gomo(float x,float k){float f=fract(x);return pow(smoothstep(0.,k,f)*(1.-smoothstep(k,1.,f)),1.4);}
void main(){vec2 p=vec2(s.x,s.y*tela.y/tela.x);vec3 cor=vec3(0.);float al=0.,alto=smoothstep(.02,.44,s.y);
 for(int k=0;k<3;k++){float i=float(k),r=reto(p,i),l=W*(1.-.13*i),c=F-W*.5+(i-1.)*.035,d=r-c,b=l*.5-abs(d);if(b<=0.)continue;
  float m=smoothstep(0.,.007,b);
  // dobras largas e irregulares, que correm com o pano
  float v=d*(4.3+i*1.3)+1.15*n(vec2(d*3.2+i*5.,p.y*.7+i))+.10*p.y*(i-1.);float g1=gomo(v,.34),g2=gomo(v*2.3+.7*n(vec2(p.y*.8,d*5.+i)),.6);
  float dv=.012,g3=gomo(v+dv*3.,.34)-g1;
  float nuc=exp(-d*d/(W*W*.024));float A=(.10+.20*g1+.15*g2);A=mix(A,.97,nuc*.95);A+=smoothstep(.022,.004,b)*.13;
  // trama fina do tule
  vec2 z=gl_FragCoord.xy;z=(vec2(p.x+.05*g1+.02*n(p*5.+i),p.y+.03*g2+.03*n(p*4.+i*3.))*170.);z=vec2(z.x+z.y,z.x-z.y)*.5;vec2 fz=abs(fract(z)-.5);float tr=smoothstep(.30,.48,max(fz.x,fz.y));A+=(.075*tr-.02)*(1.-nuc);
  A=clamp(A,0.,.98)*m*mix(.80+.2*nuc,1.,alto);
  float lu=.62+(.17*g1+.15*g2)*(1.-.35*nuc)+.10*nuc-clamp(g3*1.5,-.13,.17)+.05*smoothstep(.022,.004,b);
  vec3 q=mix(vec3(.30,.235,.19),vec3(1.,.955,.89),clamp(lu,0.,1.));q*=mix(mix(.55,.92,nuc),1.,alto);
  cor=cor*(1.-A)+q*A;al=al*(1.-A)+A;}
 // so o calor das velas atravessa o tecido
 if(al>0.){vec3 b=textureLod(cheio,vec2(s.x,s.y*.8+.12),6.6).rgb;vec3 l=al*vec3(1.,.66,.36)*max(0.,b.r-.20)*.30*alto;cor=cor+l*(1.-cor/max(al,.01));}
 o=vec4(min(cor,vec3(al)),al);}`,
FV=CAB+RUI+`in vec2 s;out vec4 o;uniform float veu;void main(){float a=veu*smoothstep(.40,.10,s.y);o=vec4(vec3(.02,.014,.01)*a,a);}`;
function prog(v,f){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(h);gl.attachShader(p,h)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw gl.getProgramInfoLog(p);const u={};for(let i=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i--;){const n=gl.getActiveUniform(p,i).name;u[n]=gl.getUniformLocation(p,n)}return{p,u}}
function malha(d,tam,ix){const v=gl.createVertexArray();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.STATIC_DRAW);const s=tam.reduce((a,b)=>a+b)*4;let o=0;tam.forEach((t,i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,t,gl.FLOAT,false,s,o);o+=t*4});gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(ix),gl.STATIC_DRAW);v.n=ix.length;return v}
const grade=(nx,ny,f)=>{const d=[],i=[];for(let y=0;y<=ny;y++)for(let x=0;x<=nx;x++){d.push(...f(x/nx,y/ny));if(x<nx&&y<ny){const a=y*(nx+1)+x;i.push(a,a+1,a+nx+1,a+1,a+nx+2,a+nx+1)}}return[d,i]};
const MQ=malha([0,0,1,0,0,1,1,1],[2],[0,1,2,1,3,2]);
// volume da sala: em cada ponto da foto, a primeira superficie que o raio encontra
const MS=(()=>{const raio=(u,v)=>{const x=(u-.5)/F0,y=-(v-PP)/F0/.5625;let t=14.3;if(y<0)t=Math.min(t,OLHO/-y);if(x)t=Math.min(t,3.7/Math.abs(x));{const k=y+.41*Math.abs(x);if(k>0)t=Math.min(t,4.25/k)}
  // mesas com flores e cadeiras: blocos
  for(const[xa,xb,al]of[[.62,1.0,.80],[1.0,2.05,.88]]){const ty=y<0?(OLHO-al)/-y:1e9,X=Math.abs(x)*ty;if(ty>3.05&&ty<12.6&&X>xa&&X<xb)t=Math.min(t,ty);if(x){const tx=xa/Math.abs(x),Y=OLHO+y*tx;if(tx>3.05&&tx<12.6&&Y<al&&Y>0)t=Math.min(t,tx)}const Yf=OLHO+y*3.05,Xf=Math.abs(x)*3.05;if(Yf<al&&Yf>0&&Xf>xa&&Xf<xb)t=Math.min(t,3.05)}
  if(u>.43&&u<.56&&v>.53&&v<.64)t=Math.min(t,11.5);return[x*t,OLHO+y*t,t]};const[d,i]=grade(120,212,(u,v)=>[u,v,...raio(u,v)]);return malha(d,[2,3],i)})();
function tex(im,o={}){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);for(const w of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,w,o.rep?gl.MIRRORED_REPEAT:gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.generateMipmap(gl.TEXTURE_2D);const an=gl.getExtension('EXT_texture_filter_anisotropic');if(an&&o.an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,2);im.close&&im.close();return t}
const abre=n=>fetch(n).then(r=>r.blob()).then(b=>createImageBitmap(b,{colorSpaceConversion:'none',premultiplyAlpha:'none'}));
let I_,nit=2,lento=0,ok=false;
function dim(){const d=Math.min(devicePixelRatio||1,NIT.v),b=cv.getBoundingClientRect(),w=Math.round(b.width*d),h=Math.round(b.height*d);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}return[w,h]}
const ML=(()=>{const v=gl.createVertexArray();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array([0,1,2,1,3,2]),gl.STATIC_DRAW);return v})();

const respira=()=>new Promise(r=>setTimeout(r,6)),PAR=gl.getExtension('KHR_parallel_shader_compile');async function progA(v,f){const p=gl.createProgram(),hs=[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]].map(([t,s])=>{const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);gl.attachShader(p,h);return h});gl.linkProgram(p);if(PAR)while(!gl.getProgramParameter(p,PAR.COMPLETION_STATUS_KHR))await respira();else await respira();if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw hs.map(h=>gl.getShaderInfoLog(h)).join()+gl.getProgramInfoLog(p);const u={};for(let i=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i--;){const n=gl.getActiveUniform(p,i).name;u[n]=gl.getUniformLocation(p,n)}return{p,u}}
const progL=(a,b)=>progA(a,b.includes('float ext,modo,e,s,T')?b.replace('void main(){',`uniform float lado,dobraX;float reto(vec2 p,float i){return p.x*.92+p.y*.15-.13*(n(vec2(p.y*1.25+i*2.3,T*.14+i*.6))-.5)*2.-.022*sin(p.y*5.+i*2.+T*.5);}
void main(){`).replace(' float yy=1.-gl_FragCoord.y/tela.y;',` float yy=1.-gl_FragCoord.y/tela.y;if(abs(lado)>.5)a*=smoothstep(.10,.24,lado*(dobraX-reto(vec2(gl_FragCoord.x/tela.x,yy*tela.y/tela.x),1.)));`):b);
const[PS,PX,PW,PV]=await Promise.all([progA(VS,FS),progA(VC,FX),progA(VC,FW),progA(VC,FV)]);
const HORA=[[-1,-.5,.062,.112,CREME],[.108,.185,.70,.74,CREME],[.20,.21,2,3,CREME]];
// a camera so anda para a frente: chega aos noivos, atravessa o veu e esta atras deles
function cena(p,T){const SOME=lin(1.012,1.05,p),[W,H]=dim(),vivo=lin(.0,.1,p);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);gl.clearColor(.04,.03,.025,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.disable(gl.BLEND);
 const F=-.12+2.55*K(p,[[.335,0],[.45,.46],[.565,1]]),LV=.80,z0=K(p,[[0,0],[.12,.065],[.42,.158],[.58,.185]]),E=p>=.80?1:K(p,[[.40,0],[.52,.22],[.68,.74],[.80,1]]);
 if(F-LV*.5<1.45){const c={x:Math.sin(T*.31)*.03*vivo,y:K(z0,[[0,OLHO],[.3,1.5]]),z:K(z0,[[0,0],[.10,.5],[.30,1.05]])},w=sua(lin(.0,.14,z0)),z=1.12*Math.exp(K(z0,[[0,0],[.09,.30],[.20,1.06],[.32,1.55]])),jan=[.5-.035*w,.56+.045*w,z],pv=PP+(.5-PP)*0;
  gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.useProgram(PS.p);const u=PS.u;gl.uniform3f(u.C,c.x,c.y,c.z);gl.uniformMatrix3fv(u.B,false,[1,0,0,0,1,0,0,0,1]);gl.uniform4f(u.jan,...jan,0);gl.uniform2f(u.tela,W,H);gl.uniform1f(u.foco,F0);gl.uniform1f(u.pv,pv);gl.uniform1f(u.T,T);gl.uniform1f(u.so,0);gl.uniform1f(u.some,0);gl.uniform1f(u.dim,1);gl.uniform1f(u.piso,0);
  [['foto',I_.festa],['traco',I_.traco]].forEach(([n,t],i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(u[n],i)});gl.bindVertexArray(MS);gl.drawElements(gl.TRIANGLES,MS.n,gl.UNSIGNED_INT,0);gl.disable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.useProgram(PV.p);gl.uniform1f(PV.u.veu,.50);gl.bindVertexArray(ML);gl.drawElements(gl.TRIANGLES,6,gl.UNSIGNED_SHORT,0)}
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.bindVertexArray(ML);
 const poe=(Q,tx,U)=>{gl.useProgram(Q.p);const u=Q.u;tx.forEach((n,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,I_[n]);gl.uniform1i(u[n],i)});for(const n in U)gl.uniform1f(u[n],U[n]);gl.uniform2f(u.tela,W,H);gl.drawElements(gl.TRIANGLES,6,gl.UNSIGNED_SHORT,0)};
 if(F-LV*.5>-.3)poe(PX,['cheio','noivos'],{T,a:F-LV*.5,P:K(p,[[.36,1.0],[.60,1.035],[1,1.09],[1.31,1.13]])+Math.sin(T*.24)*.003,luz:E,veu:LARGA()?.62:.42});
 if(F>-.1&&p<.6)poe(PW,['cheio'],{T,F,W:LV});
 gl.useProgram(LP.p);gl.uniform1f(LP.u.dobraX,F-LV*.5);gl.uniform2f(LP.u.tela,W,H);gl.uniform1f(LP.u.T,T);gl.uniform1i(LP.u.img,0);gl.uniform1i(LP.u.fundo,0);gl.activeTexture(gl.TEXTURE0);
 HORA.forEach(([a,b,d,e,cor],f)=>{if(p<a||p>e+.03)return;const X=LX[f];gl.bindTexture(gl.TEXTURE_2D,X.t);const gs=f==2?X.gs.filter(g=>g.li==1):X.gs;gl.uniform1f(LP.u.lado,f==1?-1:f==2?1:0);gs.forEach((g,j)=>{const k=j/gs.length,q1=lin(a+k*(b-a)*.55,a+(k*.55+.45)*(b-a),p),s=Math.max(lin(d+.012*k,e+.012*k,p),f==2?SOME:0);if(q1>0&&s<1)letra(f,g,W,H,{m:1,e:q1,s,z:1+.04*s,cA:cor,cB:cor==CREME?OURO:'#b8822f'})})});
 if(p>.36){gl.uniform1f(LP.u.lado,1);const N=Math.round(120+60*lin(.40,.74,p)),A=LX[2],D=LX[3],s=String(N),ref=A.gs.find(g=>g.li==0),E0=Math.min(W,H*.5625)*FRASES[2].l/A.L,al=1;gl.bindTexture(gl.TEXTURE_2D,D.t);[...s].forEach((ch,i)=>{const g=D.gs.find(g=>g.ch==ch);if(SOME<1)letra(3,g,W,H,{m:1,e:al,s:SOME,cx:.5+(i-(s.length-1)/2)*265*E0/W,cy:FRASES[2].y,ox:g.x+g.w/2,oy:g.y-(ref.y-A.A/2),cA:CREME,cB:OURO})})}
 document.querySelector('header').style.setProperty('--c',CREME);document.querySelector('header').style.textShadow=F>0&&p<.6?'0 0 10px rgba(30,20,12,.75),0 1px 3px rgba(30,20,12,.6)':''}
const carrega=async I0=>{I_={festa:I0.festa,traco:I0.traco};const Q=IMG,pausa=()=>new Promise(r=>setTimeout(r,60)),r=await Promise.all(['cheio.webp','noivos.webp'].map(n=>abre(Q+n)));I_.cheio=tex(r[0]);await pausa();I_.noivos=tex(r[1]);ok=true};const escrita=prepara;

// Letras a pena (mesmo motor da abertura). FRASES e definido em motor.js
const VL=`#version 300 es
precision highp float;layout(location=0)in vec2 a;uniform vec4 pos;uniform float giro,ext;uniform vec2 tela;out vec2 l;
void main(){l=vec2(a.x,a.y*(1.+ext));vec2 p=(l-.5)*pos.zw;float s=sin(giro),c=cos(giro);p=mat2(c,s,-s,c)*p+pos.xy;gl_Position=vec4(p.x/tela.x*2.-1.,1.-p.y/tela.y*2.,0,1);}`,
FL=`#version 300 es
precision highp float;in vec2 l;out vec4 o;uniform sampler2D img,fundo;uniform vec4 rec,pos;uniform float ext,modo,e,s,T,sem,sol,alfa,lod;uniform vec3 cA,cB;uniform vec2 tela;
float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
vec3 g(vec2 p,float d){vec2 q=clamp(p,0.,1.);vec3 r=textureLod(img,mix(rec.xy,rec.zw,q),max(0.,lod+d)).rgb;vec2 b=step(vec2(0),p)*step(p,vec2(1));return r*b.x*b.y;}
void main(){vec2 r=l*pos.zw/tela.x;vec3 t=g(l,0.);vec3 c=cA;float a=0.;
 if(modo<1.5){ // pena: contorno na ordem do traco, hachura, tinta cheia; depois a chuva faz escorrer
  float fr=e*1.75,li=t.r*(1.-smoothstep(fr-.03,fr,t.b)),pt=li*smoothstep(fr-.22,fr-.02,t.b)*step(fr,1.2);
  float ha=abs(fract((r.x*1.+r.y*.75)*92.)-.5)*2.,f=smoothstep(.34,.80,e-(l.x-.5)*.12),ch=t.g*smoothstep(1.-f*1.15,1.-f*1.15+.25,ha*.8+n(l*20.+sem)*.2)*step(.001,f);ch=mix(ch,t.g,smoothstep(.78,1.,e));
  a=max(li,ch);c=mix(cA,cB,max(pt,.85*(1.-smoothstep(.75,1.,e))*ch));
  if(s>0.){vec2 wa=(vec2(n(l*4.+sem*5.),n(l*4.+sem*5.+20.))-.5)*.07*s+(vec2(n(l*15.),n(l*15.+9.))-.5)*.018*s;float v=g(l+wa,.4+s*3.6).g,th=mix(.5,.07,smoothstep(0.,.7,s)),bd=smoothstep(th-.34*(1.-smoothstep(0.,.5,s)),th+.30+.2*s,v),an=bd*(1.-smoothstep(th+.08,th+.30,v));
   float nu=(1.-smoothstep(.0,.62,s))*(.82+.18*n(l*6.+sem*6.));a=bd*(1.-smoothstep(.30,1.,s));c=mix(cA,vec3(.27,.41,.35),smoothstep(.25,.9,s)*.6);}}
 else if(modo<2.5){ // aquarela: a gota cai na letra e a cor se espalha ate a borda
  vec2 go=vec2(.35+.3*h(vec2(sem,1.)),.35+.35*h(vec2(sem,2.)));float ca=distance(l,go)*.85+(n(l*5.+sem)-.5)*.35+(n(l*17.)-.5)*.10,k=e*1.35-ca,m=smoothstep(0.,.05,k),mo=g(l,3.6).g;
  float bo=smoothstep(0.,.02,k)*(1.-smoothstep(.02,.12,k)),be=1.-smoothstep(.35,.95,g(l,2.2).g);
  a=t.g*m*mix(.62,1.,smoothstep(.1,.75,k));a=max(a,mo*m*.42*(1.-smoothstep(.45,1.,e)));
  c=mix(cB,cA,clamp(smoothstep(.05,.6,k)*.95+be*.45+(n(l*4.+sem*3.)-.5)*.5*(1.-e*.6),0.,1.));c=mix(c,cA*.8,bo*.6);
  a=max(a,t.r*smoothstep(0.,.25,e)*.5*(1.-m));}
 else if(modo<3.5){ // letra na paisagem: solida, com a luz passando por ela
  float br=smoothstep(.10,.0,abs(r.x*.8+r.y*.5-fract(T*.10+.15)*1.6+pos.x/tela.x-.4));a=g(l,s*2.).g;c=mix(cA,cB,clamp(sol+br*.35+(1.-smoothstep(.0,.9,g(l,1.6).g))*.55,0.,1.));}
 else if(modo<4.5){ // escrita na agua: a onda abre e acalma
  float am=.055*(1.-e)+.010,o1=n(vec2(l.x*1.4+sem,l.y*9.-T*1.2))-.5,o2=n(vec2(l.x*2.,l.y*17.+T*1.+sem))-.5;vec2 q=l+vec2(o1*am*2.2+o2*am,o2*am*.5);a=g(q,(1.-e)*3.2).g*smoothstep(0.,.8,e)*(.80+.2*n(vec2(l.x*3.,l.y*26.-T*1.6)));c=mix(cA,cB,smoothstep(.55,.9,n(vec2(l.x*4.+sem,l.y*22.-T*1.4)))*.6);float so=g(q+vec2(0,-.01),3.).g*.75*e;a*=alfa;o=vec4(c*a+vec3(.13,.10,.05)*so*(1.-a),a+so*(1.-a));return;}
 else if(modo<5.5){ // cai como gota de tinta, bate e respinga
  float dg=smoothstep(.10,.42,s);vec2 dp=(l-vec2(.5,.56))*vec2(pos.z/pos.w,1.);dp.x*=1.+1.6*smoothstep(.05,-.16,dp.y);a=max(g((l-vec2(.5,.56))*(1.+dg*1.5)+vec2(.5,.56),dg*3.).g*(1.-smoothstep(.55,1.,dg)),smoothstep(.055,.035,length(dp*vec2(1.,.55)))*smoothstep(.35,.9,dg));float w=e;for(int k=0;k<7;k++){float q=float(k),v=h(vec2(q,sem));vec2 pp=vec2(.5+(h(vec2(q,sem+4.))-.5)*w*1.7,.80-w*(1.1+v)*.55+w*w*(1.3+v*.5));a=max(a,smoothstep(.035*(1.-w),.0,distance((l-pp)*vec2(pos.z/pos.w,1.),vec2(0)))*step(.01,w)*step(w,.99));}
  c=mix(cA,cB,smoothstep(.9,.1,w)*step(.001,w)*step(w,.99)*.6);}
 else{ // agua: a fazenda aparece torta por dentro da letra; o sol deixa a agua verde
  vec2 px=vec2(1.2)/pos.zw*2.;float hh=g(l,3.).g*.6+g(l,2.).g*.4;vec2 gr=vec2(g(l+vec2(px.x*3.,0),2.4).g-g(l-vec2(px.x*3.,0),2.4).g,g(l+vec2(0,px.y*3.),2.4).g-g(l-vec2(0,px.y*3.),2.4).g);
  float fo=smoothstep(.0,1.,e),co=smoothstep(.62-.42*fo,.72-.42*fo,mix(n(l*8.+sem)*.75+t.g*.2,t.g,fo*fo));a=t.g*co;
  vec2 uv=gl_FragCoord.xy/tela;vec3 re=texture(fundo,uv+vec2(-gr.x,gr.y)*.14+vec2(0,.03)).rgb;vec3 ve=re*mix(vec3(.94,.97,1.),vec3(.16,.30,.23),sol);
  float es=pow(clamp(dot(normalize(vec3(-gr*2.6,.8)),normalize(vec3(-.45+.25*sin(T*.7),-.65,.62))),0.,1.),22.);c=ve*(1.-.25*length(gr))+es*vec3(1.,.95,.84)*.42;c=mix(c,c*.86,smoothstep(.9,.35,g(l,1.2).g)*.8);
  float sb=g(l-vec2(.012,.018),2.2).g*fo*.28;o=vec4(c*a,a+sb*(1.-a));float y0=1.-gl_FragCoord.y/tela.y;o*=alfa*smoothstep(.055,.10,y0);return;}
 float yy=1.-gl_FragCoord.y/tela.y;a*=alfa*smoothstep(.055,.10,yy);o=vec4(c*a,a);}`;
let LP,LX=[],LF;const ruidoJ=j=>{const x=Math.sin(j*91.7+3.1)*4375.85;return x-Math.floor(x)},EA=.62,BASE=.74,ALT=1.34,PAD=.24;
async function prepara(){LP=await progL(VL,FL);LF=gl.createTexture();const feito=[];for(const F of FRASES)feito.push(await(async()=>{const L=1400,m=document.createElement('canvas').getContext('2d'),fo=(q,t)=>q.i?I.replace('{}',t):`400 ${t}px ${G}`,gs=[];let y=60;const A=F.ls.reduce((s,q)=>s+q.t*q.e,0)+140;
 F.ls.forEach((q,li)=>{y+=q.t*q.e;m.font=fo(q,q.t);const t=q.t*Math.min(1,1330/m.measureText(q.s).width);m.font=fo(q,t);const w=m.measureText(q.s).width,x0=L*(q.x??.5)-w/2;[...q.s].forEach((ch,k)=>{if(ch==' ')return;const wc=m.measureText(ch).width;gs.push({ch,li,k,q,t,x:x0+m.measureText(q.s.slice(0,k+1)).width-wc,y,w:wc})})});
 const LA=2048;let cx=0,cy=0,al=0;gs.forEach(g=>{g.cw=Math.ceil((g.w+2*PAD*g.t)*EA);g.ca=Math.ceil(ALT*g.t*EA);if(cx+g.cw+4>LA){cx=0;cy+=al+4;al=0}g.cx=cx;g.cy=cy;cx+=g.cw+4;al=Math.max(al,g.ca)});const HA=cy+al;
 const mk=()=>{const c=document.createElement('canvas');c.width=LA;c.height=HA;const x=c.getContext('2d',{willReadFrequently:true});x.lineJoin='round';return x},a=mk(),b=mk(),d=mk();
 const NK=34;for(const g of gs){await respira();const f=fo(g.q,g.t*EA),px=g.cx+PAD*g.t*EA,py=g.cy+BASE*g.ca;for(const c of[a,b,d]){c.font=f;c.fillStyle=c.strokeStyle='#fff'}a.lineWidth=2.6;a.strokeText(g.ch,px,py);b.fillText(g.ch,px,py);
  d.lineWidth=9;const sg=g.t*EA*.26;d.setLineDash([sg*1.15,1e5]);for(let k=0;k<NK;k++){d.lineDashOffset=-k*sg;d.strokeStyle=`rgb(${k+1},0,0)`;d.strokeText(g.ch,px,py)}}
 const R=a.getImageData(0,0,LA,HA),r=R.data,B=b.getImageData(0,0,LA,HA).data,D=d.getImageData(0,0,LA,HA).data;
 for(const g of gs){await respira();let mx=1;for(let q=0;q<2;q++)for(let yy=g.cy;yy<g.cy+g.ca;yy++)for(let xx=g.cx;xx<g.cx+g.cw;xx++){const i=(yy*LA+xx)*4;if(!q){if(D[i+3]>250&&D[i]>mx)mx=D[i]}else{r[i]=r[i+3];r[i+1]=B[i+3];r[i+2]=D[i+3]?Math.min(255,D[i]/mx*255):0;r[i+3]=255}}g.rec=[g.cx/LA,g.cy/HA,(g.cx+g.cw)/LA,(g.cy+g.ca)/HA]}
 return{F,gs,A,L,t:tex(R)}})());LX=feito}
function letra(f,g,W,H,o){const X=LX[f],E=Math.min(W,H*.5625)*X.F.l/X.L*(o.z||1),cx=W*(o.cx??.5),cy=H*(o.cy??X.F.y),w=g.cw/EA*E,h=g.ca/EA*E,x=cx+(g.x+g.w/2-(o.ox??X.L/2))*E,y=cy+(g.y-(o.oy??X.A/2))*E-(BASE-.5)*h,u=LP.u;
 gl.uniform4f(u.pos,x+(o.dx||0),y+(o.dy||0),w*(o.sx||1),h*(o.sy||1));gl.uniform4fv(u.rec,g.rec);gl.uniform1f(u.giro,o.g||0);gl.uniform1f(u.ext,o.ext||0);gl.uniform1f(u.modo,o.m);gl.uniform1f(u.e,o.e??1);gl.uniform1f(u.s,o.s||0);gl.uniform1f(u.sem,ruidoJ(g.x+g.li*7));gl.uniform1f(u.sol,o.sol||0);gl.uniform1f(u.alfa,o.a??1);gl.uniform1f(u.lod,Math.max(0,Math.log2(EA/E/ (o.sx||1))-.3));gl.uniform3fv(u.cA,hex(o.cA||'#23392f'));gl.uniform3fv(u.cB,hex(o.cB||'#b8822f'));gl.drawElements(gl.TRIANGLES,6,gl.UNSIGNED_SHORT,0)}

return{cena,carrega,escrita,ok:()=>ok}})();
const SA=483,SB=900,SC=700,SD=900,SE=480,SF=460,S4=SA+SB+SC,S5=S4+SD,S6=S5+SE,FIM=0.78,parado=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cab=document.querySelector('header'),quarta=async()=>{await new Promise(r=>setTimeout(r,120));const X=await monta();await new Promise(r=>setTimeout(r,120));await X.escrita();await X.carrega(VO.I());SX=X;await Q5.carrega();await Q6.carrega();await Q7.carrega()};
// s = altura rolada, em centesimos de tela
const TELA=document.querySelector("canvas");function cena(s,T){if(TELA.style.opacity!=1)TELA.style.opacity=1;if(s>S5&&Q6.ok()){const p=(s-S5)/SE;if(p<.12)Q5.cena(2+Math.min(1,Math.max(0,(p-.02)/.08)),T);else Q5.some();const m=Math.max(0,Math.min(1,(s-S6-30)/(SF-30)));Q6.cena(Math.min(1,p),T,()=>SX.cena(2,T));if(m>0&&Q7.ok()){Q6.sai(m,Q7.ponto(m));Q7.cena(m)}else{Q6.sai(0);Q7.some()}return}Q7.some();Q6.some();if(Q6.ok())Q6.aquece(s>S4+835);if(s>S4&&Q5.ok()){const p=Math.min(1,(s-S4)/SD);if(!Q5.cena(p,T))SX.cena(1+p,T);return}Q5.some();if(s<SA||!VO.ok())AB.cena(Math.min(s,SA)/SA*FIM,T);else if(s<=SA+SB||!SX||!SX.ok()){if(cab.style.textShadow)cab.style.textShadow='';VO.cena(Math.min(1,(s-SA)/SB),T)}else SX.cena((s-SA-SB)/SC,T)}
const ler=()=>Math.max(0,Math.min(S6+SF,scrollY/innerHeight*100));
const bota=u=>new Promise((r,x)=>{const e=document.createElement('script');e.src=u;e.onload=r;e.onerror=x;document.body.append(e)}),fontes=async()=>{await window.FO;return Promise.all(['400 40px Gloock','italic 400 40px "Instrument Serif"'].map(f=>document.fonts.load(f,'Monte Véu')))};
(async()=>{const q=location.hash=='#q';
 const mexeu=q||scrollY>9?Promise.resolve():new Promise(r=>{for(const e of['scroll','pointerdown','pointermove','touchstart','wheel','keydown'])addEventListener(e,r,{once:true,passive:true})});
const A=await montaA();const es=A.escrita();await A.aquece();AB=A;const pronto=A.carrega(es);if(q)await pronto;
 const resto=async()=>{await mexeu;await pronto;await fontes();const V=await montaV();await V.escrita();await V.carrega(AB.I());VO=V;await dorme(60);for(const u of['quinta.js','sexta.js','setima.js']){await bota(u);await dorme(30)}await quarta()};resto();if(q)return;
 let s=Math.min(ler(),40),u=0,t0,lento=0,preso=0;const vai=k=>{try{sessionStorage.mv=k;location.reload()}catch(e){}};TELA.addEventListener("webglcontextlost",()=>{let n;try{n=sessionStorage.mv}catch(e){}vai(n?"leve":"1")});const laco=t=>{const dt=Math.min(.1,(t-u)/1000||0);u=t;t0??=t;preso=dt>.099&&t-t0>500&&!document.hidden?preso+1:0;if(preso>9){preso=-1e9;vai("leve")}lento=lento*.94+dt*.06;if(t-t0>900&&lento>.024&&NIT.v>1.2){NIT.v=Math.max(1.2,NIT.v-.25);lento=.016}s+=(Math.min(ler(),!AB.ok()?40:!AB.foto()?184:!VO.ok()?SA:SX&&SX.ok()?Q5.ok()?Q6.ok()?Q7.ok()?1e9:S6:S5:S4:SA+SB)-s)*(1-Math.exp(-dt*6));if(!document.hidden)cena(s,parado?99:(t-t0)/1000);requestAnimationFrame(laco)};requestAnimationFrame(laco)})();
window.pronta=()=>AB.ok()&&(location.hash!='#q'||Q7.ok());window.cena=cena;window.tudo=()=>Q7.ok();
