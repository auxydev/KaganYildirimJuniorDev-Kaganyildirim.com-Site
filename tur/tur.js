/* 3B tur. three.js 0.160.0 (MIT) vendor/ klasöründe; sitenin CSP'si dış script'e izin vermediği için yerelden yüklenir. */
import * as THREE from './vendor/three.module.min.js';
import {mergeGeometries} from './vendor/BufferGeometryUtils.js';

/* ───────────── İçerik ───────────── */
const INK='#231942', COB='#2438ff', MAG='#d8126f', GRN='#00805f', YEL='#ffd400', ORG='#e63c14';
// P: durağın yeri, c: kameranın P'ye göre yeri, l: baktığı nokta, sun: [bakış yönüne göre açı, yükseklik]
const ST=[
 {id:'kalkis',map:'Kalkış',P:[380,12,40],c:[-84,13,20],l:[0,11,0],env:'dawn',sun:[-125,24],col:COB,
  t:'Yazılım mühendisliği öğrencisi',d:'Siber güvenlik, görüntü işleme, otonom sistemler',
  b:'Bu insansız hava aracı Erciyes’in eteğinden kalkıyor ve Ali Kağan’ın altı yılını tek rotada tarıyor. Kamerası ne görürse kutu içine alıyor.',k:'Kaydır, ok tuşlarını kullan ya da ekranı it.'},
 {id:'diziseti',map:'Diziseti.tv',P:[290,14,210],c:[-15,9,-50],l:[0,11.5,0],env:'morning',sun:[-140,34],col:MAG,
  t:'Diziseti.tv',d:'Web admin, Mart 2020’den beri',
  b:'Dizi özetleri ve haberleri yayımlayan sitenin yönetimi onda. Dönem dönem klavyenin başına geçip özetleri ve haberleri kendisi de yazıyor.',links:[['diziseti.tv','https://diziseti.tv']]},
 {id:'sertifikalar',map:'Sertifikalar',P:[60,12,260],c:[118,40,-48],l:[-6,36,8],env:'morning2',sun:[-120,38],col:COB,
  t:'Altı balon, altı sertifika',d:'2023 – 2026',
  rows:[['İngilizce, A1’den B1’e','Haz 2023'],['Python programlama','Ara 2024'],['C# uygulama geliştirme','Ara 2024'],['Görüntü işleme','Nis 2025'],['Siber Vatan eğitimi','Kas 2025'],['Makine öğrenmesi','Oca 2026']]},
 {id:'universite',map:'Aksaray Üniversitesi',P:[-190,12,250],c:[34,24,-84],l:[0,20,20],env:'noon',sun:[-125,48],col:GRN,
  t:'Aksaray Üniversitesi',d:'Yazılım Mühendisliği, Eylül 2024’ten beri',
  b:'Hasan Dağı’nın karşısında siber güvenlik, Python ve görüntü işleme projeleri. Eylül 2025 ile Nisan 2026 arasında Sanayi ve Teknoloji Topluluğu’nun proje sorumlusuydu: yeni projeler başlattı ve yürüttü.'},
 {id:'moga',map:'MOGA',P:[-330,10,175],c:[57,23,3],l:[2,0,-2],env:'noon',sun:[-60,46],col:COB,
  t:'MOGA otonom sürüş',d:'Mart 2025’ten beri, Gürman İnavasyon',
  b:'Üniversitenin TEKNOFEST takımındaki elektrikli araca 4. seviye otonom sürüş yazılımı geliştiriyor. Araç yolu gerçek zamanlı algılıyor. Yayayı görünce burada da duruyor.',k:'Python, YOLO'},
 {id:'sera',map:'Akıllı sera',P:[-440,9,40],c:[15,10,43],l:[0,5,2],env:'after',sun:[-110,36],col:GRN,
  t:'Akıllı bitki takip sistemi',d:'Temmuz – Eylül 2025',
  b:'Kamera fidelerin arasındaki zararlı otu buluyor, sera sahibine anında bildirim gidiyor. Sıcaklık ve toprak nemi n8n üzerinden düzenli rapora dönüşüyor.',k:'Python, YOLO, n8n'},
 {id:'asena',map:'Asena UAV',P:[-400,3,-165],c:[66,13,40],l:[-4,13,-4],env:'sunset',sun:[24,9],col:ORG,
  t:'Asena UAV',d:'Kurucu ve takım kaptanı, Eylül 2025’ten beri',
  b:'Okulda kurduğu TEKNOFEST takımı. Bir ekiple çalışmayı, onu yönetmeyi ve uyum sağlamayı burada öğrendi. TEKNOFEST’in yanında IMechE UAS Challenge ve AUVSI SUAS yarışmalarına da katıldı.'},
 {id:'siber-vatan',map:'Siber Vatan',P:[-190,9,-260],c:[-74,27,34],l:[2,8,0],env:'late',sun:[-115,20],col:MAG,
  t:'Siber Vatan',d:'Eylül 2025’ten beri',
  b:'Sızma testi, zafiyet analizi, zararlı yazılım incelemesi ve CTF. Sultanhanı kervansarayı sekiz asırdır aynı işi yapıyor: kapıdan kimin gireceğine karar veriyor. Kırmızı paketleri izle.'},
 {id:'medvisio',map:'MedVisio AI',P:[-30,12,-190],c:[-27,15,47],l:[0,17,0],env:'dusk',sun:[-100,30],col:'#7a2be2',
  t:'MedVisio AI',d:'Eylül 2025’ten beri',
  b:'Yüz ve medikal görüntülerdeki semptomları tespit edip n8n ile ön rapor hazırlayan bir sistem geliştiriyor. Amaç teşhisi doktorun yerine koymak değil, doktora zaman kazandırmak.',k:'Python, YOLO, n8n'},
 {id:'is-yeri',map:'İş yeri projeleri',P:[90,12,-280],c:[-32,25,38],l:[2,3,0],env:'dusk2',sun:[-100,34],col:COB,
  t:'Kapıdan masaya',d:'Kasım 2025 – Şubat 2026',
  b:'Canlı Giriş Sistemi, Jetson Nano üzerinde kimliği kapıda doğruluyor. Çalışan Verimlilik Takibi ise içeride performansı canlı veriden ölçüp iş sahibine saniyeler içinde gösteriyor.',k:'Python, C++, Jetson Nano'},
 {id:'genetik',map:'Genetik algoritma',P:[200,13,-190],c:[-9,15,58],l:[0,17.5,0],env:'night',sun:[-120,40],col:ORG,
  t:'Kod anlatan videolar',d:'YouTube, Genetik Algoritma Ödevi serisi',
  b:'Elitizmli bir genetik algoritmayı dosya dosya kuruyor: parcalar.py, ga.py, cizim.py. Karşındaki bloklar animasyon değil. Aynı fikir şu an tarayıcında çalışıyor ve her nesilde şekle biraz daha yaklaşıyor.'},
 {id:'kcetas',map:'KCETAŞ',P:[330,12,-240],c:[-50,15,30],l:[26,17,2],env:'night',sun:[-110,40],col:GRN,
  t:'KCETAŞ',d:'Ağ ve siber güvenlik stajyeri, Haziran – Ağustos 2026',
  b:'Kayseri’nin elektrik dağıtım şirketinde OSPF ve VLAN yapılandırdı, Wireshark ile canlı trafiği izledi, pasif zafiyet taramaları ve erişim noktası denetimleri yaptı.',k:'Hatlardaki her renk ayrı bir VLAN.'},
 {id:'inis',map:'İniş',P:[335,12,-10],c:[-52,14,-16],l:[14,10,14],env:'predawn',sun:[-120,34],col:COB,
  t:'Rota tamamlandı',d:'Python, .NET, Flask, HTML/CSS/JS',
  b:'Tur başladığı yerde, Kayseri’de bitti. Birlikte bir şey yapmak istersen Ali Kağan’a buradan ulaşabilirsin.',links:[['kaganyildirim.com.tr','../'],['kaganyildirimdev@gmail.com','mailto:kaganyildirimdev@gmail.com']]},
];
const N=ST.length;
{ // ekran okuyucu ve WebGL'siz tarayıcı için aynı metin
  const m=document.getElementById('text');
  for(const s of ST){const a=document.createElement('article');const add=(t,x)=>{const e=document.createElement(t);e.textContent=x;a.append(e)};
    add('h2',s.t);add('p',s.d);if(s.b)add('p',s.b);if(s.rows)for(const r of s.rows)add('p',r.join(', '));
    if(s.k&&s.id!=='kalkis')add('p',s.k);if(s.links)for(const[l,h]of s.links){const e=document.createElement('a');e.href=h;e.textContent=l;e.tabIndex=-1;a.append(e,' ')}m.append(a)}
}
const plain=()=>document.documentElement.classList.add('plain');

/* ───────────── Yardımcılar ───────────── */
const {sin,cos,abs,max,min,PI,hypot,floor,random}=Math;
const clamp=(x,a=0,b=1)=>max(a,min(b,x)), mix=(a,b,t)=>a+(b-a)*t, ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
const damp=(a,b,k,dt)=>mix(a,b,1-Math.exp(-k*dt));
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
let seed=11;const rnd=(a=1,b)=>{seed=(seed*1664525+1013904223)>>>0;const r=seed/4294967296;return b===undefined?r*a:a+r*(b-a)};
const REDUCED=matchMedia('(prefers-reduced-motion:reduce)').matches;
const hash=(i,j)=>{let n=Math.imul(i,374761393)+Math.imul(j,668265263)|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296};
function noise(x,y){const i=floor(x),j=floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);
  return mix(mix(hash(i,j),hash(i+1,j),u),mix(hash(i,j+1),hash(i+1,j+1),u),v)*2-1}
const fbm=(x,y)=>noise(x,y)*.55+noise(x*2.1+9,y*2.1)*.28+noise(x*4.3,y*4.3+5)*.17;

/* ───────────── Arazi ───────────── */
const FLAT=[[380,40,50,12],[335,-10,42,12],[290,210,36,14],[-190,250,64,12],[-330,175,66,10],[-440,40,44,9],[-190,-260,58,9],[-30,-190,34,12],[90,-280,38,12],[200,-190,32,13],[330,-240,34,12],[505,-195,70,11]];
const LAKE=[-400,-165,120];
function volcano(x,z,cx,cz,R,H,s){const dx=x-cx,dz=z-cz,r=hypot(dx,dz),d=r/R;if(d>=1)return 0;const a=r||1,cx1=dx/a,cz1=dz/a;
  const ridge=noise(cx1*3.2+s,cz1*3.2)*.6+noise(cx1*8+s,cz1*8+d*3)*.4;
  return H*Math.pow(1-d,1.75)*(1+ridge*.32*ss(0,.25,d))+noise(x*.06,z*.06)*5*ss(1,.7,d)*ss(0,.2,d)}
function H(x,z){
  let h=11+fbm(x*.0085,z*.0085)*17+noise(x*.03,z*.03)*1.6;
  const e=hypot(x*.9,z);h+=ss(560,980,e)*(28+fbm(x*.006+3,z*.006)*60);
  const c=ss(150,85,hypot(x-50,z-265));if(c>0)h=mix(h,9+abs(noise(x*.035,z*.035))*17-Math.pow(1-abs(noise(x*.018+4,z*.018)),6)*7,c);
  h+=max(volcano(x,z,770,-40,350,178,2),0);
  h+=max(volcano(x,z,-250,540,270,150,7),volcano(x,z,-150,560,190,112,3));
  for(const[a,b,r,y]of FLAT){const d=hypot(x-a,z-b);if(d<r*1.75)h=mix(h,y,ss(r*1.75,r,d))}
  const l=hypot(x-LAKE[0],z-LAKE[1])+noise(x*.03,z*.03)*14;h=mix(h,1.4,ss(LAKE[2]*1.35,LAKE[2],l));
  return h}

/* ───────────── Sahne ───────────── */
let R;try{R=new THREE.WebGLRenderer({antialias:false,powerPreference:'high-performance'})}catch(e){plain();throw e}
document.body.prepend(R.domElement);R.domElement.tabIndex=-1;R.domElement.setAttribute('aria-hidden','true');
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.autoClear=false;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(50,1,.5,2600);
scene.fog=new THREE.FogExp2(0xffffff,.0011);
const sun=new THREE.DirectionalLight(0xffffff,3),hemi=new THREE.HemisphereLight(0xffffff,0xffffff,2);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-95,right:95,top:95,bottom:-95,near:10,far:520});
sun.shadow.bias=-.0006;sun.shadow.normalBias=.5;scene.add(sun,sun.target,hemi);
const U={uT:{value:0},uNight:{value:0},uTop:{value:new THREE.Color},uHor:{value:new THREE.Color},uSunC:{value:new THREE.Color},uSunD:{value:V(0,1,0)},uScan:{value:0}};
const GL=`float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`;
const SKY=`uniform vec3 uTop,uHor,uSunC,uSunD;uniform float uNight,uT;${GL}
vec3 skyc(vec3 d){float y=max(d.y,0.);vec3 c=mix(uHor,uTop,1.-pow(1.-min(y*1.5,1.),2.4));float s=max(dot(d,uSunD),0.);
c+=uSunC*(pow(s,6.)*.16+pow(s,60.)*.32)*(1.-uNight*.75);c+=uSunC*smoothstep(.9991,.9995,s)*mix(2.4,1.2,uNight);return c;}`;
const sky=new THREE.Mesh(new THREE.SphereGeometry(2000,32,20),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:U,
  vertexShader:`varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:SKY+`varying vec3 d;void main(){vec3 n=normalize(d);vec3 c=skyc(n);
  if(uNight>.02&&n.y>0.){vec2 g=vec2(atan(n.z,n.x)*70.,asin(n.y)*78.);vec2 i=floor(g);float h=h21(i);vec2 f=fract(g)-.5-(vec2(h21(i+3.),h21(i+7.))-.5)*.6;
  float st=step(.93,h)*smoothstep(.13,.0,length(f*vec2(cos(asin(n.y)),1.)))*(.6+.4*sin(uT*2.+h*90.));c+=st*uNight*smoothstep(.02,.25,n.y)*1.3;}
  gl_FragColor=vec4(c,1.);}`}));
sky.frustumCulled=false;sky.renderOrder=-10;scene.add(sky);

function patch(m,f,{vp='',fp=''}={}){m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
  s.vertexShader='varying vec3 vW;varying vec3 vWN;\n'+vp+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
  {vec4 q=vec4(transformed,1.);vec3 qn=normal;
  #ifdef USE_INSTANCING
  q=instanceMatrix*q;qn=mat3(instanceMatrix)*qn;
  #endif
  vW=(modelMatrix*q).xyz;vWN=mat3(modelMatrix)*qn;}`);
  s.fragmentShader='varying vec3 vW;varying vec3 vWN;uniform float uT,uNight,uScan;'+GL+fp+'\n'+s.fragmentShader;
  if(f.color)s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+f.color);
  if(f.emis)s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+f.emis)};
  m.customProgramCacheKey=()=>(f.color||'')+(f.emis||'');return m}
const vcol=new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true});
const vside=new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true,side:THREE.DoubleSide});
const glow=new THREE.MeshBasicMaterial({vertexColors:true});
const winMat=patch(new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true}),{emis:`{vec3 n=abs(normalize(vWN));if(n.y<.5){vec2 p=vec2(n.x>n.z?vW.z:vW.x,vW.y)*vec2(.62,.5);vec2 i=floor(p),f=fract(p);
 float w=step(.22,f.x)*step(f.x,.78)*step(.25,f.y)*step(f.y,.8);float h=h21(i+floor(vW.xz*.02));diffuseColor.rgb*=1.-w*.45;totalEmissiveRadiance+=w*step(.45,h)*uNight*mix(vec3(1.9,1.05,.4),vec3(1.4,1.35,1.2),step(.86,h));}}`});

