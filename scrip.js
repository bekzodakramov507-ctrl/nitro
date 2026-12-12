const $=id=>document.getElementById(id),c=$('c'),g=c.getContext('2d');
let W,H,hz,R,on=false,last=0,px,speed,dist,lives,nitro,curve,cars,spawn,hurt,boost,best=0,ac,osc,vol;
const key={l:0,r:0,n:0},lanes=[-.66,0,.66],colors=['#ffd23f','#37d67a','#b06bff','#ff7a2f','#eee'];
try{best=+localStorage.getItem('nitro-best')||0}catch(e){}
function reset(){px=0;speed=0;dist=0;lives=3;nitro=60;curve=0;cars=[];spawn=1;hurt=0;boost=false}
function size(){const d=Math.min(devicePixelRatio||1,2);W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0);hz=H*.38;R=Math.min(W*.66,H*.75);draw()}
const proj=(z,lane)=>{const s=1/z,k=Math.min(z/30,1);return{s,y:hz+(H-hz)*.92*s,x:W/2+(lane-px)*R*s+curve*k*k*W*.9}};
function poly(col,pts){g.fillStyle=col;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.fill()}
function box(col,x,y,w,h,r){g.fillStyle=col;g.beginPath();g.roundRect?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h);g.fill()}
function car(x,y,w,col,fire){const h=w*.55;
box('#0006',x-w*.55,y-h*.1,w*1.1,h*.2,h*.1);
box('#08080c',x-w*.52,y-h*.38,w*.2,h*.4,w*.04);box('#08080c',x+w*.32,y-h*.38,w*.2,h*.4,w*.04);
box(col,x-w/2,y-h*.66,w,h*.52,w*.09);
poly(col,[[x-w*.34,y-h*.62],[x-w*.22,y-h],[x+w*.22,y-h],[x+w*.34,y-h*.62]]);
poly('#1b2348',[[x-w*.28,y-h*.66],[x-w*.19,y-h*.93],[x+w*.19,y-h*.93],[x+w*.28,y-h*.66]]);
box('#ff2b4a',x-w*.43,y-h*.52,w*.22,h*.12,3);box('#ff2b4a',x+w*.21,y-h*.52,w*.22,h*.12,3);
box('#fff',x-w*.12,y-h*.36,w*.24,h*.12,2);
if(fire)for(const s of[-.25,.25]){const L=h*(.4+Math.random()*.5),a=x+w*s;
poly('#3ee6ff',[[a-w*.07,y-h*.18],[a+w*.07,y-h*.18],[a,y-h*.18+L]]);poly('#fff',[[a-w*.03,y-h*.18],[a+w*.03,y-h*.18],[a,y-h*.18+L*.5]])}}
function draw(){if(!W)return;
let gr=g.createLinearGradient(0,0,0,hz);gr.addColorStop(0,'#120b2e');gr.addColorStop(1,'#ff5f7e');g.fillStyle=gr;g.fillRect(0,0,W,hz+1);
g.fillStyle='#ffd27a';g.beginPath();g.arc(W/2-curve*W*.2,hz,H*.09,Math.PI,0);g.fill();
for(let i=-1;i<14;i++){const bw=W/12,h=H*(.04+((i*37+101)%7)*.012),x=i*bw-curve*W*.08;box('#231247',x,hz-h,bw*.8,h,2)}
g.fillStyle='#1d1145';g.fillRect(0,hz,W,H-hz);
const off=dist%2;
for(let i=46;i>=0;i--){const za=Math.max(.6,i-off),zb=Math.max(.6,i+1-off),a=proj(za,0),b=proj(zb,0),odd=(i+Math.floor(dist/2)*2)%2;
g.fillStyle=odd?'#24165a':'#1d1145';g.fillRect(0,b.y,W,a.y-b.y+1);
const q=(col,l,r)=>poly(col,[[a.x+l*R*a.s,a.y+1],[a.x+r*R*a.s,a.y+1],[b.x+r*R*b.s,b.y],[b.x+l*R*b.s,b.y]]);
q(odd?'#35354a':'#3b3b52',-1,1);q(odd?'#ff3d81':'#fff',-1.1,-1);q(odd?'#ff3d81':'#fff',1,1.1);
if(odd){q('#ddd',-.34,-.32);q('#ddd',.32,.34)}}
for(const o of[...cars].sort((a,b)=>b.z-a.z)){if(o.z>40||o.z<.65)continue;const p=proj(o.z,o.lane),w=R*.4*p.s;
if(o.can){box('#3ee6ff',p.x-w*.18,p.y-w*.6,w*.36,w*.55,w*.08);box('#fff',p.x-w*.07,p.y-w*.7,w*.14,w*.1,2)}else car(p.x,p.y,w,o.col)}
const w=R*.42,cy=hz+(H-hz)*.8;
if(hurt<=0||Math.floor(hurt*10)%2)car(W/2+(boost?Math.random()*4-2:0),cy,w,'#ff3d81',boost);
if(boost){g.strokeStyle='#bff6ff99';g.lineWidth=2;for(let i=0;i<22;i++){const a=Math.random()*6.283,r=Math.max(W,H)*(.35+Math.random()*.3),dx=Math.cos(a),dy=Math.sin(a);g.beginPath();g.moveTo(W/2+dx*r,hz+dy*r);g.lineTo(W/2+dx*r*1.25,hz+dy*r*1.25);g.stroke()}}
g.fillStyle='#fff';g.textAlign='left';g.font='italic 900 30px system-ui';g.fillText(Math.round(speed*12)+' km/soat',14,38);
g.font='700 15px system-ui';g.fillText(Math.floor(dist*4)+' m   Rekord: '+best+' m',14,62);
g.textAlign='right';g.font='22px serif';g.fillText('❤️'.repeat(Math.max(0,lives)),W-12,36);
box('#0007',14,74,160,12,6);box('#3ee6ff',14,74,Math.max(1,160*nitro/100),12,6)}
function loop(t){if(!on)return;const d=Math.min((t-last)/1000,.05);last=t;
boost=!!key.n&&nitro>0;nitro=Math.max(0,Math.min(100,nitro+(boost?-30:3)*d));
const max=(boost?27:16)+Math.min(dist/250,6);speed+=(max-speed)*d*(boost?3:1.2);
dist+=speed*d;const target=Math.sin(dist/55)*Math.sin(dist/23)*.8;curve+=(target-curve)*d*2;
px+=(key.r-key.l)*1.9*d-curve*speed*.035*d;px=Math.max(-1.25,Math.min(1.25,px));
if(Math.abs(px)>1&&!boost)speed=Math.min(speed,9);
hurt-=d;spawn-=d*speed/16;
if(spawn<=0){const can=Math.random()<.25;cars.push({z:40,lane:lanes[Math.random()*3|0],can,v:can?0:6,col:colors[Math.random()*5|0]});spawn=Math.max(.45,1-dist/4000)}
cars=cars.filter(o=>{const old=o.z;o.z-=(speed-o.v)*d;
if(old>1.15&&o.z<=1.15&&Math.abs(o.lane-px)<(o.can?.36:.38)){if(o.can){nitro=Math.min(100,nitro+35);return false}
if(hurt<=0){lives--;hurt=1.5;speed=4;if(navigator.vibrate)navigator.vibrate(150);return false}}
return o.z>.6});
if(osc){osc.frequency.value=50+speed*7;vol.gain.value=.04}
draw();
if(lives<=0){on=false;if(vol)vol.gain.value=0;const m=Math.floor(dist*4);if(m>best){best=m;try{localStorage.setItem('nitro-best',m)}catch(e){}}
$('t').textContent='Avariya!';$('p').textContent='Natija: '+m+' m. Rekord: '+best+' m.';$('start').textContent='Qayta poyga';$('menu').hidden=false;return}
requestAnimationFrame(loop)}
$('start').onclick=()=>{try{if(!ac){ac=new AudioContext();osc=ac.createOscillator();vol=ac.createGain();osc.type='sawtooth';const f=ac.createBiquadFilter();f.frequency.value=500;osc.connect(f);f.connect(vol);vol.connect(ac.destination);vol.gain.value=0;osc.start()}ac.resume()}catch(e){}
reset();key.l=key.r=key.n=0;on=true;$('menu').hidden=true;$('start').blur();last=performance.now();requestAnimationFrame(loop)};
for(const id of['l','r','n']){const b=$(id);b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);key[id]=1};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>key[id]=0;b.oncontextmenu=e=>e.preventDefault()}
const map={ArrowLeft:'l',ArrowRight:'r',KeyA:'l',KeyD:'r',Space:'n',ArrowUp:'n'};
for(const[ev,v]of[['keydown',1],['keyup',0]])addEventListener(ev,e=>{const k=map[e.code];if(k&&on){e.preventDefault();key[k]=v}});
addEventListener('resize',size);reset();size();