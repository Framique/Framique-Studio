/* FRAMIQUE: timeline header and page motion.
   The header shows the page as clips on an editing timeline, with a playhead
   that follows your scroll. GSAP runs one opening sequence and a slow drift
   on the two app titles. Nothing moves when Reduce motion is on. */
(()=>{
const $=id=>document.getElementById(id);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* timeline */
const bar=$('tline'),wrap=$('tl-clips'),head=$('tl-head');
if(bar&&wrap&&head){
 const list=[['intro','Intro'],['finder','Which app'],['frameflow','FrameFlow','ff'],['frame-editor','Frame Editor','fe'],['compare','Side by side'],['privacy','Privacy'],['roadmap','Roadmap'],['faq','FAQ']]
  .map(([id,name,c])=>({el:$(id),name,c})).filter(s=>s.el);
 list.forEach(s=>{
  const b=document.createElement('button');
  b.type='button';b.tabIndex=-1;b.className='clip'+(s.c?' '+s.c:'');b.textContent=s.name;
  b.addEventListener('click',()=>s.el.scrollIntoView({behavior:reduce?'auto':'smooth'}));
  wrap.appendChild(b);s.btn=b;
 });
 let start=0,total=1,ticking=false;
 const top=el=>el.getBoundingClientRect().top+scrollY;
 const layout=()=>{
  start=top(list[0].el);
  const end=top(list[list.length-1].el)+list[list.length-1].el.offsetHeight;
  total=Math.max(1,end-start);
  list.forEach((s,i)=>{const next=list[i+1];const h=(next?top(next.el):end)-top(s.el);s.top=top(s.el);s.btn.style.flex=Math.max(h,1)+' 1 0'});
  move();
 };
 const move=()=>{
  ticking=false;
  const at=scrollY+innerHeight*.4;
  const f=Math.min(1,Math.max(0,(at-start)/total));
  head.style.transform=`translateX(${f*bar.clientWidth}px)`;
  let cur=list[0];list.forEach(s=>{if(at>=s.top)cur=s});
  list.forEach(s=>s.btn.classList.toggle('on',s===cur));
 };
 addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(move)}},{passive:true});
 addEventListener('resize',layout);
 addEventListener('load',layout);
 if('ResizeObserver' in window)new ResizeObserver(layout).observe(document.body);
 layout();
}

/* GSAP motion */
if(reduce||!window.gsap)return;
const g=window.gsap;
if(window.ScrollTrigger)g.registerPlugin(window.ScrollTrigger);

const tl=g.timeline({defaults:{ease:'power3.out'}});
tl.from('.hero h1 .ln>span',{yPercent:112,duration:1.1,ease:'power4.out',stagger:.1})
  .from('.brandline',{autoAlpha:0,y:12,duration:.7},0)
  .from(['.hero .sub','.hero .row'],{autoAlpha:0,y:18,duration:.8,stagger:.08},.45)
  .from('.viewer',{autoAlpha:0,y:28,duration:1},.35)
  .from('.viewer .corner',{scale:2.2,autoAlpha:0,duration:.7,stagger:.06,ease:'back.out(2)'},.8)
  .from('.tline .head',{autoAlpha:0,duration:.6},.6);

if(window.ScrollTrigger){
 g.utils.toArray('.chap .big').forEach(el=>{
  g.fromTo(el,{xPercent:2},{xPercent:-2,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:.6}});
 });
}
})();
