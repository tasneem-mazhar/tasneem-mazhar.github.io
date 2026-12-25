
const $=s=>document.querySelector(s);
const nav=$('nav'), menu=$('#menu');
function toggleMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open))}
menu.onclick=()=>toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggleMenu(false);menu.focus()}});
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))toggleMenu(false)});
const anchors=Array.from(nav.querySelectorAll('a')), sections=anchors.map(a=>$(a.hash));
function locate(){
 let total=document.documentElement.scrollHeight-innerHeight;
 $('.progress').style.transform='scaleX('+Math.max(0,Math.min(1,scrollY/total))+')';
 let i=0;
 sections.forEach((s,n)=>{if(s.getBoundingClientRect().top<innerHeight*.32)i=n});
 if(total-scrollY<3)i=sections.length-1;
 anchors.forEach((a,n)=>{if(n===i)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
}
addEventListener('scroll',locate,{passive:true});addEventListener('resize',locate);document.fonts.ready.then(locate);
function switcher(selector,fn){
 const buttons=[...$(selector).querySelectorAll('button')];
 buttons.forEach((b,i)=>b.onclick=()=>{buttons.forEach(t=>t.setAttribute('aria-pressed',String(t===b)));fn(i)});
}
switcher('#widths',index=>{
 const [width,length,resistance]=[[2,100,1],[78,100,11],[78,400,40]][index];
 const r=$('#amorphous');
 for(const [k,v] of Object.entries({width:length,height:width,x:242-length/2,y:89-width/2}))r.setAttribute(k,v);
 $('#dimensions').innerHTML=width+' nm wide<br>'+length+' nm long';
 $('#ohms').textContent='≈ '+resistance+' kΩ';
 $('#geomTitle').textContent='Top view of a 400 by 80 nm GST cell. The amorphous region is '+width+' nm wide and '+length+' nm long.';
});
// Idealised corner-sharing framework for the illustration, independent of the DFT cell.
const canvas=$('#model'),cx=canvas.getContext('2d'),atoms=[],bonds=[];
let yaw=.61,pitch=.39,doped=true;
function atom(x,y,z,t){atoms.push({x,y,z,t})}
for(let x=-2;x<=2;x+=2)for(let y=-2;y<=2;y+=2)for(let z=-2;z<=2;z+=2){
 atom(x,y,z,(x===0&&y===0&&z===2)?'Ca':'W');
 if(x<2)atom(x+1,y,z,'O');
 if(y<2)atom(x,y+1,z,'O');
 if(z<2)atom(x,y,z+1,'O');
}
atoms.forEach((a,i)=>atoms.slice(i+1).forEach(b=>{if(Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)===1)bonds.push([a,b])}));
const colors={W:['#ffffff','#d2dff1','#8198bb','#3b5069','#243951'],O:['#edffff','#9df5e6','#44cabb','#167671','#0b524e'],Ca:['#fff7e0','#ffcf90','#ff9343','#cb5320','#853515']};
function render(){
 const ratio=Math.min(devicePixelRatio||1,3);
 const w=canvas.clientWidth,h=canvas.clientHeight;
 canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
 cx.setTransform(ratio,0,0,ratio,0,0);cx.translate(w/2,h/2);
 const ca=Math.cos(yaw),sa=Math.sin(yaw),cb=Math.cos(pitch),sb=Math.sin(pitch);
 let fit=3;
 for(const a of atoms){
  const dz=ca*a.z-sa*a.x;
  a.D=cb*dz-sb*a.y;
  a.s=16/(16-a.D);
  a.X=(ca*a.x+sa*a.z)*a.s;
  a.Y=(cb*a.y+sb*dz)*a.s;
  a.type=doped?a.t:(a.t==='Ca'?'W':a.t);
  a.r=({Ca:.382,W:.297,O:.158}[a.type])*a.s;
  fit=Math.max(fit,(Math.abs(a.X)+a.r)*h/w,Math.abs(a.Y)+a.r);
 }
 const scale=h/(2*fit+.36);
 cx.scale(scale,scale);
 const layers=[];
 for(const [a,b] of bonds){
  const dx=b.X-a.X,dy=b.Y-a.Y,d=Math.hypot(dx,dy);
  if(d<a.r+b.r)continue;
  const t=a.r/d,u=b.r/d;
  layers.push({z:(a.D+b.D)/2,line:true,x:a.X+dx*t*.96,y:a.Y+dy*t*.96,X:b.X-dx*u*.96,Y:b.Y-dy*u*.96});
 }
 for(const a of atoms)layers.push({z:a.D,atom:a});
 for(const e of layers.sort((a,b)=>a.z-b.z)){
  cx.globalAlpha=Math.min(1,.86+.10*e.z);
  if(e.line){
   cx.beginPath();cx.moveTo(e.x,e.y);cx.lineTo(e.X,e.Y);cx.lineCap='round';
   cx.strokeStyle='#547687';cx.lineWidth=.066;cx.stroke();
   cx.strokeStyle='#aac6cd';cx.lineWidth=.023;cx.stroke();continue;
  }
  const a=e.atom,x=a.X,y=a.Y,r=a.r;
  if(a.type==='Ca'){
   const glow=cx.createRadialGradient(x,y,0,x,y,r*2.3);
   glow.addColorStop(0,'#fdb0718c');glow.addColorStop(1,'#ff994300');
   cx.fillStyle=glow;cx.fillRect(x-r*2.3,y-r*2.3,r*4.6,r*4.6);
   cx.beginPath();cx.arc(x,y,r*1.26,0,Math.PI*2);cx.strokeStyle='#f7be8777';cx.lineWidth=.014;cx.stroke();
  }
  const g=cx.createRadialGradient(x-r*.37,y-r*.49,0,x-r*.12,y-r*.18,r*1.16);
  colors[a.type].forEach((c,i)=>g.addColorStop([0,.19,.56,.87,1][i],c));
  cx.fillStyle=g;cx.beginPath();cx.arc(x,y,r,0,Math.PI*2);cx.fill();
 }
 cx.globalAlpha=1;
}
let drag=null;
canvas.onpointerdown=e=>{if(!e.isPrimary)return;drag={x:e.clientX,y:e.clientY,yaw,pitch};canvas.setPointerCapture(e.pointerId)};
canvas.onpointermove=e=>{if(!drag||!e.isPrimary)return;yaw=drag.yaw+(e.clientX-drag.x)*.012;pitch=drag.pitch+(e.clientY-drag.y)*.012;render()};
canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=()=>{drag=null};
canvas.onkeydown=e=>{if(!['ArrowLeft','ArrowRight','ArrowDown','ArrowUp'].includes(e.key))return;e.preventDefault();yaw+=(e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0)*.16;pitch+=(e.key==='ArrowDown'?1:e.key==='ArrowUp'?-1:0)*.16;render()};
$('#reset').onclick=()=>{yaw=.61;pitch=.39;render()};
switcher('#doping',i=>{doped=!!i;$('#calcium').classList.toggle('inactive',!doped);render()});
new ResizeObserver(render).observe(canvas);render();
(()=>{
const plots={"A": ["/assets/bits-and-atoms/hold-surface.png", "/assets/bits-and-atoms/hold-time.png"], "B": ["/assets/bits-and-atoms/both-surface.png", "/assets/bits-and-atoms/both-time.png"], "D": ["/assets/bits-and-atoms/left-surface.png", "/assets/bits-and-atoms/left-time.png"], "F": ["/assets/bits-and-atoms/right-surface.png", "/assets/bits-and-atoms/right-position.png"]};
const options=[
 ['A','00',.5,.5,'Both blocks hold','The pulse briefly reduces the polarization in both blocks. Both recover after the pulse.'],
 ['D','10',2,.4,'Only the left block switches','The left side reverses while the right side recovers. The green strip near the notch has weak polarization.'],
 ['F','01',.4,2,'Only the right block switches','Swapping the lower electrode voltages reverses which block changes direction.'],
 ['B','11',2,2,'Both blocks switch','The simulated polarization in both blocks crosses zero at about 3.6 ns and settles near −0.197 C/m².']
];
let state=1,mode=0;
const plot=$('#fePlot'),modal=$('#lightbox');
function show(){
 const [code,bits,l,r,title,desc]=options[state],trace=code==='F'?'Profile across the cell':'Polarization over time';
 $('#feMode button:last-child').textContent=code==='F'?'Position':'Time';
 $('#runCode').textContent='Run '+code;
 for(const [i,v] of [l,r].entries()){
  $(i?'#rv':'#lv').textContent=v.toFixed(1)+' V';
  $(i?'#rp':'#lp').textContent=bits[i]==='1'?'−0.197':'+0.197';
 }
 $('#feLabel').textContent='COMSOL / Run '+code+' · '+bits;
 $('#writeTitle').textContent=title;
 $('#feCaption').textContent=desc;
 $('#plotType').textContent=(code==='D'||code==='F'?'The reported 40 ns values are line averages at mid-bridge height. ':'The 40 ns values are block averages. ')+(mode?(code==='F'?'COMSOL line profile at 40 ns. The horizontal axis is position in nanometres.':'COMSOL block averages over 0–40 ns. '+(code==='D'?'Blue is the left block and green is the right.':'The two curves overlap.')):'COMSOL surface at 40 ns. Check the colour bar for each run. Its range varies between plots.');
 plot.src=plots[code][mode];
 plot.alt='Run '+code+' · '+(mode?trace:'Polarization at 40 ns')+'. '+title+'.';
}
switcher('#bits',i=>{state=i;show()});
switcher('#feMode',i=>{mode=i;show()});
$('#expand').onclick=$('#plotButton').onclick=()=>{
 $('#largeImage').classList.remove('detailed');$('#largeImage').src=plot.src;$('#largeImage').alt=plot.alt;
 $('#dialogTitle').textContent=plot.alt;$('#zoomCaption').textContent=$('#plotType').textContent;
 modal.showModal();
};
document.querySelectorAll('.collage button').forEach(btn=>btn.addEventListener('click',()=>{
 const source=btn.querySelector('img'),target=$('#largeImage');
 target.classList.remove('detailed');target.src=source.src;target.alt=source.alt;
 $('#dialogTitle').textContent=btn.querySelector('.tagline').textContent;
 $('#zoomCaption').textContent=source.alt+' Select the image to zoom in or out.';
 modal.showModal();modal.scrollTo(0,0);
}));
$('#largeImage').onclick=()=>{$('#largeImage').classList.toggle('detailed');modal.scrollTo(0,0)};
$('#closePlot').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal&&(e.clientX<modal.getBoundingClientRect().left||e.clientX>modal.getBoundingClientRect().right||e.clientY<modal.getBoundingClientRect().top||e.clientY>modal.getBoundingClientRect().bottom))modal.close()};
show();
})();