{ // arazi yüzeyi
  const S=2300,n=innerWidth<700?260:350,g=new THREE.PlaneGeometry(S,S,n,n).rotateX(-PI/2),p=g.attributes.position;
  for(let i=0;i<p.count;i++)p.setY(i,H(p.getX(i),p.getZ(i)));g.computeVertexNormals();
  const m=patch(new THREE.MeshLambertMaterial({flatShading:true}),{color:`
  vec2 w=vW.xz;float sl=normalize(vWN).y;float n1=vn(w*.02),n2=vn(w*.11);
  vec3 wheat=vec3(.86,.60,.27),olive=vec3(.45,.50,.20),soil=vec3(.60,.30,.19),straw=vec3(.93,.75,.44),tuff=vec3(.90,.56,.42),rose=vec3(.80,.38,.33);
  vec2 r=mat2(.86,.5,-.5,.86)*w+vec2(vn(w*.012),vn(w*.012+7.))*26.;vec2 cs=vec2(34.,21.);vec2 row=r/cs;row.x+=h21(vec2(floor(row.y),3.))*3.;
  float hh=h21(floor(row));vec2 fr=fract(row);vec3 fld=hh<.32?wheat:hh<.55?straw:hh<.78?olive:soil;
  float fur=smoothstep(.35,.65,fract(r.y*.42+h21(floor(row)+5.)))*.09;fld*=1.-fur;
  float edge=1.-step(.03,fr.x)*step(.045,fr.y);fld=mix(fld,vec3(.56,.52,.24),edge*.8);
  vec3 steppe=mix(vec3(.80,.58,.34),vec3(.68,.56,.29),n1);
  float reg=smoothstep(.40,.52,vn(w*.0065+3.))*smoothstep(.93,.975,sl)*smoothstep(40.,30.,vW.y);
  vec3 c=mix(steppe,fld,reg);
  float cap=smoothstep(165.,95.,length(w-vec2(50.,265.)));
  vec3 tf=mix(rose,tuff,smoothstep(.3,.7,fract(vW.y*.13+n1*.6)));c=mix(c,mix(tf,vec3(.97,.80,.64),n2*.5),cap);
  float sh=smoothstep(200.,130.,length(w-vec2(-400.,-165.)));c=mix(c,vec3(.95,.86,.80),sh);
  c=mix(c,vec3(.50,.36,.34),smoothstep(45.,80.,vW.y+n2*16.)*.9);
  c=mix(c,vec3(.36,.27,.32),smoothstep(.88,.70,sl)*(1.-cap)*.7);
  float sn=smoothstep(92.,112.,vW.y+(n2-.5)*34.+(sl-.75)*34.);c=mix(c,vec3(.93,.95,1.),sn);
  float q=vW.y/5.;float fw=fwidth(q);float ln=1.-smoothstep(0.,1.3,abs(fract(q-.5)-.5)/max(fw,1e-4));ln*=smoothstep(.5,.12,fw)*smoothstep(.9995,.996,sl);
  c=mix(c,c*vec3(.50,.40,.55),ln*.55);
  diffuseColor.rgb=c*c*1.02;`});
  const t=new THREE.Mesh(g,m);t.receiveShadow=true;scene.add(t);
}
{ // Tuz Gölü aynası
  const m=new THREE.ShaderMaterial({uniforms:{...U,fogD:{value:.0011}},transparent:true,vertexShader:`varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
  fragmentShader:SKY+`varying vec3 w;void main(){vec3 v=normalize(w-cameraPosition);float rp=(vn(w.xz*.5+uT*.25)-.5)*.05;vec3 n=normalize(vec3(rp,1.,rp*.6));vec3 rf=reflect(v,n);rf.y=abs(rf.y);
  vec3 c=skyc(rf)*.94;float s=pow(max(dot(rf,uSunD),0.),220.);c+=uSunC*s*1.1;
  vec2 g=w.xz*.16+vn(w.xz*.09)*1.4;vec2 i=floor(g),f=fract(g);float md=9.,m2=9.;for(int a=-1;a<2;a++)for(int b=-1;b<2;b++){vec2 o=vec2(a,b);float d=length(o+vec2(h21(i+o),h21(i+o+9.))-f);if(d<md){m2=md;md=d;}else m2=min(m2,d);}
  float cr=smoothstep(.09,.02,m2-md);float dist=length(w-cameraPosition);c=mix(c,vec3(1.,.93,.9)*mix(.95,.3,uNight),cr*.45*smoothstep(170.,20.,dist));
  float e=length(w.xz-vec2(-400.,-165.));gl_FragColor=vec4(c,smoothstep(150.,112.,e+vn(w.xz*.05)*24.));}`});
  const l=new THREE.Mesh(new THREE.CircleGeometry(165,64).rotateX(-PI/2),m);l.position.set(LAKE[0],1.75,LAKE[1]);scene.add(l);
}

/* ───────────── Model kurucu ───────────── */
const _m=new THREE.Matrix4,_q=new THREE.Quaternion,_e=new THREE.Euler,_c=new THREE.Color;
class B{constructor(){this.g=[]}
  add(geo,col,x=0,y=0,z=0,o={}){let g=geo.index?geo.toNonIndexed():geo.clone();for(const k of Object.keys(g.attributes))if(k!=='position'&&k!=='normal')g.deleteAttribute(k);
    const s=o.s||1;_m.compose(V(x,y,z),_q.setFromEuler(_e.set(o.rx||0,o.ry||0,o.rz||0,'YXZ')),V((o.sx||1)*s,(o.sy||1)*s,(o.sz||1)*s));
    const p0=g.attributes.position,n=p0.count,c=new Float32Array(n*3);
    for(let i=0;i<n;i+=3){const k=typeof col==='function'?col((p0.getX(i)+p0.getX(i+1)+p0.getX(i+2))/3,(p0.getY(i)+p0.getY(i+1)+p0.getY(i+2))/3,(p0.getZ(i)+p0.getZ(i+1)+p0.getZ(i+2))/3):col;_c.set(k);for(let j=0;j<3;j++)c.set([_c.r,_c.g,_c.b],(i+j)*3)}
    g.setAttribute('color',new THREE.BufferAttribute(c,3));g.applyMatrix4(_m);this.g.push(g);return this}
  box(w,h,d,c,x=0,y=0,z=0,o){return this.add(new THREE.BoxGeometry(w,h,d).translate(0,h/2,0),c,x,y,z,o)}
  cyl(a,b,h,n,c,x=0,y=0,z=0,o){return this.add(new THREE.CylinderGeometry(a,b,h,n).translate(0,h/2,0),c,x,y,z,o)}
  ball(r,c,x=0,y=0,z=0,o){return this.add(new THREE.IcosahedronGeometry(r,o&&o.det||1),c,x,y,z,o)}
  rod(a,b,r,c){const d=V().subVectors(b,a),l=d.length(),g=new THREE.CylinderGeometry(r,r,l,5).translate(0,l/2,0);g.applyQuaternion(_q.setFromUnitVectors(V(0,1,0),d.normalize()));return this.add(g,c,a.x,a.y,a.z)}
  geo(){return mergeGeometries(this.g)}
  mesh(m=vcol,cast=true){const o=new THREE.Mesh(this.geo(),m);o.castShadow=cast;o.receiveShadow=cast;return o}}
const at=(o,x,y,z,ry=0,p=scene)=>{o.position.set(x,y,z);o.rotation.y=ry;p.add(o);return o};
const stG=i=>{const g=new THREE.Group;g.position.set(...ST[i].P);scene.add(g);return g};
const TICK=[];const near=(i,r=1.3)=>free?hypot(drone.position.x-ST[i].P[0],drone.position.z-ST[i].P[2])<170:abs(u-i)<r;
function cvs(w,h,f,k=1){const c=document.createElement('canvas');c.width=w*k;c.height=h*k;const x=c.getContext('2d');x.scale(k,k);f(x,w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.redraw=()=>{x.clearRect(0,0,w,h);f(x,w,h);t.needsUpdate=true};return t}
const fontTex=[],addTex=t=>(fontTex.push(t),t);
const FF='Archivo,"Segoe UI",Arial,sans-serif';

/* Yazıyı font dosyası olmadan 3B yap: tuvale çiz, kenarını yürüyen kareler ile izle, kalıptan geçir */
function text3D(txt,size,depth,bevel=.12){
  const E=120,c=document.createElement('canvas'),x=c.getContext('2d',{willReadFrequently:true}),font=`900 expanded ${E}px ${FF}`;x.font=font;
  const W=Math.ceil(x.measureText(txt).width)+16,Hh=E*1.5|0;c.width=W;c.height=Hh;x.font=font;x.textBaseline='alphabetic';x.fillText(txt,8,E*1.18);
  const d=x.getImageData(0,0,W,Hh).data,v=(i,j)=>d[(j*W+i)*4+3]/255,next=new Map,pt=new Map;
  const cr=[[0,0],[1,0],[1,1],[0,1]];
  for(let j=0;j<Hh-1;j++)for(let i=0;i<W-1;i++){const a=cr.map(([p,q])=>v(i+p,j+q)),b=a.map(k=>k>.5);if(b[0]===b[1]&&b[1]===b[2]&&b[2]===b[3])continue;
    const key=e=>e===0?`h${i},${j}`:e===1?`v${i+1},${j}`:e===2?`h${i},${j+1}`:`v${i},${j}`;
    const P=e=>{const f=(e+1)%4,t=(.5-a[e])/(a[f]-a[e]);return[i+mix(cr[e][0],cr[f][0],t),j+mix(cr[e][1],cr[f][1],t)]};
    for(let e=0;e<4;e++)if(b[e]&&!b[(e+1)%4])for(let k=1;k<4;k++){const f=(e+k)%4;if(!b[f]&&b[(f+1)%4]){next.set(key(e),key(f));pt.set(key(e),P(e));break}}}
  const loops=[];while(next.size){let k=next.keys().next().value;const L=[];while(next.has(k)){L.push(pt.get(k));const n=next.get(k);next.delete(k);k=n}if(L.length>8)loops.push(L)}
  const rdp=(p,e)=>{if(p.length<3)return p;const[a,b]=[p[0],p[p.length-1]],dx=b[0]-a[0],dy=b[1]-a[1],l=hypot(dx,dy);let m=0,k=0;for(let i=1;i<p.length-1;i++){const q=l<1e-6?hypot(p[i][0]-a[0],p[i][1]-a[1]):abs(dy*(p[i][0]-a[0])-dx*(p[i][1]-a[1]))/l;if(q>m){m=q;k=i}}return m>e?[...rdp(p.slice(0,k+1),e).slice(0,-1),...rdp(p.slice(k),e)]:[a,b]};
  const area=p=>p.reduce((s,q,i)=>{const r=p[(i+1)%p.length];return s+q[0]*r[1]-r[0]*q[1]},0)/2;
  const inside=(q,p)=>{let r=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>q[1])!==(p[j][1]>q[1])&&q[0]<(p[j][0]-p[i][0])*(q[1]-p[i][1])/(p[j][1]-p[i][1])+p[i][0])r=!r;return r};
  const L=loops.map(p=>{const h=p.length>>1;return[...rdp(p.slice(0,h+1),.3).slice(0,-1),...rdp([...p.slice(h),p[0]],.3).slice(0,-1)]}).map(p=>({p,a:area(p)}));
  const big=L.reduce((m,l)=>abs(l.a)>abs(m.a)?l:m,L[0]),k=size/(E*.7),vec=p=>p.map(q=>new THREE.Vector2(q[0]*k,(E*1.18-q[1])*k));
  const out=L.filter(l=>l.a*big.a>0).map(l=>({...l,s:new THREE.Shape(vec(l.p))}));
  for(const h of L.filter(l=>l.a*big.a<0)){const o=out.filter(o=>inside(h.p[0],o.p)).sort((a,b)=>abs(a.a)-abs(b.a))[0];if(o)o.s.holes.push(new THREE.Path(vec(h.p)))}
  const g=new THREE.ExtrudeGeometry(out.map(o=>o.s),{depth,bevelEnabled:true,bevelSize:bevel,bevelThickness:bevel,bevelSegments:1});g.computeBoundingBox();const bb=g.boundingBox;g.translate(-(bb.min.x+bb.max.x)/2,0,-depth/2);return g}

/* ───────────── Tespit listesi ───────────── */
const DET=[];
function det(o,b,label,col,{st=-1,far=150,conf=.9,cap=.99,pri=0}={}){DET.push({o,b,label,col,st,far,conf,cap,pri,vis:0,r:null,seed:rnd(9)})}
const box3=(x0,y0,z0,x1,y1,z1)=>new THREE.Box3(V(x0,y0,z0),V(x1,y1,z1));
const boxOf=o=>{o.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(o);return b.applyMatrix4(o.matrixWorld.clone().invert())};
const spot=(x,y,z,p=scene)=>{const o=new THREE.Object3D;o.position.set(x,y,z);p.add(o);return o};

/* ───────────── Araç modelleri ───────────── */
const spin=[];
function makeDrone(){const g=new THREE.Group,b=new B;const w='#f4f1ff',k='#231942';
  b.box(1.1,.34,1.7,w,0,-.1,0).box(.8,.22,1.1,COB,0,.22,.05).box(.5,.12,.7,k,0,.42,.1);
  b.add(new THREE.ConeGeometry(.42,.6,4).rotateX(-PI/2).rotateZ(PI/4),w,0,.06,-1.08,{sx:1.25,sy:.55});
  for(const[x,z]of[[1,1],[-1,1],[1,-1],[-1,-1]]){b.rod(V(x*.4,.05,z*.55),V(x*1.55,.16,z*1.4),.075,k);b.cyl(.17,.2,.34,8,z<0?ORG:w,x*1.55,.05,z*1.4);b.rod(V(x*.42,-.05,z*.5),V(x*.72,-.72,z*.62),.04,k)}
  b.rod(V(.72,-.72,-.95),V(.72,-.72,.95),.05,k).rod(V(-.72,-.72,-.95),V(-.72,-.72,.95),.05,k);
  g.add(b.mesh());
  const gim=new THREE.Group,c=new B;c.box(.46,.4,.42,k,0,-.4,0).cyl(.13,.13,.14,12,'#8fb4ff',0,0,0,{rx:-PI/2});c.g[1].translate(0,-.2,-.2);gim.add(c.mesh());gim.position.set(0,-.12,-.75);g.add(gim);
  const disc=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.2,depthWrite:false,side:THREE.DoubleSide}),rot=[];
  for(const[x,z]of[[1,1],[-1,1],[1,-1],[-1,-1]]){const r=new THREE.Group;r.add(new THREE.Mesh(new THREE.CircleGeometry(.86,24).rotateX(-PI/2),disc));const bl=new B;bl.box(1.68,.03,.1,k);r.add(bl.mesh());r.position.set(x*1.55,.43,z*1.4);g.add(r);rot.push(r)}
  const l=new B;l.box(.1,.1,.1,'#ff2a2a',-1.55,-.03,-1.4).box(.1,.1,.1,'#ff2a2a',1.55,-.03,-1.4).box(.1,.1,.1,'#37ff8b',1.55,-.03,1.4).box(.1,.1,.1,'#37ff8b',-1.55,-.03,1.4);g.add(l.mesh(glow,false));
  g.userData={rot,gim};return g}
const drone=makeDrone();drone.scale.setScalar(1.15);scene.add(drone);

const planeGeo=(()=>{const b=new B,w='#fbf7ff',k='#2a1b52',a=ORG;
  b.add(new THREE.CylinderGeometry(.42,.55,5.2,10).rotateX(PI/2),w,0,0,.1).add(new THREE.SphereGeometry(.55,10,6),w,0,0,-0,{sz:1});b.g.pop();
  b.add(new THREE.SphereGeometry(.42,10,8),k,0,0,-2.5,{sz:2.1}).ball(.3,k,0,-.5,-1.8);
  const wing=(s)=>{const sh=new THREE.Shape([[0,-.75],[5.6,-.15],[5.9,.35],[5.6,.55],[0,.75]].map(p=>new THREE.Vector2(...p)));return new THREE.ExtrudeGeometry(sh,{depth:.12,bevelEnabled:false}).rotateX(PI/2).scale(s,1,1)};
  const tip=x=>abs(x)>4.1?a:w;b.add(wing(1),tip,.2,.42,-.1).add(wing(1),tip,-.2,.30,-.1,{rz:PI});
  b.rod(V(1.2,.3,.4),V(1.2,.3,3.6),.09,k).rod(V(-1.2,.3,.4),V(-1.2,.3,3.6),.09,k);
  b.box(.1,1.5,.9,a,1.2,.3,3.4,{rz:.55}).box(.1,1.5,.9,a,-1.2,.3,3.4,{rz:-.55});b.box(1.9,.08,.2,k,0,0,2.75);return b.geo()})();
const mkPlane=()=>{const m=new THREE.Mesh(planeGeo,vside);m.castShadow=true;return m};
const pawnGeo=col=>{const b=new B;b.cyl(.34,.5,1.5,8,col).ball(.38,'#f0c09a',0,1.85,0).add(new THREE.SphereGeometry(.4,8,5,0,PI*2,0,PI*.5),'#3a2433',0,1.93,.03);return b.geo()};
const PAWN=[COB,MAG,'#f7f2e8',GRN,ORG].map(pawnGeo);
const pawn=(i=0)=>{const m=new THREE.Mesh(PAWN[i%5],vcol);m.castShadow=true;return m};
const sheepGeo=(()=>{const b=new B,w='#fff6ea',k='#3a2a3a';b.ball(.9,w,0,1.15,0,{sz:1.35,sy:.9}).ball(.5,w,0,1.5,-.9).box(.42,.5,.62,k,0,1.25,-1.62);for(const x of[-.4,.4])for(const z of[-.6,.6])b.box(.17,.6,.17,k,x,0,z);return b.geo()})();

/* 0 ─ Kalkış: şehir girişindeki dev harfler */
const letters=new THREE.Group;const letterMat=new THREE.MeshLambertMaterial({color:'#fff7f0',emissive:'#ffd9b0',emissiveIntensity:0,flatShading:true}),letterSide=new THREE.MeshLambertMaterial({color:COB,emissive:COB,emissiveIntensity:0});
function buildLetters(){const mk=(t,s,y,z)=>{const m=new THREE.Mesh(text3D(t,s,2.6,.16),[letterMat,letterSide]);m.position.set(0,y,z);m.castShadow=m.receiveShadow=true;letters.add(m);return m};
  const a=mk('ALİ KAĞAN',8.6,11.6,-3.2),b=mk('YILDIRIM',8.6,.9,1.6);
  const w1=new THREE.Box3().setFromObject(a),w2=new THREE.Box3().setFromObject(b);const f=(w1.max.x-w1.min.x)/(w2.max.x-w2.min.x);b.scale.set(f,1,1);
  const p=new B,W=w1.max.x-w1.min.x+5;p.box(W,1,10,'#c98d72',0,-.1,0).box(W-1,.8,3.8,'#e9b79a',0,10.8,-3.2);for(let i=-3;i<=3;i++)p.box(1.1,10.9,1.1,INK,i*W/7.2,0,-4.2);letters.add(p.mesh());
  letters.rotation.y=-PI/2+.12;letters.position.set(...ST[0].P);scene.add(letters);
  letters.updateMatrixWorld(true);det(letters,box3(-W/2,0,-5,W/2,23,3.4),'Ali Kağan Yıldırım',COB,{st:0,far:210,pri:5});DET.at(-1).st2=12}

/* 1 ─ Diziseti: tepeye kurulmuş televizyon ve sadık izleyicileri */
{const g=stG(1);g.rotation.y=PI+.18;const b=new B,wd='#8f3f2f';
  b.box(28,20,9,wd,0,3,-1).box(25.5,17.4,1,'#f6d9b8',0,4.3,3.6).box(18.6,14.6,.6,INK,-2.4,5.7,4).box(16,13,5,'#6d2c26',0,6,-7);
  for(const x of[-11,11])b.rod(V(x,3.4,0),V(x*1.18,-1,2),.55,'#4b2430');for(const x of[-11,11])b.rod(V(x,3.4,-4),V(x*1.18,-1,-5),.55,'#4b2430');
  b.add(new THREE.CylinderGeometry(1.35,1.35,1,14).rotateX(PI/2),INK,9.7,16.8,4.3).add(new THREE.CylinderGeometry(1.35,1.35,1,14).rotateX(PI/2),INK,9.7,12.8,4.3);b.box(.35,2,.4,YEL,9.7,15.8,4.7,{rz:.5}).box(.35,2,.4,YEL,9.7,11.8,4.7,{rz:-.9});
  for(let i=0;i<5;i++)b.box(3.4,.4,.5,wd,9.7,6.4+i*.95,4.1);
  b.rod(V(0,23,-2),V(-8,34,-3),.2,'#e8e2f2').rod(V(0,23,-2),V(7,33,-3),.2,'#e8e2f2').ball(.6,ORG,-8,34,-3).ball(.6,ORG,7,33,-3);b.cyl(2,2.4,1,10,INK,0,22.8,-2);g.add(b.mesh());
  const W=512,Hc=384;const frames=[(x)=>{x.fillStyle=MAG;x.fillRect(0,0,W,Hc);x.fillStyle='#ffd400';x.beginPath();x.arc(400,90,150,0,7);x.fill();x.fillStyle='#fff';x.font=`900 expanded 82px ${FF}`;x.fillText('dizi',36,230);x.fillText('seti.tv',36,310)},
   (x)=>{x.fillStyle='#2438ff';x.fillRect(0,0,W,Hc);x.fillStyle='#fff';x.font=`800 expanded 50px ${FF}`;x.fillText('Bölüm özeti',36,92);for(let i=0;i<6;i++){x.fillStyle=i?'#aeb8ff':'#ffd400';x.fillRect(36,130+i*36,[430,390,440,360,420,210][i],17)}},
   (x)=>{x.fillStyle='#ffe9d6';x.fillRect(0,0,W,Hc);x.fillStyle='#f79a7b';x.beginPath();x.arc(256,250,120,PI,0);x.fill();x.fillStyle='#7c3d6b';x.beginPath();x.moveTo(0,300);x.lineTo(150,170);x.lineTo(260,270);x.lineTo(370,140);x.lineTo(512,290);x.lineTo(512,384);x.lineTo(0,384);x.fill();x.fillStyle=ORG;x.fillRect(0,296,W,64);x.fillStyle='#fff';x.font=`800 expanded 38px ${FF}`;x.fillText('Dizi haberleri',28,342)}];
  const tex=cvs(W,Hc*3,x=>frames.forEach((f,i)=>{x.save();x.translate(0,i*Hc);x.beginPath();x.rect(0,0,W,Hc);x.clip();f(x);x.restore()}));fontTex.push(tex);
  const sg=new THREE.PlaneGeometry(17.6,13.6,16,12),sp=sg.attributes.position;for(let i=0;i<sp.count;i++)sp.setZ(i,.9-(sp.getX(i)**2/78+sp.getY(i)**2/46)*.8);
  const s=new THREE.Mesh(sg,new THREE.ShaderMaterial({uniforms:{...U,m:{value:tex}},vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`uniform sampler2D m;uniform float uT;varying vec2 v;${GL}void main(){float k=uT/3.4;float ch=mod(floor(k),3.),t=fract(k);vec2 p=v;float gl=smoothstep(.06,.0,t);p.x+=gl*(h21(vec2(floor(p.y*22.),floor(uT*30.)))-.5)*.35;p=clamp(p,.0,1.);
   vec3 c=texture2D(m,vec2(p.x,(p.y+2.-ch)/3.)).rgb;c=mix(c,vec3(h21(floor(v*160.)+uT)),gl*.6);c*=.86+.14*sin(v.y*420.);c*=1.-.35*pow(length(v-.5)*1.35,3.);gl_FragColor=vec4(c*1.12,1.);}`}));
  s.position.set(-2.4,13,4.2);g.add(s);det(g,box3(-14.5,-1,-6,14.5,24,5),'televizyon',MAG,{st:1,far:140,pri:5});
  for(const[x,z,r]of[[-8,17,.2],[-3,20,.05],[3,18,-.1],[7,21,-.25],[11,17,-.5]]){const m=new THREE.Mesh(sheepGeo,vcol);m.castShadow=true;at(m,x,0,z,r,g);m.scale.setScalar(1.15);det(m,box3(-1,0,-2,1,2.1,1.2),'koyun',YEL,{far:62,conf:.8});TICK.push(()=>{if(near(1))m.position.y=max(0,sin(T*3+x*9))**8*.35})}}

/* 2 ─ Kapadokya: peri bacaları ve altı sertifika balonu */
{const cap=ST[2].P,cg=new B;
  const pr=[[0,1.02],[.9,1.02]];cg.add(new THREE.LatheGeometry([[2.7,0],[2.15,2],[1.7,4.6],[1.35,7.4],[1.05,9.6],[.95,10.4]].map(p=>new THREE.Vector2(...p)),9),(x,y)=>y>8?'#f3c9a4':y%3.4<1.5?'#e89c7c':'#efb491').add(new THREE.LatheGeometry([[.95,10.3],[2.05,10.5],[1.9,11.4],[1,13.2],[0,14.2]].map(p=>new THREE.Vector2(...p)),9),'#74414f');
  const n=190,m=new THREE.InstancedMesh(cg.geo(),vside,n);m.castShadow=m.receiveShadow=true;const o=new THREE.Object3D;let k=0,g=0;
  while(k<n&&g++<9000){const a=rnd(PI*2),r=Math.sqrt(rnd())*118,x=cap[0]+cos(a)*r,z=cap[2]+sin(a)*r;if(noise(x*.045,z*.045)<.05||(x>120&&z<250&&z>195))continue;const s=rnd(.55,1.75);o.position.set(x,H(x,z)-1,z);o.rotation.set(rnd(-.05,.05),rnd(6),rnd(-.05,.05));o.scale.set(s*rnd(.8,1.15),s*rnd(.8,1.3),s*rnd(.8,1.15));o.updateMatrix();m.setMatrixAt(k++,o.matrix);if(k%27===5)det(spot(x,H(x,z)-1,z),box3(-2.6*s,0,-2.6*s,2.6*s,14*s,2.6*s),'peri bacası','#ffe3cf',{far:95,conf:.84})}
  m.count=k;scene.add(m);
  const pal=[[COB,'#fff4e6'],['#ffd400','#2d6ad8'],['#7a2be2','#ffd9f0'],[ORG,'#fff4e6'],[MAG,'#ffd400'],['#00a37a','#fff4e6']],pos=[[64,30,-26],[34,51,26],[4,33,-18],[-12,62,28],[-48,41,-22],[-66,57,14]];
  ST[2].rows.forEach((r,i)=>{const b=new B,[c1,c2]=pal[i];const lp=[[0,14.4],[2.4,14],[4.6,12.8],[6.1,10.8],[6.6,8.4],[6.1,5.9],[4.6,3.2],[2.7,1.1],[1.5,0]].reverse().map(p=>new THREE.Vector2(...p));
    b.add(new THREE.LatheGeometry(lp,24),(x,y,z)=>{const s=floor((Math.atan2(z,x)/PI+1)*12+.001);if(y>8.4&&y<10.8)return s%2?'#ffffff':c1;return s%4<2?c1:c2});
    b.box(1.7,1.3,1.7,'#a0603c',0,-3.7,0).box(1.9,.2,1.9,'#5b3040',0,-2.4,0);for(const x of[-.8,.8])for(const z of[-.8,.8])b.rod(V(x,-2.3,z),V(x*1.7,.2,z*1.7),.04,INK);
    b.ball(.3,INK,-.35,-1.9,0).ball(.3,INK,.35,-1.85,.1);const o=b.mesh(vside);const p=pos[i];at(o,cap[0]+p[0],cap[1]+p[1],cap[2]+p[2],i);
    const fl=new THREE.Mesh(new THREE.ConeGeometry(.42,1.8,8),new THREE.MeshBasicMaterial({color:new THREE.Color(3,1.5,.4)}));fl.position.y=-.4;o.add(fl);
    det(o,box3(-5.6,-3.7,-5.6,5.6,14.4,5.6),r[0].replace(', A1’den B1’e',''),i===4?MAG:i%2?ORG:COB,{st:2,far:240,pri:4-i*.01,conf:.93});
    TICK.push(()=>{if(!near(2,1.6))return;o.position.y=cap[1]+p[1]+sin(T*.35+i*2)*2.2;o.position.x=cap[0]+p[0]+sin(T*.13+i)*3;o.rotation.y=i+T*.05;fl.visible=sin(T*.9+i*2.3)>.3;fl.scale.y=.8+random()*.5})})}

/* 3 ─ Aksaray: kampüs ve Eğri Minare */
{const g=stG(3),b=new B,w=new B,st='#f3e3cf',rf='#c9533b';
  w.box(52,11,12,st,0,0,8).box(14,16,13,'#fff3e3',0,0,7.4).box(11,8,24,st,-26,0,-6).box(11,8,24,st,26,0,-6);g.add(w.mesh(winMat));
  b.box(54,.9,14,rf,0,11,8).box(16,1,15,rf,0,16,7.4).box(12.4,.8,25.4,rf,-26,8,-6).box(12.4,.8,25.4,rf,26,8,-6);
  for(let i=-2;i<=2;i++)b.cyl(.55,.65,7.6,8,'#ffffff',i*3,0,-1.4);b.box(15.4,1,4,'#ffffff',0,7.6,-.4);b.box(44,.15,34,'#dcb692',0,0,-14).box(8,.2,40,'#f0d6b8',0,0,-22);
  b.cyl(5,5.6,.9,20,'#ffffff',0,0,-20).cyl(4.4,4.4,1,20,'#6fc6e8',0,.05,-20).cyl(.5,.9,2.8,8,'#ffffff',0,0,-20);
  g.add(b.mesh());
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(13.4,2.6),new THREE.MeshLambertMaterial({map:addTex(cvs(670,130,x=>{x.fillStyle=INK;x.fillRect(0,0,670,130);x.fillStyle='#fff';x.font=`800 expanded 44px ${FF}`;x.textAlign='center';x.fillText('Aksaray Üniversitesi',335,80)}))}));sg.rotation.y=PI;sg.position.set(0,13.2,.85);g.add(sg);
  const mn=new B;mn.box(7,6,7,'#c98a5e').cyl(2.5,3,3,8,'#c98a5e',0,6,0);mn.cyl(1.9,2.3,21,14,(x,y,z)=>{const a=Math.atan2(z,x)*7/PI;return y>8.5&&y<10?'#1f9db0':(floor(a+y*1.4)&1)?'#c6764a':'#dd9566'},0,9,0).cyl(3.1,2,1.4,14,'#e6b48c',0,29.5,0).cyl(3.1,3.1,1,14,'#c98a5e',0,30.9,0).cyl(1.4,1.5,5.4,12,'#dd9566',0,31.5,0).cyl(0,1.9,5,12,'#51577d',0,36.9,0);
  const mi=mn.mesh();mi.rotation.z=.075;mi.position.set(47,0,-6);g.add(mi);det(mi,box3(-3.4,0,-3.4,3.4,42,3.4),'Eğri Minare','#ffe3cf',{far:190,conf:.9,pri:1});
  det(spot(0,0,0,g),box3(-32,0,-18,32,17,14),'Yazılım Mühendisliği',GRN,{st:3,far:190,pri:5});
  const h=new B,rr=['#c9533b','#b3452f','#d96a49'];for(let i=0;i<70;i++){const a=rnd(PI*2),r=rnd(52,92),x=cos(a)*r,z=sin(a)*r;if(z<-34&&abs(x-24)<34||hypot(x-47,z+6)<13)continue;const s=rnd(3.4,5.6),t=rnd(3,6.4),y=H(ST[3].P[0]+x,ST[3].P[2]+z)-ST[3].P[1]-.6,ry=rnd(PI);h.box(s,t,s*1.2,['#fff0dc','#f1d9bd','#e7c7b2'][i%3],x,y,z,{ry}).add(new THREE.ConeGeometry(s*.98,s*.5,4).rotateY(PI/4).translate(0,s*.25,0),rr[i%3],x,y+t,z,{ry,sz:1.2})}g.add(h.mesh());
  for(let i=0;i<9;i++){const p=pawn(i);const a=i*.7,x0=(i%5-2)*4;g.add(p);TICK.push(()=>{if(near(3)){const z=-17+sin(T*.12+a)*16;p.position.set(x0+(x0>=0?5:-5),0,z);p.rotation.y=cos(T*.12+a)>0?PI:0}});if(i<3)det(p,box3(-.6,0,-.6,.6,2.4,.6),'öğrenci',YEL,{far:75,conf:.8})}}

/* 4 ─ MOGA: gerçekten yayaya yol veren araç */
let carO;{const g=stG(4),pts=[[34,-22],[40,4],[26,24],[4,20],[-8,34],[-32,30],[-40,6],[-26,-10],[-30,-32],[-6,-38],[10,-22]].map(p=>V(p[0],0,p[1]));
  const cv=new THREE.CatmullRomCurve3(pts,true),Ln=cv.getLength(),n=240,W=4.6;
  const rib=(w,y,col,t0=0,t1=1,off=0,k=n)=>{const P=[],I=[];for(let i=0;i<=k;i++){const t=mix(t0,t1,i/k)%1,p=cv.getPointAt((t+1)%1),d=cv.getTangentAt((t+1)%1),x=-d.z,z=d.x;P.push(p.x+x*(off-w),y,p.z+z*(off-w),p.x+x*(off+w),y,p.z+z*(off+w));if(i<k){const a=i*2;I.push(a,a+1,a+2,a+1,a+3,a+2)}}const G=new THREE.BufferGeometry;G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setIndex(I);G.computeVertexNormals();return G};
  const road=new THREE.Mesh(rib(W,.12),new THREE.MeshLambertMaterial({color:'#4a4560',side:THREE.DoubleSide}));road.receiveShadow=true;g.add(road);
  const wh=new THREE.MeshLambertMaterial({color:'#fff6ea',side:THREE.DoubleSide});for(const o of[W-.35,-W+.35]){const l=new THREE.Mesh(rib(.14,.2,0,0,1,o),wh);l.receiveShadow=true;g.add(l)}
  const ds=[];for(let i=0;i<48;i++)ds.push(rib(.13,.2,0,i/48,i/48+.01,0,3));g.add(new THREE.Mesh(mergeGeometries(ds),wh));
  const tz=.925,cp=cv.getPointAt(tz),ct=cv.getTangentAt(tz),zb=[];for(let i=-4;i<=4;i++)zb.push(rib(.32,.22,0,tz-.009,tz+.009,i,2));g.add(new THREE.Mesh(mergeGeometries(zb),wh));
  const car=new THREE.Group,b=new B,bw='#f7f4ff';
  const prof=new THREE.Shape();prof.moveTo(-3.1,.45);prof.lineTo(3.2,.4);prof.quadraticCurveTo(3.5,1.05,2.6,1.22);prof.quadraticCurveTo(1.5,2.3,.2,2.36);prof.quadraticCurveTo(-1.8,2.35,-3.2,1.35);prof.closePath();
  b.add(new THREE.ExtrudeGeometry(prof,{depth:2,bevelEnabled:true,bevelSize:.16,bevelThickness:.22,bevelSegments:2,curveSegments:8}).translate(0,0,-1),(x,y)=>y>1.42&&x>-1.7&&x<2.2?'#26305f':y<.75?COB:bw);
  b.box(.12,.22,.5,'#fff4b0',3.35,.8,-.75).box(.12,.22,.5,'#fff4b0',3.35,.8,.75).box(2.6,.1,1.5,COB,-.5,2.42,0).cyl(.34,.4,.3,12,INK,-.1,2.5,0);car.add(b.mesh());
  const lid=new B;lid.cyl(.3,.3,.34,12,INK).box(.1,.2,.5,'#ff6a3d',.27,.07,0);const li=lid.mesh();li.position.set(-.1,2.8,0);car.add(li);
  const wg=(()=>{const q=new B;q.add(new THREE.CylinderGeometry(.62,.62,.4,14).rotateX(PI/2),INK).add(new THREE.CylinderGeometry(.34,.34,.44,6).rotateX(PI/2),'#d9d4ee');return q.geo()})(),ws=[];for(const[x,z]of[[2,1.12],[2,-1.12],[-2,1.12],[-2,-1.12]]){const m=new THREE.Mesh(wg,vcol);m.position.set(x,.62,z);m.castShadow=true;car.add(m);ws.push(m)}
  const bl=new THREE.Mesh(new THREE.BoxGeometry(.1,.24,1.9),new THREE.MeshBasicMaterial({color:'#aa1020'}));bl.position.set(-3.38,1.05,0);car.add(bl);
  g.add(car);car.scale.setScalar(1.6);carO=car;det(car,box3(-3.5,0,-1.4,3.5,3.1,1.4),'MOGA',COB,{st:4,far:130,pri:5,conf:.95});
  const rm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:U,vertexShader:`varying vec2 v;void main(){v=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 v;uniform float uT;void main(){float r=length(v);float a=atan(v.y,v.x);float k=smoothstep(.10,.0,abs(fract(r*.42-uT*.7)-.5)-.02);float sw=pow(.5+.5*cos(a+uT*5.),7.);gl_FragColor=vec4(.10,.18,1.,(k*(.25+.75*sw))*smoothstep(14.,4.,r)*smoothstep(1.8,3.,r)*.95);}`});
  const ring=new THREE.Mesh(new THREE.CircleGeometry(14,48).rotateX(-PI/2),rm);ring.position.y=.3;car.add(ring);
  const nx=-ct.z,nz=ct.x,ped=pawn(1);ped.scale.setScalar(1.35);g.add(ped);det(ped,box3(-.7,0,-.7,.7,2.4,.7),'yaya',MAG,{far:110,conf:.88,pri:3});
  const sig=new B;sig.cyl(.1,.1,3.4,6,'#d9d4ee').add(new THREE.BoxGeometry(1.8,1.8,.12),COB,0,4.1,0,{rz:0}).add(new THREE.ConeGeometry(.62,1.05,3).rotateZ(0),'#fff',0,4.05,.1,{sz:.1});const so=sig.mesh();at(so,cp.x+nx*7,0,cp.z+nz*7,PI/2,g);det(so,box3(-1,3,-.3,1,5.2,.3),'yaya geçidi',YEL,{far:95,conf:.86});
  let s=.62,v=0,pt=0,ps=1,off=-7.6,side=1;
  TICK.push(dt=>{if(!near(4,1.6))return;// yaya kaldırımda bekler (0), geçmek ister (1), yol güvenliyse geçer (2)
    const gap=(tz-.04-s+1)%1*Ln,clear=gap>36&&gap<Ln-20||v<.05&&gap<36;pt+=dt;
    if(ps===0&&pt>5)ps=1;if(ps===1&&clear)ps=2;if(ps===2){off+=side*3.4*dt;if(abs(off)>=7.6){off=7.6*side;side=-side;ps=0;pt=0}}
    ped.position.set(cp.x+nx*off,ps===2?abs(sin(T*9))*.12:0,cp.z+nz*off);
    const yieldTo=ps===2||ps===1&&v*v/24<gap;let want=11;if(yieldTo&&gap<30)want=gap<1.2?0:min(11,Math.sqrt(6.8*max(gap-1,0)));v=v<want?min(want,v+4*dt):max(want,v-14*dt);car.userData={v,on:abs(off)<6,ped};
    s=(s+v*dt/Ln)%1;const p=cv.getPointAt(s),d=cv.getTangentAt((s+.012)%1);car.position.set(p.x-(-d.z)*2.2*-1*-1,.12,p.z-d.x*2.2);car.rotation.y=Math.atan2(-d.z,d.x);ws.forEach(w=>w.rotation.z-=v*dt/1);li.rotation.y=T*14;bl.material.color.set(want<v+.01&&want<10.5?'#ff3030':'#7a1020').multiplyScalar(want<10.5?2.2:1)})}

/* 5 ─ Sera */
{const g=stG(5),b=new B,L=36;for(let i=0;i<=6;i++){const z=-L/2+i*L/6;const pts=[];for(let a=0;a<=12;a++)pts.push(V(cos(a/12*PI)*11,sin(a/12*PI)*10,z));for(let a=0;a<12;a++)b.rod(pts[a],pts[a+1],.16,'#ffffff')}
  for(const a of[0,.25,.5,.75,1])b.rod(V(cos(a*PI)*11,sin(a*PI)*10,-L/2),V(cos(a*PI)*11,sin(a*PI)*10,L/2),.12,'#ffffff');b.box(21.6,.3,L,'#a86b48',0,0,0);
  const rows=[-7.6,-3.8,0,3.8,7.6];for(const x of rows)b.box(2,.6,L-3,'#5d3436',x,.2,0);g.add(b.mesh());
  const gm=new THREE.Mesh(new THREE.CylinderGeometry(11,11,L,24,1,true,-PI/2,PI).rotateX(-PI/2).scale(1,10/11,1),new THREE.MeshLambertMaterial({color:'#cfeeff',transparent:true,opacity:.2,side:THREE.DoubleSide,depthWrite:false}));gm.rotation.z=0;g.add(gm);
  const leaf=new B;for(let i=0;i<7;i++){const a=i*2.4;leaf.add(new THREE.ConeGeometry(.3,1.25,4).translate(0,.62,0),i%2?'#3f9d4b':'#5fbf57',0,.35+i*.16,0,{ry:a,rx:.95-i*.07,sz:.4})}leaf.cyl(.06,.09,1.3,5,'#3b7a3a').ball(.2,ORG,.35,.95,.2).ball(.17,'#ff7b3d',-.3,.7,-.25);
  const wd=new B;for(let i=0;i<9;i++)wd.add(new THREE.ConeGeometry(.17,1.35,3).translate(0,.67,0),i%2?'#8c2f6b':'#b8498a',0,0,0,{ry:i*2.4,rx:.35+(i%3)*.3});
  const P=[],Wd=[];for(const x of rows)for(let i=0;i<17;i++){const z=-15.4+i*1.92;(hash(x*10|0,i+3)<.09?Wd:P).push([x+rnd(-.2,.2),z])}
  const o=new THREE.Object3D,im=(geo,A)=>{const m=new THREE.InstancedMesh(geo,vside,A.length);A.forEach((p,i)=>{o.position.set(p[0],.75,p[1]);o.rotation.set(0,rnd(6),0);o.scale.setScalar(rnd(1,1.35));o.updateMatrix();m.setMatrixAt(i,o.matrix)});m.castShadow=true;g.add(m)};im(leaf.geo(),P);im(wd.geo(),Wd);
  Wd.forEach(p=>det(spot(p[0],.7,p[1],g),box3(-.8,0,-.8,.8,1.9,.8),'zararlı ot',MAG,{far:62,conf:.86,pri:3}));
  det(spot(0,0,0,g),box3(-11.2,0,-L/2,11.2,10.3,L/2),'akıllı sera',GRN,{st:5,far:130,pri:5});
  const cr=new B;cr.box(21,.3,.5,INK,0,8,0).box(1,.8,1,INK,0,7.3,0);const cm=cr.mesh();g.add(cm);const beam=new THREE.Mesh(new THREE.ConeGeometry(3.4,6.4,4,1,true),new THREE.MeshBasicMaterial({color:'#8affc9',transparent:true,opacity:.16,depthWrite:false,side:THREE.DoubleSide}));beam.position.y=4.2;cm.add(beam);
  TICK.push(()=>{if(near(5)){cm.position.z=sin(T*.35)*15;beam.position.x=sin(T*1.1)*7}});
  const sm=new B;sm.box(3,4.2,3,'#fff4e6',16,0,10).box(3.6,.4,3.6,GRN,16,4.2,10).cyl(.1,.1,5,6,INK,16,4.4,10).ball(.45,ORG,16,9.4,10);g.add(sm.mesh())}

/* 6 ─ Asena UAV: Tuz Gölü pisti */
{const g=stG(6),b=new B;b.box(120,.5,13,'#5a4a72',-14,-.9,0);for(let i=0;i<13;i++)b.box(5,.06,.55,'#fff6ea',-70+i*9,-.4,0);for(const z of[-5.8,5.8])b.box(118,.06,.3,'#fff6ea',-14,-.4,z);for(let i=-2;i<=2;i++)b.box(6,.06,.9,'#fff6ea',40,-.4,i*2);g.add(b.mesh());
  const lt=new B;for(let i=0;i<20;i++)for(const z of[-7.4,7.4])lt.ball(.22,i%4?'#ffd9a0':'#ff5a3c',-72+i*6,-.2,z,{det:0});g.add(lt.mesh(glow,false));
  const pk=[[16,16],[4,17],[-8,18]];for(const[x,z]of pk){const p=mkPlane();p.scale.setScalar(1.05);at(p,x,.9,z,.35,g);const l=new B;l.rod(V(0,0,-1.6),V(0,-1.3,-1.8),.08,INK).rod(V(-.4,0,.8),V(-1.1,-1.3,.9),.08,INK).rod(V(.4,0,.8),V(1.1,-1.3,.9),.08,INK);p.add(l.mesh())}
  for(let i=0;i<8;i++){const p=pawn(i===0?4:i%2?0:2);p.scale.setScalar(1.1);at(p,24+(i?i%4*1.6:-3),-.6,20+(i?floor(i/4)*2.2:-1),0,g);if(!i)det(p,box3(-.8,0,-.8,.8,2.5,.8),'kaptan',YEL,{far:75,conf:.97,pri:4});TICK.push(()=>{if(near(6))p.position.y=-.6+max(0,sin(T*4+i*1.3))**6*(i?.5:.1)})}
  const f=new THREE.Group;g.add(f);[[0,0],[-9,7],[9,7],[-18,14],[18,14]].forEach(([x,z],i)=>{const p=mkPlane();p.scale.setScalar(i?1.15:1.4);p.position.set(x,i?1:2,z);f.add(p);const pr=new THREE.Mesh(new THREE.CircleGeometry(.95,18),new THREE.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.35,side:THREE.DoubleSide,depthWrite:false}));pr.position.z=2.9;p.add(pr);det(p,box3(-6,-.8,-3.5,6,1.9,3.9),i?'iha':'Asena UAV',i?'#ffe3cf':ORG,{st:i?-1:6,far:170,pri:i?1:5,conf:.92});TICK.push(()=>{if(near(6,1.5)){p.position.y=(i?1:2)+sin(T*1.1+i*1.7)*.5;p.rotation.z=sin(T*.8+i)*.06}})});
  TICK.push(()=>{if(!near(6,1.6))return;const a=T*.14,r=30;f.position.set(-14+cos(a)*r*1.1,23+sin(a*2)*3,-16+sin(a)*r*.7);f.rotation.set(0,-a-PI,0);f.rotation.z=.2;f.rotation.order='YXZ'});
  // Asena: destandaki dişi kurt
  const w=new B,c1='#6f6390',c2='#cfc4e4',c3='#4b3f6e';
  w.ball(5,'#a87f86',0,-1.2,0,{sx:1.5,sy:.62,sz:.95,det:1}).ball(3,'#96707c',4.6,-1.2,1.4,{sy:.6});
  w.add(new THREE.CylinderGeometry(.95,1.45,5,7).rotateZ(PI/2),c1,.2,5.2,0,{rz:-.1,sz:.8}).ball(1.55,c1,-2,5.4,0,{sz:.85,sy:1.1}).ball(1.25,c2,-2.75,4.9,0,{sz:.75}).ball(1.1,c1,2.5,4.95,0,{sz:.85});
  w.add(new THREE.CylinderGeometry(.75,1.25,2.9,7).translate(0,1.4,0),c1,-2.4,5.8,0,{rz:.5,sz:.85}).ball(.95,c1,-3.9,8.5,0,{sz:.88}).add(new THREE.ConeGeometry(.52,2,5).translate(0,1,0),c2,-4.3,8.7,0,{rz:.92,sz:.8}).ball(.18,INK,-5.85,9.95,0);
  for(const z of[-.45,.45])w.add(new THREE.ConeGeometry(.3,1.15,4).translate(0,.5,0),c3,-3.25,8.9,z,{rz:-.75});
  for(const[x,z,l]of[[-2.3,.55,4],[-1.6,-.55,4],[2.5,.55,3.8],[3.1,-.55,3.8]])w.rod(V(x,5,z),V(x+(x>0?.5:-.05),3,z),.42,c1).rod(V(x+(x>0?.5:-.05),3.2,z),V(x,1.3,z),.26,c3);
  w.add(new THREE.ConeGeometry(.6,3.6,6).translate(0,1.5,0),c3,3.1,5.1,0,{rz:-2.35});
  const wo=w.mesh();wo.scale.setScalar(1.35);at(wo,-6,-1.2,-24,-.25,g);det(wo,box3(-6,0,-2.5,5.5,10.4,2.5),'asena','#ffe3cf',{far:120,conf:.81,pri:2})}

/* 7 ─ Siber Vatan: Sultanhanı bir güvenlik duvarı olarak */
{const g=stG(7),b=new B,a='#e2b67c',c='#c98f5c',d='#f0cf9c';const X=25,Z=19;
  const wall=(x,z,w,l,h=9)=>{b.box(w,h,l,a,x,0,z);const n=max(w,l)/2.2|0;for(let i=0;i<n;i++)b.box(1.1,1,1.1,d,x+(w>l?(i+.5)*w/n-w/2:0),h,z+(w>l?0:(i+.5)*l/n-l/2))};
  wall(-X,-12.5,2,14);wall(-X,12.5,2,14);wall(X,0,2,Z*2);wall(0,-Z,X*2,2);wall(0,Z,X*2,2);
  for(const x of[-X,-8.5,8.5,X])for(const z of[-Z-.4,Z+.4])b.cyl(2.3,2.7,11,8,c,x,0,z).cyl(2.6,2.6,.8,8,d,x,11,z);for(const z of[-13,13])b.cyl(2,2.4,10.5,6,c,-X-.6,0,z);
  const ps=new THREE.Shape([[-6.5,0],[6.5,0],[6.5,17],[-6.5,17]].map(p=>new THREE.Vector2(...p))),h=new THREE.Path;h.moveTo(-3,0);h.lineTo(-3,7);h.quadraticCurveTo(-2.8,10.6,0,12.6);h.quadraticCurveTo(2.8,10.6,3,7);h.lineTo(3,0);h.closePath();ps.holes.push(h);
  b.add(new THREE.ExtrudeGeometry(ps,{depth:4,bevelEnabled:false}).rotateY(-PI/2),(x,y,z)=>d,-X+1,0,0);
  for(const z of[-5.3,5.3])b.box(.5,16.2,1,'#2f8f9d',-X-3.1,0,z);b.box(.5,1,11.6,'#2f8f9d',-X-3.1,15.2,0);for(let i=0;i<5;i++)b.box(.5,.6,6.4-i*1.1,c,-X-3.15,12.2+i*.55,0,{});
  b.box(48,.2,36,'#d9a878',0,0,0);
  b.box(19,8.5,34,c,14.5,0,0);for(let i=-3;i<=3;i++)b.box(19.4,.8,2.6,a,14.5,8.5,i*4.8);b.cyl(4,4,3.4,8,d,14.5,9,0).cyl(0,4.6,5.4,8,'#8c5a4a',14.5,12.4,0);
  for(const x of[-2.4,2.4])for(const z of[-2.4,2.4])b.box(1.4,3.4,1.4,d,-9+x,0,z);b.box(6.4,4.4,6.4,d,-9,3.4,0).cyl(0,4.6,1.6,4,c,-9,7.8,0,{ry:PI/4});
  for(let i=0;i<5;i++)for(const s of[-1,1])b.box(3.6,4.6,.5,c,-19+i*4.6,0,s*13.6);g.add(b.mesh(vside));
  const gate=new THREE.Mesh(new THREE.PlaneGeometry(6,12),new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:U,vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;uniform float uT;void main(){vec2 g=abs(fract(v*vec2(6.,12.))-.5);float l=smoothstep(.42,.5,max(g.x,g.y));float s=smoothstep(.08,.0,abs(v.y-fract(uT*.35)));gl_FragColor=vec4(vec3(.25,.95,1.)*1.6,l*.5+s*.6+.07);}`}));gate.rotation.y=PI/2;gate.position.set(-X-1,6,0);g.add(gate);
  const n=70,pm=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshBasicMaterial(),n),o=new THREE.Object3D,Pk=[];const good=[new THREE.Color(.5,1.5,1.7),new THREE.Color(1.6,1.5,1.2),new THREE.Color(.55,.7,2.2)],bad=new THREE.Color(2.6,.16,.2);
  for(let i=0;i<n;i++){Pk.push({t:i/n,z:rnd(-1,1),y:rnd(),bad:i%6===2,s:rnd(.55,1)});pm.setColorAt(i,Pk[i].bad?bad:good[i%3])}pm.frustumCulled=false;g.add(pm);
  TICK.push(dt=>{const v=near(7,1.5);pm.visible=v;if(!v)return;Pk.forEach((p,i)=>{p.t=(p.t+dt*.075)%1;let x=mix(-88,20,p.t),k=ss(-80,-34,x),z=mix(p.z*17,p.z*1.9,k),y=mix(2+p.y*8,1.5+p.y*4.6,k),s=p.s*ss(-88,-80,x),r=0;if(p.bad&&x>-29.5){const q=clamp((x+29.5)/11);x=-29.5-q*(5+p.y*4);y+=sin(q*PI)*6-q*q*y;z*=1+q*3;s*=1-ss(.6,1,q);r=q*9}else s*=1-ss(-14,-8,x);o.position.set(x,max(y,.4),z);o.rotation.set(r,r*.7,0);o.scale.setScalar(max(s,.001));o.updateMatrix();pm.setMatrixAt(i,o.matrix)});pm.instanceMatrix.needsUpdate=true});
  det(spot(0,0,0,g),box3(-X-3,0,-Z-2,X+2,17.5,Z+2),'güvenlik duvarı',MAG,{st:7,far:170,pri:5});
  const bads=Pk.filter(p=>p.bad).slice(0,4);bads.forEach(p=>{const i=Pk.indexOf(p),s=new THREE.Object3D;g.add(s);TICK.push(()=>{if(pm.visible){pm.getMatrixAt(i,o.matrix);s.position.setFromMatrixPosition(o.matrix);s.visible=p.t>.2&&p.t<.6}});det(s,box3(-.9,-.9,-.9,.9,.9,.9),'zararlı',ORG,{far:120,conf:.9,pri:3})})
  const tr=new B;for(const z of[-3.6,3.6])for(const x of[-31,-37,-43])tr.cyl(.1,.14,3,5,INK,x,0,z).ball(.32,'#ffc070',x,3.1,z,{det:0});g.add(tr.mesh(vcol))}

/* 8 ─ MedVisio: kesitlerden kurulmuş baş */
{const g=stG(8),tab=(a,y)=>{for(let i=1;i<a.length;i++)if(y<=a[i][0]){const k=(y-a[i-1][0])/(a[i][0]-a[i-1][0]);return mix(a[i-1][1],a[i][1],k*k*(3-2*k))}return a.at(-1)[1]};
  const F=[[0,.4],[.1,.26],[.17,.3],[.2,.62],[.235,.74],[.27,.66],[.295,.77],[.314,.68],[.34,.79],[.37,.69],[.45,.68],[.555,.58],[.61,.72],[.72,.72],[.83,.61],[.92,.42],[.97,.25],[1,.08]],K=[[0,.5],[.15,.42],[.27,.46],[.38,.66],[.52,.83],[.68,.88],[.82,.76],[.92,.5],[.97,.3],[1,.08]],Wt=[[0,.52],[.08,.36],[.17,.35],[.24,.41],[.33,.5],[.45,.56],[.6,.6],[.74,.59],[.86,.47],[.94,.3],[1,.08]];
  const n=62,Hh=31,S=14.5,b=new B;for(let i=0;i<n;i++){const y=i/(n-1),f=tab(F,y),k=tab(K,y),w=tab(Wt,y),pt=[];for(let j=0;j<72;j++){const a=j/72*PI*2,s=sin(a),c=cos(a);let r=c>0?f:k;let x=Math.sign(s)*Math.pow(abs(s),.86)*w,z=Math.sign(c)*Math.pow(abs(c),.92)*r;const da=Math.atan2(s,c);
    const nose=y>.385&&y<.6?ss(.385,.415,y)*Math.pow(clamp((.585-y)/.165),.75)*.21:0;z+=nose*Math.exp(-((da/.17)**2));z-=.14*Math.exp(-(((abs(da)-.42)/.22)**2))*Math.exp(-(((y-.545)/.045)**2));z+=.035*Math.exp(-((da/.4)**2))*Math.exp(-(((y-.61)/.03)**2));z-=0;
    x+=Math.sign(s)*.12*Math.exp(-(((abs(da)-1.68)/.17)**2))*ss(.38,.45,y)*ss(.63,.57,y);pt.push(new THREE.Vector2(x*S,-z*S))}
    b.add(new THREE.ExtrudeGeometry(new THREE.Shape(pt),{depth:Hh/n*.62,bevelEnabled:false}).rotateX(-PI/2),i%2?'#fbeee4':'#f1dcd2',0,2.4+y*Hh,0)}
  const hm=patch(new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true}),{emis:`float sd=abs(vW.y-uScan);totalEmissiveRadiance+=vec3(1.1,.45,2.2)*exp(-sd*sd*1.1)+vec3(.25,.1,.5)*smoothstep(6.,0.,uScan-vW.y)*step(vW.y,uScan);`});
  const hd=b.mesh(hm);g.add(hd);g.rotation.y=-1.42;const bs=new B;bs.cyl(11,12.5,1.4,28,'#8f7bb0').cyl(9.6,10,1,28,'#fff4ff',0,1.3,0);g.add(bs.mesh());
  const sc=new THREE.Mesh(new THREE.RingGeometry(13.2,13.7,56).rotateX(-PI/2),new THREE.MeshBasicMaterial({color:new THREE.Color(1.8,.9,3.2),side:THREE.DoubleSide}));g.add(sc);const dk=new THREE.Mesh(new THREE.CircleGeometry(13.2,56).rotateX(-PI/2),new THREE.MeshBasicMaterial({color:'#b98aff',transparent:true,opacity:.13,side:THREE.DoubleSide,depthWrite:false}));sc.add(dk);
  const ps=new B;for(const x of[-13.8,13.8])ps.box(.7,35,.7,INK,x,0,0);const pm=ps.mesh();pm.rotation.y=1.42-.52;g.add(pm);
  TICK.push(()=>{const y=18+15.5*sin(T*.55);sc.position.y=y;U.uScan.value=ST[8].P[1]+y});
  det(g,box3(-9,2.4,-12.5,9,34,14.5),'yüz taraması','#7a2be2',{st:8,far:140,pri:5});
  for(const[x,y,z,w,h,l]of[[-4.9,18.6,8.2,2,1.4,'göz'],[4.9,18.6,8.2,2,1.4,'göz'],[0,12.6,10.3,2.8,1.1,'ağız']])det(spot(x*.8,y+.6,z,g),box3(-w,-h,-.4,w,h,.4),l,'#ffe3cf',{far:75,conf:.89,pri:2})}

/* 9 ─ İş yeri: kapı ve masalar */
{const g=stG(9),b=new B;b.box(46,.8,30,'#d8cdea',0,-.4,0).box(24,.12,24,'#8f7bb0',8,.4,0);b.box(.8,9,30,'#fff4ff',-6,.4,0,{});b.g.pop();
  for(const z of[-9.6,9.6])b.box(.8,6,10.8,'#fff4ff',-7,.4,z);b.box(1.6,8.4,1.4,INK,-7,.4,-3.6).box(1.6,8.4,1.4,INK,-7,.4,3.6).box(1.6,1.5,8.6,INK,-7,8.2,0).box(1,.8,1.1,'#fff',-8,8.5,0);b.box(24,3,.6,'#fff4ff',8,.4,-14.4);
  const dk=[];for(let i=0;i<3;i++)for(let j=0;j<2;j++){const x=2+i*7,z=j?6.5:-6.5;dk.push([x,z]);b.box(4.4,.25,2.4,'#f0b48c',x,2,z).box(.2,1.7,2,INK,x-2,.4,z).box(.2,1.7,2,INK,x+2,.4,z).box(2.4,1.5,.15,INK,x,2.5,z-.6)}g.add(b.mesh());
  const sr=new B;for(const[x,z]of dk)sr.box(2.1,1.2,.05,'#9fd4ff',x,2.65,z-.48);g.add(sr.mesh(glow,false));
  const doorM=new THREE.MeshBasicMaterial({color:'#6fe0ff',transparent:true,opacity:.42,depthWrite:false}),D=[-1,1].map(s=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.25,7.6,2.9),doorM);m.position.set(-7,4.2,s*1.45);g.add(m);return m});
  const bars=dk.map(([x,z],i)=>{const p=pawn(i);at(p,x,.5,z+2,PI,g);const m=new THREE.Mesh(new THREE.BoxGeometry(1.1,1,1.1).translate(0,.5,0),new THREE.MeshBasicMaterial({color:new THREE.Color(GRN)}));m.position.set(x,5,z);g.add(m);if(i<4)det(p,box3(-.7,0,-.7,.7,2.4,.7),'çalışan','#ffe3cf',{far:85,conf:.87,pri:1});return m});
  const cg=new THREE.Color('#19e09a').multiplyScalar(1.3),cw=new THREE.Color(YEL).multiplyScalar(1.3);
  const wk=[0,1,2,3].map(i=>{const p=pawn(i+1);p.scale.setScalar(1.2);g.add(p);if(i<3)det(p,box3(-.7,0,-.7,.7,2.4,.7),'kimlik doğrulandı',GRN,{far:85,conf:.96,pri:3});p.userData.d=DET.at(-1);return p});
  TICK.push(dt=>{if(!near(9))return;let op=0;wk.forEach((p,i)=>{const t=(T*.075+i/4)%1,x=mix(-22,14,t);op=max(op,ss(4.5,1.5,abs(x+7)));p.position.set(x,.4+abs(sin(T*7+i))*.12,0);p.rotation.y=-PI/2;const s=ss(0,.05,t)*ss(1,.94,t);p.scale.setScalar(1.2*max(s,.01));if(i<3)DET.find(d=>d.o===p).hide=abs(x+7)>5});D.forEach((m,i)=>m.position.z=(i?1:-1)*(1.45+op*2.6));
    bars.forEach((m,i)=>{const v=.5+.35*sin(T*.5+i*1.9)+.15*sin(T*1.7+i);m.scale.y=.6+v*4;m.material.color.copy(v>.4?cg:cw)})});
  det(spot(0,0,0,g),box3(-9,0,-15,21,9.8,14),'iş yeri',COB,{st:9,far:130,pri:5})}

/* 10 ─ Tarayıcıda çalışan gerçek genetik algoritma (elitizmli) */
const GA={gen:0,fit:0};{const g=stG(10);const tgt=[];
  for(let i=0;i<30;i++){const t=i/30*4;let x,y;const w=11,h=7.2;const k=(t%1)*2-1;if(t<1){x=k*w;y=h}else if(t<2){x=w;y=-k*h}else if(t<3){x=-k*w;y=-h}else{x=-w;y=k*h}const cx=clamp(x,-w+2.2,w-2.2),cy=clamp(y,-h+2.2,h-2.2),d=hypot(x-cx,y-cy);if(d>2.2){x=cx+(x-cx)/d*2.2;y=cy+(y-cy)/d*2.2}tgt.push(x,y)}
  for(let c=0;c<5;c++){const n=5-c;for(let j=0;j<n;j++)tgt.push(-3.2+c*1.75,(j-(n-1)/2)*1.75)}
  const G=tgt.length,nb=G/2,PN=46,EL=3,rn=()=>{let s=0;for(let i=0;i<4;i++)s+=random();return s-2};let pop,hold=0;
  const err=a=>{let e=0;for(let i=0;i<G;i+=2)e+=hypot(a[i]-tgt[i],a[i+1]-tgt[i+1]);return e/nb};
  const init=()=>{pop=Array.from({length:PN},()=>{const a=new Float32Array(G);for(let i=0;i<G;i+=2){a[i]=(random()*2-1)*15;a[i+1]=(random()*2-1)*10}return{a,e:err(a)}}).sort((a,b)=>a.e-b.e);GA.gen=0};init();const e0=pop[0].e;
  const step=()=>{const nx=pop.slice(0,EL),pick=()=>pop[min(floor(random()*PN),floor(random()*PN),floor(random()*PN))].a,sg=max(.12,pop[0].e*.55);while(nx.length<PN){const p=pick(),q=pick(),a=new Float32Array(G);for(let i=0;i<G;i+=2){const s=random()<.5?p:q;a[i]=s[i];a[i+1]=s[i+1];if(random()<.028){a[i]+=rn()*sg*1.6;a[i+1]+=rn()*sg*1.6}}nx.push({a,e:err(a)})}pop=nx.sort((a,b)=>a.e-b.e);GA.gen++;GA.fit=clamp(1-pop[0].e/e0)};
  GA.step=step;GA.init=init;
  const m=new THREE.InstancedMesh(new THREE.BoxGeometry(1.25,1.25,1.25),patch(new THREE.MeshLambertMaterial(),{emis:'totalEmissiveRadiance+=diffuseColor.rgb*.75*uNight;'}),nb),o=new THREE.Object3D,cur=Array.from({length:nb},()=>[0,0,0]);const c1=new THREE.Color('#ff4a1c'),c2=new THREE.Color('#fff3e6');for(let i=0;i<nb;i++)m.setColorAt(i,i<30?c1:c2);m.castShadow=true;m.frustumCulled=false;m.position.y=15;g.add(m);
  const mini=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshBasicMaterial(),nb*8);for(let i=0;i<nb*8;i++)mini.setColorAt(i,i%nb<30?new THREE.Color('#c86a78'):new THREE.Color('#d9cbe8'));mini.frustumCulled=false;g.add(mini);
  const b=new B;b.box(32,1,8,'#6b5a92',0,-.2,0).box(22,3.4,1.2,INK,0,.8,2.4);g.add(b.mesh());
  const tx=cvs(660,102,x=>{x.fillStyle=INK;x.fillRect(0,0,660,102);x.fillStyle='#fff';x.font=`800 expanded 34px ${FF}`;x.fillText(`Nesil ${GA.gen}`,28,63);x.textAlign='right';x.fillStyle=YEL;x.fillText(`Uygunluk %${Math.round(GA.fit*100)}`,632,63);x.textAlign='left'});const s=new THREE.Mesh(new THREE.PlaneGeometry(22,3.4),new THREE.MeshBasicMaterial({map:tx}));s.position.set(0,2.5,3.05);g.add(s);
  let ac=0,rt=0;const best=spot(0,15,0,g);det(best,box3(-12.4,-8.6,-1,12.4,8.6,1),'en iyi birey',ORG,{st:10,far:130,pri:5});DET.at(-1).confF=()=>GA.fit;
  TICK.push(dt=>{const v=near(10);m.visible=mini.visible=v;if(!v)return;ac+=dt;while(ac>.045){ac-=.045;if(GA.fit<.975)step();else if((hold+=.045)>6){hold=0;GA.fit=0;init()}}
    const a=pop[0].a;for(let i=0;i<nb;i++){const c=cur[i];c[0]=damp(c[0],a[i*2],7,dt);c[1]=damp(c[1],a[i*2+1],7,dt);o.position.set(c[0],c[1],0);const e=hypot(c[0]-tgt[i*2],c[1]-tgt[i*2+1]);o.rotation.set(e*.4,e*.5,0);o.scale.setScalar(1);o.updateMatrix();m.setMatrixAt(i,o.matrix)}m.instanceMatrix.needsUpdate=true;
    if((rt+=dt)>.2){rt=0;tx.redraw();for(let k=0;k<8;k++){const q=pop[4+k*5].a,sx=(k%4-1.5)*8.4,sy=k<4?28.4:33.6;for(let i=0;i<nb;i++){o.position.set(sx+q[i*2]*.27,sy+q[i*2+1]*.27,-3);o.rotation.set(0,0,0);o.scale.setScalar(.3);o.updateMatrix();mini.setMatrixAt(k*nb+i,o.matrix)}}mini.instanceMatrix.needsUpdate=true}})}

/* 11 ─ KCETAŞ: enerji hattı ve gece Kayseri */
{const g=stG(11),line=[[-14,2],[18,-8],[54,-6],[92,4],[130,22]].map(([x,z])=>V(x,H(ST[11].P[0]+x,ST[11].P[2]+z)-ST[11].P[1],z)),b=new B,k='#b9aed6',h=30,arms=[[-6.4,20],[6.4,20],[-5,25.5],[5,25.5]];
  const dir=V(1,0,0),ry=[0,-.1,.08,.35,.45];
  line.forEach((p,i)=>{const T0=[];const loc=(x,y,z)=>{const c=cos(ry[i]),s=sin(ry[i]);return V(p.x+z*c+x*s*0-x*s,p.y+y,p.z+x*c+z*s)};const w=y=>y<18?mix(3.2,1,y/18):mix(1,.35,(y-18)/12);
    for(const sx of[-1,1])for(const sz of[-1,1])for(const[a,c]of[[0,18],[18,h]])b.rod(loc(sx*w(a),a-1,sz*w(a)),loc(sx*w(c),c,sz*w(c)),.16,k);
    for(const[a,c]of[[0,6],[6,11],[11,15],[15,18],[18,22],[22,26],[26,30]])for(const s of[-1,1]){b.rod(loc(-w(a),a,s*w(a)),loc(w(c),c,s*w(c)),.09,k).rod(loc(w(a),a,s*w(a)),loc(-w(c),c,s*w(c)),.09,k).rod(loc(s*w(a),a,-w(a)),loc(s*w(c),c,w(c)),.09,k).rod(loc(s*w(a),a,w(a)),loc(s*w(c),c,-w(c)),.09,k)}
    for(const[x,y]of arms)b.rod(loc(Math.sign(x)*.8,y+1.6,0),loc(x,y,0),.13,k).rod(loc(Math.sign(x)*.8,y,0),loc(x,y,0),.13,k).rod(loc(x,y,0),loc(x,y-1.5,0),.16,'#7fd0d8');p.arm=arms.map(([x,y])=>loc(x,y-1.5,0))});g.add(b.mesh());
  const cols=['#38d6ff','#ff4fa0','#ffd23a','#52f0a0'];arms.forEach((_,a)=>{const pts=[];const A=line.map(p=>p.arm[a]);A.unshift(V(A[0].x-60,A[0].y+4,A[0].z+14));for(let i=0;i<A.length-1;i++)for(let j=0;j<16;j++){const t=j/16,p=A[i].clone().lerp(A[i+1],t);p.y-=4*t*(1-t)*4.4;pts.push(p)}pts.push(A.at(-1));
    const tb=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),200,.13,5),new THREE.ShaderMaterial({uniforms:{...U,c:{value:new THREE.Color(cols[a])},o:{value:a*.27}},vertexShader:`varying float s;void main(){s=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying float s;uniform float uT,o,uNight;uniform vec3 c;void main(){float k=fract(s*7.-uT*(.55+o*.4)+o);float p=smoothstep(.72,.98,k)*smoothstep(1.,.985,k);gl_FragColor=vec4(mix(vec3(.10,.07,.2),c*.35,.6*uNight)+c*p*3.2,1.);}`}));g.add(tb)});
  const pk=new B;pk.box(12,.4,16,'#8f86ad',-16,0,18).box(3,5.4,2.2,INK,-20,.3,14).box(3,5.4,2.2,INK,-16.6,.3,14).box(3,5.4,2.2,INK,-13.2,.3,14).box(4,3.4,3.4,'#9fb2c8',-18,.3,21).box(4,3.4,3.4,'#9fb2c8',-13,.3,21);for(const x of[-19.2,-18,-16.8,-14.2,-13,-11.8])pk.cyl(.2,.3,1.4,6,'#c98a5e',x,3.6,21);g.add(pk.mesh());
  const ld=[];for(let r=0;r<3;r++)for(let i=0;i<7;i++)for(let j=0;j<3;j++)ld.push([-20.9+r*3.4+j*.85,.9+i*.66,15.12]);const li=new THREE.InstancedMesh(new THREE.BoxGeometry(.42,.24,.06),new THREE.MeshBasicMaterial(),ld.length),o=new THREE.Object3D;ld.forEach((p,i)=>{o.position.set(...p);o.updateMatrix();li.setMatrixAt(i,o.matrix);li.setColorAt(i,_c.set(cols[i%4]))});g.add(li);let lt=0;
  TICK.push(dt=>{if(near(11)&&(lt+=dt)>.12){lt=0;for(let i=0;i<ld.length;i++)if(random()<.25)li.setColorAt(i,_c.set(cols[i%4]).multiplyScalar(random()<.5?.15:2));li.instanceColor.needsUpdate=true}});
  det(spot(-16,0,17.5,g),box3(-6,0,-5,6,6.2,6),'ağ kabini',COB,{far:100,conf:.9,pri:2});
  line.slice(0,3).forEach((p,i)=>det(spot(p.x,p.y,p.z,g),box3(-3.4,0,-6.6,3.4,30,6.6),i?'direk':'KCETAŞ hattı',i?'#ffe3cf':GRN,{st:i?-1:11,far:150,pri:i?1:5,conf:.94}));
  const c=new B;for(let i=0;i<150;i++){const a=rnd(PI*2),r=Math.sqrt(rnd())*78,x=505+cos(a)*r,z=-195+sin(a)*r*.95,s=rnd(4,7.5),t=rnd(5,12)+max(0,30-r)*rnd(.2,.9);if(hypot(x-460,z+218)<14)continue;c.box(s,t,s*rnd(.8,1.3),['#e7cdbf','#f3e3d3','#c9b3c4','#dcb7a4'][i%4],x,H(x,z)-1.5,z,{ry:floor(rnd(4))*.4})}scene.add(c.mesh(winMat))}

/* 12 ─ İniş */
{const g=stG(12);const pad=new THREE.Mesh(new THREE.CylinderGeometry(8,8.8,.8,40),[new THREE.MeshLambertMaterial({color:'#8f7bb0'}),new THREE.MeshLambertMaterial({map:addTex(cvs(512,512,x=>{x.fillStyle=INK;x.fillRect(0,0,512,512);x.strokeStyle='#fff';x.lineWidth=20;x.beginPath();x.arc(256,256,214,0,7);x.stroke();x.fillStyle='#fff';x.font=`900 expanded 270px ${FF}`;x.textAlign='center';x.fillText('K',256,352)}))}),vcol]);pad.rotation.y=-.42;pad.position.y=.3;pad.receiveShadow=true;g.add(pad);
  const l=new B;for(let i=0;i<16;i++){const a=i/16*PI*2;l.ball(.28,i%2?'#ffd23a':'#7fd4ff',cos(a)*8.6,.8,sin(a)*8.6,{det:0})}g.add(l.mesh(glow,false));
  const b=new B;b.cyl(.4,.5,17,8,'#b9aed6',22,0,-27).cyl(.4,.5,17,8,'#b9aed6',15,0,-5.5).rod(V(22,16.4,-27),V(15,16.4,-5.5),.3,'#b9aed6').rod(V(22,14,-27),V(15,14,-5.5),.3,'#b9aed6');g.add(b.mesh());
  const sign=(t,s,c,z0,z1)=>{const tx=addTex(cvs(560,360,x=>{x.fillStyle=c;x.fillRect(0,0,560,360);x.strokeStyle='#fff';x.lineWidth=9;x.strokeRect(14,14,532,332);x.fillStyle='#fff';x.font=`800 expanded 46px ${FF}`;x.fillText(t,42,86);x.font=`600 38px ${FF}`;s.forEach((q,i)=>{x.fillText(q,42,152+i*52)})}));const m=new THREE.Mesh(new THREE.BoxGeometry(9.8,6.3,.4),[0,1,2,3,4,5].map(i=>i===4?new THREE.MeshBasicMaterial({map:tx}):new THREE.MeshLambertMaterial({color:'#8f86ad'})));const k=(z0+z1)/2;m.position.set(mix(22,15,k)-.95,14.6,mix(-27,-5.5,k));m.rotation.y=-PI/2-.315;g.add(m);return m};
  sign('Diller',['Python','.NET, C#','Flask','HTML/CSS/JS'],'#0b5d3f',0,.5);sign('Alanlar',['Siber güvenlik','Makine öğrenmesi','YOLO, LLM','n8n'],'#1236c4',.5,1);
  det(g,box3(13,11,-28,23,18,-4.6),'yetenekler',YEL,{far:120,conf:.95,pri:3})}

/* Bitki örtüsü, sürü, bulutlar */
{const o=new THREE.Object3D,sight=ST.map(s=>{const lx=s.P[0]+s.l[0],lz=s.P[2]+s.l[2],k=2.25;return[lx,lz,(s.c[0]-s.l[0])*k,(s.c[2]-s.l[2])*k]}),open=(x,z)=>sight.every(([a,b,dx,dz])=>{const t=clamp(((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz),0,1.04);return hypot(x-a-dx*t,z-b-dz*t)>13}),clear=(x,z,m=1)=>open(x,z)&&FLAT.every(([a,b,r])=>hypot(x-a,z-b)>r*m)&&hypot(x-LAKE[0],z-LAKE[1])>160&&hypot(x-50,z-265)>135;
  const pop=new B;pop.cyl(.2,.3,2,5,'#6b4436').add(new THREE.LatheGeometry([[0,0],[1.1,1.4],[1.25,4],[.8,7.6],[0,10.4]].map(p=>new THREE.Vector2(...p)),6),(x,y)=>x+y*.1>.5?'#8a9a3a':'#6d8433',0,1.2,0);
  const rd=new B;rd.cyl(.25,.35,1.6,5,'#6b4436').ball(1.9,'#7f8f38',0,3,0,{sy:.9}).ball(1.3,'#94a144',1,3.6,.5);
  const put=(geo,n,f)=>{const m=new THREE.InstancedMesh(geo,vcol,n);m.castShadow=m.receiveShadow=true;let k=0,q=0;while(k<n&&q++<n*20){const p=f();if(!p)continue;o.position.set(p[0],H(p[0],p[1])-.4,p[1]);o.rotation.set(0,rnd(6),0);const s=rnd(.7,1.35);o.scale.set(s,s*rnd(.85,1.2),s);o.updateMatrix();m.setMatrixAt(k++,o.matrix)}m.count=k;scene.add(m)};
  put(pop.geo(),900,()=>{const x=rnd(-620,560),z=rnd(-430,440);return noise(x*.02+9,z*.02)>.32&&H(x,z)<34&&clear(x,z,1.02)&&[x,z]});
  put(rd.geo(),620,()=>{const x=rnd(-640,560),z=rnd(-450,450);return noise(x*.016,z*.016+4)>.12&&H(x,z)<38&&clear(x,z,1.05)&&[x,z]});
  put(pop.geo(),46,()=>{const a=rnd(PI*2),r=rnd(40,60);const x=-190+cos(a)*r,z=250+sin(a)*r;return z>262&&[x,z]});
  put(rd.geo(),26,()=>{const x=-330+rnd(-14,16),z=175+rnd(-14,8);return hypot(x+330,z-175)<13&&[x,z]});
  const sh=[];for(const[cx,cz]of[[212,150],[-300,60],[-90,-255],[150,205]])for(let i=0;i<9;i++)sh.push([cx+rnd(-11,11),cz+rnd(-11,11)]);const sm=new THREE.InstancedMesh(sheepGeo,vcol,sh.length);sm.castShadow=true;sh.forEach(([x,z],i)=>{const y=H(x,z)-.1;o.position.set(x,y,z);o.rotation.set(0,rnd(6),0);o.scale.setScalar(1.2);o.updateMatrix();sm.setMatrixAt(i,o.matrix);if(i%3===0)det(spot(x,y,z),box3(-1.6,0,-1.6,1.6,2.4,1.6),'koyun',YEL,{far:95,conf:.86})});scene.add(sm);
  const cl=new B;for(const[x,y,z,r]of[[0,0,0,7],[7,-1,1,5.4],[-7.5,-1.4,0,5],[13,-2.4,0,3.4],[-13,-2.6,1,3.2],[2,3,-1,5]])cl.ball(r,'#ffffff',x,y,z,{sy:.72,det:2});const cm=new THREE.MeshLambertMaterial({vertexColors:true,transparent:true,opacity:.94});
  for(let i=0;i<16;i++){const m=cl.mesh(cm,false);const a=i/16*PI*2,r=rnd(170,560);m.position.set(cos(a)*r*1.05,rnd(92,150),sin(a)*r*.8);m.rotation.y=rnd(6);m.scale.setScalar(rnd(.8,1.9));scene.add(m);const x0=m.position.x;TICK.push(()=>{m.position.x=x0+((T*1.2+i*50)%160)-80});
    det(m,box3(-15,-6,-6,16,7,6),i%2?'koyun':'bulut',i%2?YEL:'#ffe3cf',{far:340,conf:i%2?.41:.78,cap:.8})}}

/* ───────────── Zaman ve ışık ───────────── */
const C=x=>new THREE.Color(x);
const ENV=Object.fromEntries(Object.entries({
 dawn:['#6f8fd6','#ffc6a0','#ffc79a',3.5,'#b9b7ff','#c98a78',2.5,0],
 morning:['#4f9be6','#ffe0bf','#ffe0b5',3.7,'#bcd3ff','#d6a184',2.5,0],
 morning2:['#3f8fe2','#ffe9d2','#ffe9c9',3.8,'#c4dbff','#e0a98c',2.5,0],
 noon:['#2b7fdc','#d9eefa','#fff4dc',3.9,'#c4e0ff','#d8b48a',2.6,0],
 after:['#3f86d8','#ffe6bd','#ffe3ad',3.8,'#c2d6ff','#dca57a',2.5,0],
 sunset:['#5b4bb5','#ff9a68','#ff9d62',3.3,'#c0a0f0','#e08a78',2.7,.12],
 late:['#43398f','#ff7a72','#ff9a70',2.6,'#a690ee','#c07488',2.6,.35],
 dusk:['#2c2a78','#d8639a','#ffa6b4',1.9,'#9a8df0','#a46a9c',2.6,.6],
 dusk2:['#1f2168','#9a55a8','#c9b2ff',1.6,'#8d88ee','#7d5a98',2.5,.8],
 night:['#0f1548','#4a479c','#aebcff',1.5,'#7f86ea','#5b4a88',2.4,1],
 predawn:['#1a2468','#e08a9a','#b9c2ff',1.5,'#8f90ee','#7a5a90',2.4,.85],
}).map(([k,v])=>[k,{top:C(v[0]),hor:C(v[1]),sun:C(v[2]),si:v[3],hs:C(v[4]),hg:C(v[5]),hi:v[6],n:v[7]}]));
ST.forEach(s=>{const d=V(...s.l).sub(V(...s.c));const a=Math.atan2(d.z,d.x)+s.sun[0]*PI/180,e=s.sun[1]*PI/180;s.sd=V(cos(a)*cos(e),sin(e),sin(a)*cos(e))});
const sunD=V(0,1,0);
function light(x,focus){const i=min(floor(x),N-2),f=ss(.1,.9,x-i),a=ENV[ST[i].env],b=ENV[ST[i+1].env];
  U.uTop.value.lerpColors(a.top,b.top,f);U.uHor.value.lerpColors(a.hor,b.hor,f);U.uSunC.value.lerpColors(a.sun,b.sun,f);sunD.copy(ST[i].sd).lerp(ST[i+1].sd,f);if(sunD.y<.14)sunD.y=.14;sunD.normalize();U.uSunD.value.copy(sunD);
  const n=mix(a.n,b.n,f);U.uNight.value=n;scene.fog.color.copy(U.uHor.value);sun.color.copy(U.uSunC.value);sun.intensity=mix(a.si,b.si,f);hemi.color.lerpColors(a.hs,b.hs,f);hemi.groundColor.lerpColors(a.hg,b.hg,f);hemi.intensity=mix(a.hi,b.hi,f);
  glow.color.setScalar(.8+n*2);letterMat.emissiveIntensity=n*.75;letterSide.emissiveIntensity=n*1.1;
  const s=190/2048*8;sun.target.position.set(Math.round(focus.x/s)*s,Math.round(focus.y/s)*s,Math.round(focus.z/s)*s);sun.position.copy(sun.target.position).addScaledVector(sunD,260)}

/* ───────────── Rota ───────────── */
let W=1,Hh=1,DPR=1,wide=true,camCurve,lookCurve;
function buildRoute(){const asp=W/Hh,k=clamp(1.42/asp,.92,2.15);const P=[],L=[];
  ST.forEach((s,i)=>{const p=V(...s.P),l=p.clone().add(V(...s.l));if(asp<1&&i===N-1)l.add(V(19,1,19));const kk=i===0?clamp(1.62/asp,1,2.5):i===N-1&&asp<1?2.55:k;const c=l.clone().add(V(...s.c).sub(V(...s.l)).multiplyScalar(kk));c.y=max(c.y,H(c.x,c.z)+3.5);P.push(c);L.push(l)});
  const PP=[],LL=[];for(let i=0;i<N;i++){PP.push(P[i]);LL.push(L[i]);if(i<N-1){const m=P[i].clone().lerp(P[i+1],.5);const d=V(P[i+1].x-P[i].x,0,P[i+1].z-P[i].z);m.y=max(m.y+14,H(m.x,m.z)+18);const a=L[i].clone().lerp(L[i+1],.62);const f=m.clone().addScaledVector(d.normalize(),70);f.y=m.y-10;PP.push(m);LL.push(a.lerp(f,.55))}}
  camCurve=new THREE.CatmullRomCurve3(PP,false,'centripetal');lookCurve=new THREE.CatmullRomCurve3(LL,false,'centripetal')}
const route=(x,cp,lp)=>{const i=min(floor(x),N-2),f=x-i,e=mix(f,f*f*(3-2*f),.75),t=clamp((i+e)/(N-1));camCurve.getPoint(t,cp);lookCurve.getPoint(t,lp);const g=H(cp.x,cp.z)+3;if(cp.y<g)cp.y=g};

/* ───────────── Son işlem: kamera görüşleri ───────────── */
let rt,b1,b2;const quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2)),qs=new THREE.Scene,qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1);quad.frustumCulled=false;qs.add(quad);
const VS='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
const brt=new THREE.ShaderMaterial({vertexShader:VS,depthTest:false,uniforms:{t:{value:null}},fragmentShader:'varying vec2 v;uniform sampler2D t;void main(){vec3 c=min(texture2D(t,v).rgb,vec3(6.));float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.15,2.,l),1.);}'});
const blr=new THREE.ShaderMaterial({vertexShader:VS,depthTest:false,uniforms:{t:{value:null},d:{value:new THREE.Vector2}},fragmentShader:'varying vec2 v;uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.2;for(int i=1;i<7;i++){float f=float(i);float w=exp(-f*f*.09)*.135;c+=(texture2D(t,v+d*f*1.5).rgb+texture2D(t,v-d*f*1.5).rgb)*w;}gl_FragColor=vec4(c,1.);}'});
const fin=new THREE.ShaderMaterial({vertexShader:VS,depthTest:false,uniforms:{t:{value:null},dp:{value:null},bl:{value:null},px:{value:new THREE.Vector2},mode:{value:0},prev:{value:0},wipe:{value:1},fade:{value:0}},fragmentShader:`varying vec2 v;uniform sampler2D t,dp,bl;uniform vec2 px;uniform float mode,prev,wipe,fade;
 float ld(vec2 p){float z=texture2D(dp,p).r*2.-1.;return 2.*.5*2600./(2600.5-z*2599.5);}float lum(vec2 p){return dot(min(texture2D(t,p).rgb,1.),vec3(.3,.59,.11));}
 vec3 gam(vec3 c){return mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));}
 vec3 iron(float x){return clamp(vec3(x*3.-.35,x*3.-1.35,x<.35?.25+x*1.6:x<.8?max(0.,1.3-x*2.4):(x-.8)*5.),0.,1.);}
 vec3 turbo(float x){return clamp(vec3(1.5-abs(4.*x-3.),1.5-abs(4.*x-2.),1.5-abs(4.*x-1.)),0.,1.);}
 vec3 look(float m){vec3 c=texture2D(t,v).rgb;if(m<.5){c+=texture2D(bl,v).rgb*.8;vec3 h=.62+.38*tanh((c-.62)/.38);c=mix(c,h,step(.62,c));c=gam(c);vec2 q=v-.5;c*=1.-dot(q,q)*.28;return c;}
  if(m<1.5){float d=ld(v),e=0.,l=0.;vec2 o=px*1.2;float a=ld(v+vec2(o.x,0)),b=ld(v-vec2(o.x,0)),f=ld(v+vec2(0,o.y)),g=ld(v-vec2(0,o.y));e=abs(a+b-2.*d)+abs(f+g-2.*d);e=smoothstep(.012,.05,e/d);l=abs(lum(v+vec2(o.x,0))-lum(v-vec2(o.x,0)))+abs(lum(v+vec2(0,o.y))-lum(v-vec2(0,o.y)));l=smoothstep(.06,.22,l);float k=max(e,l*.75);return mix(vec3(.09,.13,.62),vec3(1.,.97,.92),k);}
  if(m<2.5){float l=lum(v);float d=ld(v);float w=smoothstep(.0,.5,c.r-c.b);float x=clamp(l*.46+w*.3+min(max(max(c.r,c.g),c.b)-1.,1.)*.3,0.,1.);x=mix(x,.16,smoothstep(60.,1400.,d)*.75);return iron(.1+x*.9);}
  float d=ld(v);return turbo(clamp(1.-log(d/6.)/log(120.),.02,.98));}
 void main(){vec3 c=v.x<wipe?look(mode):look(prev);float s=smoothstep(2.5*px.x,0.,abs(v.x-wipe))*step(wipe,.999);c=mix(c,vec3(1.),s);gl_FragColor=vec4(mix(c,vec3(.953,.725,.6),fade),1.);}`});
const pass=(m,to)=>{quad.material=m;R.setRenderTarget(to);R.render(qs,qc)};

/* ───────────── Arayüz (o da WebGL) ───────────── */
const hud=new THREE.Scene,hc=new THREE.OrthographicCamera(0,1,0,1,-10,10),PG=new THREE.PlaneGeometry(1,1).translate(.5,.5,0);
{const uv=PG.attributes.uv;for(let i=0;i<uv.count;i++)uv.setY(i,1-uv.getY(i))}
const hm=(o={})=>new THREE.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,side:THREE.DoubleSide,uniforms:{m:{value:o.map||null},c:{value:new THREE.Color().setStyle(o.col||'#fff',THREE.LinearSRGBColorSpace)},a:{value:1},r:{value:1},ht:{value:o.map?1:0}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform sampler2D m;uniform vec3 c;uniform float a,r,ht;void main(){if(v.x>r)discard;vec4 k=ht>.5?texture2D(m,v):vec4(c,1.);gl_FragColor=vec4(k.rgb,k.a*a);}'});
const hq=(mat,z)=>{const m=new THREE.Mesh(PG,mat);m.renderOrder=z;m.frustumCulled=false;hud.add(m);return m};
const place=(m,x,y,w,h)=>{m.position.set(x,y,0);m.scale.set(w,h,1)};
function hcv(w,h,f){const c=document.createElement('canvas');c.width=Math.ceil(w*DPR);c.height=Math.ceil(h*DPR);const x=c.getContext('2d');x.scale(DPR,DPR);f(x);const t=new THREE.CanvasTexture(c);t.flipY=true;t.colorSpace=THREE.NoColorSpace;t.generateMipmaps=false;t.minFilter=THREE.LinearFilter;t.premultiplyAlpha=false;return t}
const F={h:s=>`800 expanded ${s}px ${FF}`,b:s=>`600 ${s}px ${FF}`,p:s=>`450 ${s}px ${FF}`};
const mctx=document.createElement('canvas').getContext('2d');
const wrap=(t,f,w)=>{mctx.font=f;const o=[];let l='';for(const k of t.split(' ')){const n=l?l+' '+k:k;if(mctx.measureText(n).width>w&&l){o.push(l);l=k}else l=n}o.push(l);return o};
const onDark=c=>c===YEL||c==='#ffe3cf';
const hit=document.getElementById('hit');const btn=(label,fn,tag='button')=>{const e=document.createElement(tag);if(tag==='button')e.type='button';e.setAttribute('aria-label',label);if(fn)e.addEventListener('click',fn);hit.append(e);return e};
const setHit=(e,x,y,w,h,on=true)=>{e.style.display=on?'':'none';if(on){e.style.transform=`translate(${x}px,${y}px)`;e.style.width=w+'px';e.style.height=h+'px'}};

/* bilgi paneli: bir tespit etiketinin büyümüş hali */
const panels=ST.map((s,i)=>{const m=hq(hm({map:null}),20);m.visible=false;const p={m,a:0,w:0,h:0,links:[]};p.as=(s.links||[]).map(([l,h])=>{const a=btn(l,null,'a');a.href=h;if(h.startsWith('http')){a.target='_blank';a.rel='noopener'}return a});return p});
function buildPanel(i){const s=ST[i],p=panels[i],w=wide?min(420,W*.36):min(W-24,520),pad=wide?20:16,fs=wide?16:15,lh=Math.round(fs*1.5),iw=w-pad*2;
  const tl=wrap(s.t,F.h(wide?27:22),iw),tlh=wide?32:27,dl=wrap(s.d,F.b(fs),iw),bl=s.b?wrap(s.b,F.p(fs),iw):[],kl=s.k&&!(i===0&&!wide)?wrap(i===0&&COARSE?'Ekranı yukarı it.':i===0?s.k:s.k,F.b(fs),iw):i===0?['Ekranı yukarı it.']:[];
  const th=tl.length*tlh+pad*1.2;let y=th+pad*.8+dl.length*lh;const yb=y+8;y=yb+bl.length*lh;const yr=y;if(s.rows)y+=s.rows.length*(lh+4);const yk=y+(kl.length?10:0);y=yk+kl.length*lh;const lk=s.links||[],yl=y+12;if(lk.length)y=yl+lk.length*52-8;const h=Math.ceil(y+pad*.9);
  p.w=w;p.h=h;p.th=th;p.links=lk.map((_,j)=>[pad,yl+j*52,iw,44]);p.m.material.uniforms.m.value?.dispose();p.m.material.uniforms.ht.value=1;
  p.m.material.uniforms.m.value=hcv(w,h,x=>{x.fillStyle='#fffaf5';x.fillRect(0,0,w,h);x.fillStyle=s.col;x.fillRect(0,0,w,th);x.textBaseline='middle';x.fillStyle='#fff';x.font=F.h(wide?27:22);tl.forEach((l,j)=>x.fillText(l,pad,pad*.6+tlh*(j+.5)+1));
    x.fillStyle=INK;x.font=F.b(fs);dl.forEach((l,j)=>x.fillText(l,pad,th+pad*.8+lh*(j+.5)));x.font=F.p(fs);x.fillStyle='#3a2f58';bl.forEach((l,j)=>x.fillText(l,pad,yb+lh*(j+.5)));
    if(s.rows)s.rows.forEach((r,j)=>{const q=yr+(lh+4)*(j+.5);x.fillStyle=INK;x.textAlign='left';x.fillText(r[0],pad,q);x.textAlign='right';x.fillStyle='#5d5180';x.fillText(r[1],w-pad,q);x.textAlign='left'});
    x.font=F.b(fs);x.fillStyle=s.col;kl.forEach((l,j)=>x.fillText(l,pad,yk+lh*(j+.5)));
    lk.forEach((l,j)=>{const q=p.links[j];x.fillStyle=INK;x.fillRect(...q);x.fillStyle='#fff';x.font=F.b(fs);x.fillText(l[0],q[0]+14,q[1]+23)})})}
const COARSE=matchMedia('(pointer:coarse)').matches;

/* düğmeler */
const MODES=['Normal','Kenar','Termal','Derinlik'];let mode=0,free=false,soundOn=false;
const BT=[{k:'free',l:()=>free?'Rotaya dön':'Serbest uçuş',f:()=>setFree(!free)},{k:'cam',l:()=>'Görüş: '+MODES[mode],f:()=>setMode((mode+1)%4)},{k:'snd',l:()=>soundOn?'Ses açık':'Ses kapalı',f:()=>setSound(!soundOn)},{k:'prev',l:()=>'Önceki durak',f:()=>go(Math.round(uT)-1),ic:-1},{k:'next',l:()=>'Sonraki durak',f:()=>go(Math.round(uT)+1),ic:1}].map(b=>({...b,m:hq(hm({}),30),e:btn(b.k,b.f),w:0}));
function drawBtn(b){const t=b.l(),fs=wide?15:13;mctx.font=F.b(fs);b.w=b.ic?44:Math.ceil(mctx.measureText(t).width)+(wide?28:20);const on=b.k==='free'&&free||b.k==='snd'&&soundOn||b.k==='cam'&&mode;b.e.setAttribute('aria-label',t);const u=b.m.material.uniforms;u.m.value?.dispose();u.ht.value=1;u.m.value=hcv(b.w,44,x=>{x.fillStyle=on?'#fffaf5':b.k==='next'?COB:INK;x.fillRect(0,0,b.w,44);x.fillStyle=on?INK:'#fff';if(b.ic){x.strokeStyle='#fff';x.lineWidth=2.6;x.beginPath();x.moveTo(22-b.ic*4,14);x.lineTo(22+b.ic*4,22);x.lineTo(22-b.ic*4,30);x.stroke()}else{x.font=F.b(fs);x.textBaseline='middle';x.fillText(t,wide?14:10,23)}})}
/* rota haritası */
const mapM=hq(hm({}),30),mapD=hq(hm({}),31),mapL=hq(hm({}),32),name=hq(hm({}),30);const mapPts=[];const mapE=ST.map((s,i)=>{const e=btn(s.map,()=>go(i));e.addEventListener('pointerenter',()=>mapHover=i);e.addEventListener('pointerleave',()=>mapHover=-1);e.addEventListener('focus',()=>mapHover=i);e.addEventListener('blur',()=>mapHover=-1);return e});mapL.visible=false;let mapHover=-1,mapR=[0,0,0,0],lastTip='';
function buildMap(){const w=wide?230:112,h=wide?168:84,x0=W-w-(wide?20:12),y0=wide?Hh-h-20-52:64;mapR=[x0,y0,w,h];const px=x=>(x+490)/930*(w-28)+14,pz=z=>(z+330)/640*(h-28)+14;ST.forEach((s,i)=>mapPts[i]=[px(s.P[0]),pz(s.P[2])]);mapM.px=px;mapM.pz=pz;
  const u=mapM.material.uniforms;u.m.value?.dispose();u.ht.value=1;u.m.value=hcv(w,h,x=>{x.fillStyle=INK;x.fillRect(0,0,w,h);x.fillStyle='#4a3a78';const tri=(a,b,s)=>{x.beginPath();x.moveTo(px(a)-s,pz(b)+s*.5);x.lineTo(px(a),pz(b)-s*.6);x.lineTo(px(a)+s,pz(b)+s*.5);x.fill()};const k=wide?1:.5;tri(415,-60,20*k);tri(-240,300,16*k);x.fillStyle='#b77fa0';x.beginPath();x.ellipse(px(-400),pz(-165),20*k,17*k,0,0,7);x.fill();
    x.strokeStyle='#fff';x.lineWidth=wide?2:1.4;x.beginPath();for(let i=0;i<=200;i++){const p=camCurve.getPoint(i/200);const f=i/200*(N-1),a=floor(min(f,N-2)),q=f-a;const X=mix(mapPts[a][0],mapPts[a+1][0],q),Y=mix(mapPts[a][1],mapPts[a+1][1],q);i?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke();
    mapPts.forEach((p,i)=>{x.fillStyle='#fff';x.beginPath();x.arc(p[0],p[1],wide?5:2.6,0,7);x.fill();if(wide){x.fillStyle=ST[i].col;x.beginPath();x.arc(p[0],p[1],3,0,7);x.fill()}})});place(mapM,...mapR);
  const d=mapD.material.uniforms;d.m.value?.dispose();d.ht.value=1;const s=wide?22:13;d.m.value=hcv(s,s,x=>{x.fillStyle=YEL;x.strokeStyle=INK;x.lineWidth=2;x.beginPath();x.arc(s/2,s/2,s/2-2,0,7);x.fill();x.stroke()});mapD.s=s;
  mapE.forEach((e,i)=>setHit(e,x0+mapPts[i][0]-14,y0+mapPts[i][1]-14,28,28,wide));lastTip='';
  const n=name.material.uniforms;n.m.value?.dispose();n.ht.value=1;const nf=F.b(wide?15:13);mctx.font=nf;name.w=Math.ceil(mctx.measureText('Ana sayfa').width)+42;name.y=wide?20:64;name.x=wide?20:12;n.m.value=hcv(name.w,44,x=>{x.fillStyle='#fffaf5';x.fillRect(0,0,name.w,44);x.fillStyle=INK;x.font=nf;x.textBaseline='middle';x.fillText('Ana sayfa',29,23);x.strokeStyle=INK;x.lineWidth=2.4;x.beginPath();x.moveTo(19,15);x.lineTo(12,22);x.lineTo(19,29);x.stroke()});place(name,name.x,name.y,name.w,44)}
const homeE=btn('Ana sayfaya dön',null,'a');homeE.href='../';hit.prepend(homeE);
/* alt ipucu */
const hint=hq(hm({}),30);let hintT='';function setHint(t){if(t===hintT)return;hintT=t;const u=hint.material.uniforms;hint.visible=!!t;if(!t)return;const fs=wide?15:13;const L=wrap(t,F.b(fs),min(W-56,620));mctx.font=F.b(fs);const w=max(...L.map(l=>mctx.measureText(l).width))+28,h=L.length*21+18;u.m.value?.dispose();u.ht.value=1;u.m.value=hcv(w,h,x=>{x.fillStyle=INK;x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font=F.b(fs);x.textBaseline='middle';L.forEach((l,i)=>x.fillText(l,14,9+21*(i+.5)))});hint.w=w;hint.h=h;place(hint,(W-w)/2,wide?20:64+92,w,h);if(!wide)place(hint,12,64,min(w,W-140),h*min(w,W-140)/w)}

/* tespit kutuları */
function detGfx(d){const g=d.g={e:[0,1,2,3].map(()=>hq(hm({col:d.col}),d.pri>=4?12:10)),l:hq(hm({}),d.pri>=4?13:11),t:'',w:0,tm:0};return g}
function detLabel(d,t){const g=d.g;g.t=t;const fs=d.pri>=4?15:13,h=g.h=fs+11;mctx.font=F.b(fs);const w=g.w=Math.ceil(mctx.measureText(t).width)+14;const u=g.l.material.uniforms;u.m.value?.dispose();u.ht.value=1;u.m.value=hcv(w,h,x=>{x.fillStyle=d.col;x.fillRect(0,0,w,h);x.fillStyle=onDark(d.col)?INK:'#fff';x.font=F.b(fs);x.textBaseline='middle';x.fillText(t,7,h/2+1)})}
const _v=V(),_b=V();const FOUND=new Set;
function detections(dt){const A=[];for(const d of DET){d.on=false;if(d.hide||d.o.visible===false||!d.o.parent)continue;d.o.updateWorldMatrix(true,false);d.b.getCenter(_b).applyMatrix4(d.o.matrixWorld);const D=_b.distanceTo(cam.position);if(D>d.far)continue;
    let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,bad=false;for(let i=0;i<8;i++){_v.set(i&1?d.b.max.x:d.b.min.x,i&2?d.b.max.y:d.b.min.y,i&4?d.b.max.z:d.b.min.z).applyMatrix4(d.o.matrixWorld);_v.applyMatrix4(cam.matrixWorldInverse);if(_v.z>-1){bad=true;break}_v.applyMatrix4(cam.projectionMatrix);const X=(_v.x*.5+.5)*W,Y=(.5-_v.y*.5)*Hh;x0=min(x0,X);x1=max(x1,X);y0=min(y0,Y);y1=max(y1,Y)}
    if(bad)continue;const cx=(x0+x1)/2,cy=(y0+y1)/2,w=x1-x0,h=y1-y0;if(cx<0||cx>W||cy<0||cy>Hh||w<11&&h<11||w>W*1.25||h>Hh*1.15)continue;
    let occ=false;for(let i=1;i<9&&!occ;i++){_v.lerpVectors(cam.position,_b,i/10);if(H(_v.x,_v.z)>_v.y+1)occ=true}if(occ)continue;
    const s=d.st>=0||d.st2!==undefined;let pr=d.pri;if(s&&!free){const k=min(abs(u-d.st),d.st2!==undefined?abs(u-d.st2):9);if(k>.75)pr=1;}if(d.far>300&&pr<2)pr=.2;d.pp=pr*4e4+w*h;d.n=[max(x0,6),max(y0,28),min(x1,W-6),min(y1,Hh-6)];d.D=D;A.push(d)}
  A.sort((a,b)=>b.pp-a.pp);{const m=A.find(d=>d.pri===5&&d.pp>1.9e5);if(m)for(let i=A.length;i--;){const d=A[i],X=(d.n[0]+d.n[2])/2,Y=(d.n[1]+d.n[3])/2;if(d!==m&&d.D>m.D+25&&X>m.n[0]&&X<m.n[2]&&Y>m.n[1]&&Y<m.n[3])A.splice(i,1)}}const lim=wide?11:6,cnt={};let c=0;for(const d of A){if(c>=lim)break;cnt[d.label]=(cnt[d.label]||0)+1;if(cnt[d.label]>4)continue;d.on=true;c++;if(d.st>=0&&!FOUND.has(d.st)&&(free?d.D<d.far*.7:abs(u-d.st)<.3)){FOUND.add(d.st);blip()}}
  for(const d of DET){d.vis=damp(d.vis,d.on?1:0,d.on?9:14,dt);const g=d.g;if(d.vis<.03){if(g){g.e.forEach(e=>e.visible=false);g.l.visible=false}d.r=null;continue}if(!d.on&&!d.r)continue;
    const q=g||detGfx(d);if(d.on){if(!d.r)d.r=[...d.n].map((v,i)=>v+(i<2?-26:26));else for(let i=0;i<4;i++)d.r[i]=damp(d.r[i],d.n[i],18,dt)}const[x0,y0,x1,y1]=d.r,t=d.pri>=4?3:2,a=clamp(d.vis*1.3);
    place(q.e[0],x0,y0,x1-x0,t);place(q.e[1],x0,y1-t,x1-x0,t);place(q.e[2],x0,y0,t,y1-y0);place(q.e[3],x1-t,y0,t,y1-y0);q.e.forEach(e=>{e.visible=true;e.material.uniforms.a.value=a});
    q.tm-=dt;if(!q.t||q.tm<0){q.tm=.35+rnd(.25);const cf=d.confF?d.confF():min(d.cap,d.conf*(1-.28*clamp((d.D||0)/d.far)**2)+.05*sin(T*.7+d.seed));const tx=d.label+' '+clamp(cf,.05,.99).toFixed(2);if(tx!==q.t)detLabel(d,tx)}
    q.l.visible=true;q.l.material.uniforms.a.value=a;place(q.l,min(x0,W-q.w-4),max(y0-q.h,2),q.w,q.h)}}

/* ───────────── Ses ───────────── */
let AC,au;function setSound(v){soundOn=v;try{if(v&&!AC){AC=new(window.AudioContext||window.webkitAudioContext);const m=AC.createGain();m.gain.value=0;m.connect(AC.destination);const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=520;const g=AC.createGain();g.gain.value=.05;lp.connect(g).connect(m);const os=[92,93.4,184.6,277].map((f,i)=>{const o=AC.createOscillator();o.type=i<2?'sawtooth':'triangle';o.frequency.value=f;o.connect(lp);o.start();return[o,f]});
    const nb=AC.createBuffer(1,AC.sampleRate*3,AC.sampleRate),d=nb.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=l*.985+(random()*2-1)*.015;d[i]=l*5}const n=AC.createBufferSource();n.buffer=nb;n.loop=true;const ng=AC.createGain();ng.gain.value=.1;n.connect(ng).connect(m);n.start();au={m,lp,os,ng}}
   if(AC){AC.resume();au.m.gain.linearRampToValueAtTime(v?1:0,AC.currentTime+.5)}}catch(e){soundOn=false}ui()}
function blip(){if(!soundOn||!AC)return;[880,1320].forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+i*.09;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.07,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.22);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+.25)})}

/* ───────────── Kumanda ───────────── */
let u=0,uT=0,T=0,idle=9,wdir=0,envU=0,swapT=1;const keys={},ptr={x:0,y:0,sx:0,sy:0};
const FL={p:V(),yaw:0,v:V(),vy:0,jx:0,jy:0,alt:0};
const go=i=>{if(free)setFree(false);uT=clamp(i,0,N-1);idle=9;ui()};
function setMode(m){fin.uniforms.prev.value=mode;fin.uniforms.mode.value=mode=m;fin.uniforms.wipe.value=REDUCED?1:0;ui()}
const cPos=V(),cLook=V(),fromP=V(),fromL=V();
function setFree(v){if(v===free)return;fromP.copy(cPos);fromL.copy(cLook);swapT=0;free=v;if(v){FL.p.copy(drone.position);const d=V().subVectors(cLook,cPos);FL.yaw=Math.atan2(-d.x,-d.z);FL.v.set(0,0,0)}else{let b=0,bd=1e9;ST.forEach((s,i)=>{const d=hypot(FL.p.x-s.P[0],FL.p.z-s.P[2]);if(d<bd){bd=d;b=i}});u=uT=b}ui()}
let uiQ=false;function ui(){uiQ=true}
function layout(){let x=W-(wide?20:12);const y=wide?20:12;for(const b of[BT[2],BT[1],BT[0]]){drawBtn(b);x-=b.w;place(b.m,x,y,b.w,44);setHit(b.e,x,y,b.w,44);x-=wide?8:6}
  drawBtn(BT[3]);drawBtn(BT[4]);const[a,b,c,d]=mapR;const by=wide?b+d+8:b+d+6,s=wide?(c-8)/2:(c-6)/2;[BT[3],BT[4]].forEach((q,i)=>{const X=a+i*(s+(wide?8:6));const ox=X+(s-44)/2;q.m.visible=!free;const u=q.m.material.uniforms;u.m.value.dispose();u.m.value=hcv(s,44,x=>{x.fillStyle=i?COB:INK;x.fillRect(0,0,s,44);x.strokeStyle='#fff';x.lineWidth=2.8;const c=s/2,k=i?1:-1;x.beginPath();x.moveTo(c-k*4,14);x.lineTo(c+k*4,22);x.lineTo(c-k*4,30);x.stroke()});place(q.m,X,by,s,44);setHit(q.e,X,by,s,44,!free)})}
function resize(){W=innerWidth;Hh=innerHeight;wide=W>=760;DPR=min(devicePixelRatio||1,quality);R.setPixelRatio(DPR);R.setSize(W,Hh);cam.aspect=W/Hh;hc.right=W;hc.bottom=Hh;hc.top=0;hc.left=0;hc.updateProjectionMatrix();
  rt?.depthTexture?.dispose();rt?.dispose();b1?.dispose();b2?.dispose();const w=max(1,W*DPR|0),h=max(1,Hh*DPR|0);rt=new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType,samples:4});rt.depthTexture=new THREE.DepthTexture(w,h,THREE.UnsignedIntType);const o={type:THREE.HalfFloatType,depthBuffer:false};b1=new THREE.WebGLRenderTarget(w>>2||1,h>>2||1,o);b2=new THREE.WebGLRenderTarget(w>>2||1,h>>2||1,o);
  fin.uniforms.t.value=brt.uniforms.t.value=rt.texture;fin.uniforms.dp.value=rt.depthTexture;fin.uniforms.bl.value=b1.texture;fin.uniforms.px.value.set(1/w,1/h);
  buildRoute();ST.forEach((_,i)=>buildPanel(i));DET.forEach(d=>{if(d.g)d.g.t=''});buildMap();layout();hintT='x'}
let quality=innerWidth<760?1.6:1.75;

addEventListener('wheel',e=>{e.preventDefault();if(free)return;const d=clamp(e.deltaY*(e.deltaMode?30:1),-140,140);if(!d)return;wdir=Math.sign(d);uT=clamp(uT+d*.0011,0,N-1);idle=0},{passive:false});
let drag=null;const cv=R.domElement;
cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,u0:uT,id:e.pointerId};try{cv.setPointerCapture(e.pointerId)}catch(_){}} );
addEventListener('pointermove',e=>{ptr.x=e.clientX/innerWidth*2-1;ptr.y=e.clientY/innerHeight*2-1;if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(free){FL.jx=clamp(dx/90,-1,1);FL.jy=clamp(-dy/90,-1,1)}else{const d=abs(dy)>abs(dx)?-dy:-dx;wdir=Math.sign(d)||wdir;uT=clamp(drag.u0+d*.0034,0,N-1);idle=0}});
const up=()=>{drag=null;FL.jx=FL.jy=0};addEventListener('pointerup',up);addEventListener('pointercancel',up);
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key.toLowerCase();keys[e.code]=true;const act=document.activeElement?.closest?.('#hit');if(k==='f')setFree(!free);else if(k==='v')setMode((mode+1)%4);else if(k==='m')setSound(!soundOn);else if(k==='escape'&&free)setFree(false);
  if(!free){if(['arrowdown','arrowright','pagedown'].includes(k)||k===' '&&!act)go(Math.round(uT)+1);else if(['arrowup','arrowleft','pageup'].includes(k))go(Math.round(uT)-1);else if(k==='home')go(0);else if(k==='end')go(N-1);else return}if(k.startsWith('arrow')||k===' '&&!act||k.startsWith('page'))e.preventDefault()});
addEventListener('keyup',e=>keys[e.code]=false);addEventListener('blur',()=>{for(const k in keys)keys[k]=false;up()});
const fromHash=()=>{const i=ST.findIndex(s=>'#'+s.id===location.hash);return i};addEventListener('hashchange',()=>{const i=fromHash();if(i>=0&&i!==Math.round(uT))go(i)});let hashI=0;

/* ───────────── Döngü ───────────── */
const dv=V(),dq=new THREE.Quaternion,tgtD=V(),lastD=V(),vel=V(),R1=V(),F1=V(),UP=V(0,1,0);const dOff=V();let wasFree=false,first=true,rotA=0,shift=0,shiftY=0,slow=0,frames=0;
function frame(dt){T+=dt;U.uT.value=T;idle+=dt;if(uiQ){uiQ=false;layout()}
  if(!free){if(idle>.38&&idle<5){const b=Math.round(uT+wdir*.42);uT=clamp(b,0,N-1);idle=9}const d=uT-u;const sp=REDUCED?9:max(.42,abs(d)*.62);u+=clamp(d*(REDUCED?9:2.1),-sp,sp)*dt;if(abs(uT-u)<.0004)u=uT;envU=damp(envU,u,abs(envU-u)>.6?2:30,dt);route(u,cPos,cLook);
    const st=1-clamp(abs(u-Math.round(u))*4);if(!REDUCED){dv.subVectors(cLook,cPos);const L=dv.length();R1.crossVectors(dv,UP).normalize();cPos.addScaledVector(R1,(sin(T*.22)*.022+ptr.x*.03)*L*st);cPos.y+=(-ptr.y*.018+sin(T*.31)*.008)*L*st}
    if(carO&&abs(u-4)<.6){dv.copy(carO.position).add(R1.set(...ST[4].P));cLook.lerp(dv,.32*ss(.6,.1,abs(u-4)))}
  }else{const tx=clamp((keys.ArrowRight||keys.KeyD?1:0)-(keys.ArrowLeft||keys.KeyA?1:0)+FL.jx,-1,1),fw=clamp((keys.ArrowUp||keys.KeyW?1:0)-(keys.ArrowDown||keys.KeyS?1:0)+FL.jy,-1,1),uy=(keys.Space||keys.KeyE?1:0)-(keys.ShiftLeft||keys.KeyQ?1:0);
    FL.tx=damp(FL.tx||0,tx,4,dt);FL.fw=damp(FL.fw||0,fw,2.2,dt);FL.yaw-=FL.tx*1.35*dt;F1.set(-sin(FL.yaw),0,-cos(FL.yaw));FL.p.addScaledVector(F1,FL.fw*(FL.fw>0?46:20)*dt);FL.vy=damp(FL.vy,uy*20,3,dt);FL.p.y+=FL.vy*dt;const r=hypot(FL.p.x,FL.p.z);if(r>600){FL.p.x*=600/r;FL.p.z*=600/r}
    const gy=max(H(FL.p.x,FL.p.z),H(FL.p.x+F1.x*14,FL.p.z+F1.z*14))+3.4;if(FL.p.y<gy)FL.p.y=damp(FL.p.y,gy,6,dt);FL.p.y=min(FL.p.y,170);
    cPos.copy(FL.p).addScaledVector(F1,-12.5);cPos.y+=4.2;cPos.y=max(cPos.y,H(cPos.x,cPos.z)+2.5);cLook.copy(FL.p).addScaledVector(F1,16);cLook.y+=1.5;
    let b=0,bd=1e9;ST.forEach((s,i)=>{const d=hypot(FL.p.x-s.P[0],FL.p.z-s.P[2]);if(d<bd){bd=d;b=i}});FL.near=bd<92?b:-1;if(bd<150)envU=damp(envU,b,.5,dt)}
  if(swapT<1){swapT=min(1,swapT+dt/(REDUCED?.01:1.5));const k=ss(0,1,swapT);cPos.lerpVectors(fromP,cPos,k);cLook.lerpVectors(fromL,cLook,k)}
  cam.position.copy(cPos);cam.up.set(0,1,0);cam.lookAt(cLook);
  const ph=panels[Math.round(u)],show=!free&&u>.5&&abs(u-Math.round(u))<.45;const wantX=wide?(show?.15:0)*W:0,wantY=wide?0:free?(FL.near>=0?-.2*Hh:0):-(u<.4?.06:.09)*Hh;shift=damp(shift,wantX,2.6,dt);shiftY=damp(shiftY,wantY,2.6,dt);if(first){shift=wantX;shiftY=wantY}
  cam.setViewOffset(W,Hh,-shift,-shiftY,W,Hh);cam.updateMatrixWorld(true);cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
  sky.position.copy(cam.position);light(clamp(envU,0,N-1),free?FL.p:dv.copy(cLook).lerp(cPos,.15));
  // İHA'nın kendisi
  if(free)tgtD.copy(FL.p);else{const e=abs(u-Math.round(u)),tr=ss(.05,.35,e),ap=min(1,cam.aspect/1.5),L=cPos.distanceTo(cLook);const last=ss(N-1.35,N-1.02,u);
    tgtD.set(mix(9.5*ap,.4,tr),mix(5.2,-2.4,tr),-mix(25,15,tr));if(u<.5)tgtD.lerp(V(-9.5*ap,wide?6.4:7.2,-23),1-tr);if(!wide&&u>=.5)tgtD.set(mix(-9.5*ap,.3,tr),mix(6.9,-1,tr),-mix(25,16,tr));if(first)dOff.copy(tgtD);else if(wasFree)dOff.copy(cam.worldToLocal(tgtD.clone().copy(drone.position)));dOff.lerp(tgtD,1-Math.exp(-2.8*dt));tgtD.copy(dOff).applyMatrix4(cam.matrixWorld);tgtD.y=max(tgtD.y,H(tgtD.x,tgtD.z)+2);if(last>0)tgtD.lerp(V(ST[12].P[0],ST[12].P[1]+1.6,ST[12].P[2]),last);if(!REDUCED)tgtD.y+=sin(T*1.7)*.16*(1-last)}
  if(first){drone.position.copy(tgtD);lastD.copy(tgtD)}drone.position.lerp(tgtD,1-Math.exp(-(free?16:22)*dt));wasFree=free;vel.lerp(dv.subVectors(drone.position,lastD).divideScalar(max(dt,1e-3)),1-Math.exp(-5*dt));lastD.copy(drone.position);
  const yw=free?FL.yaw:Math.atan2(-(cLook.x-cPos.x),-(cLook.z-cPos.z))+(u<.5?-.5:0);const sy=sin(yw),cy=cos(yw),fv=-(vel.x*sy+vel.z*cy),rv=vel.x*cy-vel.z*sy;_e.set(clamp(-fv*.011,-.42,.42),yw,clamp(-rv*.018-(free?(FL.tx||0)*.35:0),-.5,.5),'YXZ');dq.setFromEuler(_e);drone.quaternion.slerp(dq,1-Math.exp(-6*dt));
  const landed=!free&&u>N-1.03;rotA+=dt*(landed?4:46);drone.userData.rot.forEach((r,i)=>r.rotation.y=rotA*(i%3?1:-1));drone.userData.gim.rotation.set(-.3,sin(T*.6)*.4,0);
  for(const f of TICK)f(dt);
  if(au&&soundOn){const s=clamp(vel.length()/60);au.os.forEach(([o,f])=>o.frequency.setTargetAtTime(f*(1+s*.45),AC.currentTime,.12));au.lp.frequency.setTargetAtTime(420+s*900,AC.currentTime,.15);au.ng.gain.setTargetAtTime(.08+s*.3,AC.currentTime,.2)}
  // arayüz
  detections(dt);const act=free?(FL.near??-1):abs(u-Math.round(u))<.2?Math.round(u):-1;
  panels.forEach((p,i)=>{p.a=damp(p.a,i===act&&swapT>.6?1:0,i===act?5:16,dt);const on=p.a>.02;p.m.visible=on;const x=wide?20:12,y=wide?Hh-p.h-20:Hh-p.h-12;if(on){place(p.m,x,y,p.w,p.h);p.m.material.uniforms.r.value=i===act?clamp(p.a*1.15):1;p.m.material.uniforms.a.value=i===act?1:p.a}p.as.forEach((a,j)=>{const q=p.links[j];setHit(a,x+q[0],y+q[1],q[2],q[3],i===act&&p.a>.6)})});
  name.visible=wide||!free;setHit(homeE,name.x,name.y,name.w,44,name.visible);const mp=free?[mapM.px(FL.p.x),mapM.pz(FL.p.z)]:(()=>{const i=min(floor(u),N-2),f=u-i;return[mix(mapPts[i][0],mapPts[i+1][0],f),mix(mapPts[i][1],mapPts[i+1][1],f)]})();place(mapD,mapR[0]+clamp(mp[0],4,mapR[2]-4)-mapD.s/2,mapR[1]+clamp(mp[1],4,mapR[3]-4)-mapD.s/2,mapD.s,mapD.s);
  const tip=mapHover>=0?ST[mapHover].map:'';if(tip!==lastTip){lastTip=tip;mapL.visible=!!tip;if(tip){mctx.font=F.b(14);const w=mctx.measureText(tip).width+18,q=mapL.material.uniforms;q.m.value?.dispose();q.ht.value=1;q.m.value=hcv(w,28,x=>{x.fillStyle='#fffaf5';x.fillRect(0,0,w,28);x.fillStyle=INK;x.font=F.b(14);x.textBaseline='middle';x.fillText(tip,9,15)});const p=mapPts[mapHover];place(mapL,clamp(mapR[0]+p[0]-w/2,8,W-w-12),mapR[1]+p[1]-44,w,28)}}
  setHint(free?(COARSE?`Sürükleyerek uç. ${FOUND.size}/${N} durak tespit edildi`:`W A S D uçur, Boşluk yükselt, Q alçalt. ${FOUND.size}/${N} durak tespit edildi`):'');
  const hi=Math.round(uT);if(!free&&hi!==hashI&&abs(u-hi)<.1){hashI=hi;try{history.replaceState(null,'','#'+ST[hi].id)}catch(_){}}
  const w=fin.uniforms.wipe;if(w.value<1)w.value=min(1,w.value+dt*1.5);first=false}
function draw(){R.setRenderTarget(rt);R.clear();R.render(scene,cam);pass(brt,b1);blr.uniforms.t.value=b1.texture;blr.uniforms.d.value.set(4/rt.width,0);pass(blr,b2);blr.uniforms.t.value=b2.texture;blr.uniforms.d.value.set(0,4/rt.height);pass(blr,b1);R.setRenderTarget(null);pass(fin,null);R.render(hud,hc)}

/* ───────────── Başlat ───────────── */
try{await Promise.race([Promise.all(['900 expanded 40px Archivo','800 expanded 40px Archivo','600 20px Archivo','450 20px Archivo'].map(f=>document.fonts.load(f,'Ağİşı'))),new Promise(r=>setTimeout(r,4000))])}catch(_){}
fontTex.forEach(t=>t.redraw());buildLetters();resize();addEventListener('resize',resize);
{const i=fromHash();if(i>0){u=uT=envU=i;hashI=i}}
document.fonts.addEventListener?.('loadingdone',()=>{fontTex.forEach(t=>t.redraw());resize()});
frame(1/60);R.compile(scene,cam);draw();document.getElementById('load').classList.add('off');
let last=performance.now();function loop(n){requestAnimationFrame(loop);const raw=(n-last)/1000;last=n;const dt=clamp(raw,.001,.05);frame(dt);draw();
  if(raw<.2&&++frames>60){slow=mix(slow,raw,.03);if(frames>240&&slow>.03&&quality>.9){quality=max(.9,quality-.35);frames=0;slow=.016;resize()}}}
requestAnimationFrame(loop);
window.tur={go:(i,snap)=>{go(i);if(snap){u=uT;envU=u;first=true;for(let k=0;k<90;k++)frame(1/30)}},setFree,setMode,GA,FL,car:carO,frame,draw,info:()=>R.info.render,fps:()=>1/slow};
