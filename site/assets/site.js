{
const $=id=>document.getElementById(id);
const ic={
 text:'<path d="M4 6h16M4 12h10M4 18h13"/>',
 pause:'<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>',
 x:'<path d="M8 8l8 8M16 8l-8 8"/><circle cx="12" cy="12" r="9"/>',
 cam:'<rect x="3" y="7" width="13" height="10" rx="2"/><path d="M16 11l5-3v8l-5-3"/>',
 wave:'<path d="M3 12h2l2-6 3 12 3-9 2 5 2-2h4"/>',
 lang:'<path d="M4 5h8M8 3v2M6 5c0 4 3 7 6 8M10 5c0 4-3 7-6 8"/><path d="M13 21l4-9 4 9M14.5 18h5"/>',
 panel:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>',
 cc:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 10a2 2 0 1 0 0 4M17 10a2 2 0 1 0 0 4"/>',
 folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
 target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',
 sliders:'<path d="M4 8h10M18 8h2M4 16h4M12 16h8"/><circle cx="16" cy="8" r="2"/><circle cx="10" cy="16" r="2"/>',
 list:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
 clock:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
 music:'<path d="M9 18V6l10-2v12"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="16" r="2"/>',
 film:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 3v18M16 3v18M4 8h4M4 16h4M16 8h4M16 16h4"/>',
 dl:'<path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 20h14"/>',
 preview:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10.5 9.5v5l4-2.5z"/>',
 laptop:'<rect x="5" y="5" width="14" height="10" rx="1"/><path d="M3 19h18"/>'
};
const grid=(id,list)=>$(id).innerHTML=list.map(([i,t,d],n)=>{const no=String(n+1).padStart(2,'0');return `<div><button type="button" class="flip" aria-pressed="false" aria-label="${t}. Show what it does"><span class="face front"><span class="num" aria-hidden="true">${no}</span><span class="ico"><svg viewBox="0 0 24 24" aria-hidden="true">${ic[i]}</svg></span><span class="t">${t}</span><span class="more"><span class="h-mouse">Point here to see what it does</span><span class="h-touch">Tap to see what it does</span> <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg></span></span><span class="face back"><span class="num" aria-hidden="true">${no}</span><span class="t">${t}</span><span class="d">${d}</span><span class="more h-touch">Tap to flip back</span></span></button></div>`}).join('');
document.addEventListener('click',e=>{const f=e.target.closest('.flip');if(!f||matchMedia('(hover: hover)').matches)return;const on=f.getAttribute('aria-pressed')!=='true';f.setAttribute('aria-pressed',on);f.setAttribute('aria-label',f.querySelector('.front .t').textContent+(on?'. '+f.querySelector('.back .d').textContent+' Flip back':'. Show what it does'))});
grid('fe',[
 ['text','Edit by transcript','Select words in the transcript and delete them. The matching video and audio are cut, and you can undo any cut.'],
 ['pause','Remove silences','Choose how long a pause can be. Longer gaps are shortened to a natural length instead of being cut hard.'],
 ['x','Remove filler words','Finds “um”, “uh”, “like” and “you know” and shows each one. Keep or remove them one at a time or all at once.'],
 ['cam','Multicam switching','With two or more cameras, it cuts to whoever is talking. You can change any angle by hand.'],
 ['wave','Audio sync','Lines up each camera with the separate mic recording using the sound, so you don\'t need a clapper.'],
 ['lang','Telugu and English','Transcribes Telugu, English, and both mixed in one sentence, without forcing everything into English.'],
 ['panel','Premiere Pro panel','A panel inside Premiere Pro brings the finished cut in as a sequence, with every edit in place and nothing rendered.'],
 ['cc','Captions file','Saves the transcript as a captions file (SRT) that matches the final cut, for YouTube or Premiere Pro.'],
 ['folder','Saved projects','Each recording is kept as a project, so you can come back, change the cuts and send it again.']
]);
grid('ff',[
 ['cam','Camera presets','Choose Sony, Canon, Panasonic, Fujifilm, GoPro, DJI or iPhone, and get settings that suit that camera\'s files.'],
 ['target','Destination presets','Pick “For editing”, “For sharing” or “Smaller file”, and the format and quality are chosen to match.'],
 ['sliders','Settings for each file','Every file in the queue can go to a different format, resolution and quality.'],
 ['list','Batch queue','Add a whole memory card of clips and convert them in one go while you do something else.'],
 ['clock','History','See every past job and run any of them again with one click.'],
 ['music','Video and audio','Convert video, pull the audio out of a clip, or convert audio files on their own.'],
 ['film','Editing formats','ProRes for smooth editing, H.264 for sharing and HEVC for smaller files, with WAV and MP3 for audio.'],
 ['folder','Choose where files go','Save next to the originals or in a folder you pick, with clear file names.'],
 ['dl','Video downloader','Paste a YouTube or other video link and save it in up to 8K, or as an MP3. You name the file and choose where to save it, and it can go straight to Convert.'],
 ['preview','Preview that fits your video','The preview takes the shape of your clip, horizontal or vertical, so you see the whole picture before you convert.'],
 ['laptop','Mac and Windows','A native app for both, with the same features on each.']
]);
const stages=['Idea','Design','Building','Testing','Release'];
$('log').innerHTML=[['Frame Editor','Testing','The editor works end to end. We\'re now testing how cuts arrive inside Premiere Pro.',3],['FrameFlow','Released','FrameFlow is out for Mac and Windows. Download it from the FrameFlow section above.',4]]
 .map(([n,t,d,at])=>`<div class="tr-row"><b>${n}</b><span class="st-tag">${t}</span><p>${d}</p><div class="track" role="img" aria-label="${n}: stage ${at+1} of 5, ${t}">${stages.map((_,i)=>`<i class="${i<at?'on':i===at?'now':''}"></i>`).join('')}</div><div class="tl" aria-hidden="true">${stages.map(s=>`<span>${s}</span>`).join('')}</div></div>`).join('');
$('rm').innerHTML=[
 ['Now','In progress',[['Frame Editor','Testing how finished cuts arrive inside Premiere Pro, with every edit in place.'],['FrameFlow','Out now for Mac and Windows. Download it from the FrameFlow section.']]],
 ['Next','Coming up',[['Frame Editor','Wider testing on real podcasts and interviews, in Telugu and English.'],['FrameFlow','Signed installers so Mac and Windows open FrameFlow without a warning.']]],
 ['Later','Planned',[['Frame Editor','First public release.'],['FrameFlow','More camera presets.']]]
].map(([h,t,items])=>`<div class="col"><div class="ch"><b>${h}</b><span>${t}</span></div>${items.map(([a,d])=>`<div class="it"><h4>${a}</h4><p>${d}</p></div>`).join('')}</div>`).join('');
const qs=[
 ['What is the difference between the two apps?','Frame Editor cuts your recordings: it removes silences and filler words and sends the edit to Premiere Pro. FrameFlow converts files from one format to another. Many people will use FrameFlow first, then edit in Frame Editor.'],
 ['Do I need Premiere Pro?','Frame Editor is built to hand its cut to Premiere Pro, so you\'ll want it for the finishing work. FrameFlow doesn\'t need any other app.'],
 ['Which computers do they run on?','Frame Editor runs on a recent Mac, and Apple silicon works best because transcription runs on your own computer. FrameFlow runs on Macs with an Apple chip (M1 or newer) and on Windows PCs.'],
 ['Do I need an account for FrameFlow?','Yes. It is free. You sign in with your email, and you can reset your password or delete your account from inside the app.'],
 ['Are my files uploaded anywhere?','No. Transcription, cutting and conversion all happen on your own computer.'],
 ['Does Frame Editor work with Telugu?','Yes. It transcribes Telugu, English, and the two mixed together.'],
 ['Which cameras does FrameFlow support?','It has presets for Sony, Canon, Panasonic, Fujifilm, GoPro, DJI and iPhone, and it can convert files from other cameras too.'],
 ['How much will they cost?','Pricing for Frame Editor isn\'t set yet. We\'ll share it here before it\'s released.'],
 ['When can I try them?','FrameFlow is out now: download it from the FrameFlow section, for Mac or Windows. Frame Editor will be released when it finishes testing, and the roadmap above shows where it is right now.']
];
$('qs').innerHTML=qs.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('');

/* ---------- interactive details ---------- */
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt=t=>{t=Math.max(0,Math.round(t));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};

/* feature card numbers */

/* Frame Editor demo */
{
 const lines=[
  ['Ravi','A','~So, ~um, the first camera I bought was a used one. |1.8'],
  ['Anu','B','And you still shoot on it? ~Like, ~you ~know, today?'],
  ['Ravi','A','Every single week. |2.4 ~Uh, it has never let me down.'],
  ['Anu','B','That\'s the best kind of camera.']
 ];
 const st={fill:false,pause:false,cam:false,cut:new Set()};
 let id=0;
 $('fe-tx').innerHTML=lines.map(([who,cam,t])=>`<div class="ln cam${cam}" data-cam="${cam}"><span class="sp">${who}<b>Cam ${cam}</b></span><span class="wds">${t.split(' ').map(w=>{
   if(w[0]==='|')return `<span class="pz" data-s="${w.slice(1)}">${w.slice(1)} s pause</span>`;
   const f=w[0]==='~';const x=f?w.slice(1):w;return `<button type="button" class="w${f?' f':''}" data-i="${id++}">${x}</button>`}).join(' ')}</span></div>`).join('');
 const base=42*60+18;
 const render=()=>{
  document.querySelectorAll('#fe-tx .w').forEach(b=>{
   const auto=st.fill&&b.classList.contains('f');const cut=st.cut.has(b.dataset.i);
   b.classList.toggle('auto',auto&&!cut);b.classList.toggle('cut',cut);
   b.setAttribute('aria-pressed',cut||auto?'true':'false');
   b.setAttribute('aria-label',(cut||auto?'Cut: ':'')+b.textContent);
  });
  document.querySelectorAll('#fe-tx .pz').forEach(p=>{p.classList.toggle('short',st.pause);p.textContent=(st.pause?'0.4':p.dataset.s)+' s pause'});
  const saved=(st.fill?146:0)+(st.pause?372:0)+st.cut.size*0.4;
  $('fe-len').textContent=fmt(base-saved);
  $('fe-saved').textContent=saved?'−'+fmt(saved)+' saved':'';
  const segs=[[0,24,'A'],[26,22,'B'],[50,28,'A'],[80,20,'B']];
  const gaps=st.pause?[]:[[24,2],[48,2],[78,2]];
  $('fe-lane').querySelectorAll('u').forEach(u=>u.remove());
  $('fe-lane').insertAdjacentHTML('afterbegin',segs.map(([l,w,c])=>`<u class="${st.cam?(c==='A'?'a':'b'):''}" style="left:${l}%;width:${w}%"></u>`).join('')+gaps.map(([l,w])=>`<u class="g" style="left:${l}%;width:${w}%" title="Long pause"></u>`).join(''));
  $('fe-camlbl').textContent=st.cam?'Cam A and Cam B, following the speaker':'One camera';
 };
 document.querySelectorAll('#fe-demo .tg').forEach(b=>b.addEventListener('click',()=>{st[b.dataset.k]=!st[b.dataset.k];b.setAttribute('aria-pressed',st[b.dataset.k]);render()}));
 $('fe-tx').addEventListener('click',e=>{const b=e.target.closest('.w');if(!b)return;const i=b.dataset.i;st.cut.has(i)?st.cut.delete(i):st.cut.add(i);render()});
 render();
}

/* FrameFlow demo */
{
 const cams={Sony:['C0042.MP4','C0043.MP4'],Canon:['MVI_0118.MP4','MVI_0119.MP4'],Panasonic:['P1000231.MOV','P1000232.MOV'],Fujifilm:['DSCF4410.MOV','DSCF4411.MOV'],GoPro:['GX010118.MP4','GX020118.MP4'],DJI:['DJI_0042.MP4','DJI_0043.MP4'],iPhone:['IMG_2210.MOV','IMG_2211.MOV']};
 const dests={'For editing':{f:'ProRes 422',v:'Same size and frame rate',a:'Uncompressed audio',x:'.mov'},'For sharing':{f:'H.264',v:'1080p',a:'AAC audio',x:'.mp4'},'Smaller file':{f:'HEVC',v:'Same size, smaller file',a:'AAC audio',x:'.mp4'}};
 const st={cam:'Sony',dest:'For editing'};
 const chips=(el,list,key)=>{$(el).innerHTML=list.map(n=>`<button type="button" class="chip" role="radio" aria-checked="${st[key]===n}" data-v="${n}">${n}</button>`).join('');
  $(el).addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;st[key]=b.dataset.v;$(el).querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-checked',c===b));render(true)});
  $(el).addEventListener('keydown',e=>{if(!['ArrowRight','ArrowLeft'].includes(e.key))return;const bs=[...$(el).querySelectorAll('.chip')];let i=bs.findIndex(c=>c.dataset.v===st[key]);i=(i+(e.key==='ArrowRight'?1:bs.length-1))%bs.length;bs[i].click();bs[i].focus();e.preventDefault()});};
 chips('ff-cam',Object.keys(cams),'cam');chips('ff-dest',Object.keys(dests),'dest');
 const files=()=>[...cams[st.cam],'Interview audio.wav'];
 const render=flash=>{
  const d=dests[st.dest];
  $('ff-short').textContent=d.f;
  $('ff-res').innerHTML=[['Format',d.f],['Video',d.v],['Audio',d.a],['Saved as',d.x+' next to the originals']].map(([k,v])=>`<div class="${flash?'flash':''}"><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  $('ff-q').innerHTML=files().map(n=>{const out=n.endsWith('.wav')?(st.dest==='For editing'?'WAV':'MP3'):d.f;return `<div class="qi"><b>${n} → ${out}</b><span>Waiting</span><div class="bar"><i></i></div></div>`}).join('');
  $('ff-go').disabled=false;$('ff-go').textContent='Convert example files';
 };
 $('ff-go').addEventListener('click',()=>{
  const items=[...$('ff-q').children];$('ff-go').disabled=true;$('ff-go').textContent='Converting…';
  items.forEach(q=>{q.classList.remove('done');q.querySelector('i').style.width='0';q.querySelector('span').textContent='Waiting'});
  let k=0;const step=()=>{if(k>=items.length){$('ff-go').disabled=false;$('ff-go').textContent='Run again';return}
   const q=items[k];let p=0;const t=setInterval(()=>{p=Math.min(100,p+(reduce?100:7+Math.random()*9));q.querySelector('i').style.width=p+'%';q.querySelector('span').textContent=Math.round(p)+'%';
    if(p>=100){clearInterval(t);q.classList.add('done');q.querySelector('span').textContent='Done';k++;step()}},reduce?10:90)};
  step();
 });
 render(false);
}

/* roadmap stage tips */
{
 const tips={Idea:'What the app should do and who it is for.',Design:'How it looks and works, screen by screen.',Building:'Writing the app and getting each feature working.',Testing:'Using it on real recordings and fixing what breaks.',Release:'Ready for anyone to download and use.'};
 document.querySelectorAll('.tl').forEach(t=>t.removeAttribute('aria-hidden'));
 document.querySelectorAll('.tl span').forEach(s=>{const t=tips[s.textContent];if(t){s.dataset.tip=t;s.tabIndex=0;s.setAttribute('aria-label',s.textContent+': '+t)}});
}

/* scroll: progress bar, back to top, active link */
{
 const prog=$('prog'),top=$('totop');
 const onScroll=()=>{const h=document.documentElement;const f=h.scrollTop/(h.scrollHeight-h.clientHeight||1);prog.style.transform=`scaleX(${f})`;top.classList.toggle('show',h.scrollTop>900)};
 addEventListener('scroll',onScroll,{passive:true});onScroll();
 const links=[...document.querySelectorAll('nav a')];
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}}),{rootMargin:'-45% 0px -50% 0px'});
 ['frame-editor','frameflow','roadmap','faq'].forEach(id=>$(id)&&io.observe($(id)));
}

/* reveal on scroll */
{
 const els=[...document.querySelectorAll('.split,.fg>div,.wt,.tc,.track-card,.rm .col,#qs,.toc,.fcard,.calc2,.cmp')];
 if(!reduce&&'IntersectionObserver' in window){
  els.forEach(e=>e.classList.add('rv'));
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
  els.forEach(e=>io.observe(e));
 }
 const tc=document.querySelector('.track-card');
 const io2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){tc.classList.add('in');io2.disconnect()}}),{threshold:.3});
 io2.observe(tc);
}

/* ---------- more ---------- */
/* which app helper */
{
 const st={job:'edit',os:'mac'};
 const out=()=>{
  let k,h,p,go;
  if(st.job==='edit'&&st.os==='mac'){h='Frame Editor';p='It cuts your recording by its transcript and sends the finished edit to Premiere Pro. It is in testing now.';go=[['#frame-editor','See Frame Editor'],['#roadmap','When can I try it?']]}
  else if(st.job==='edit'){h='Frame Editor, on a Mac';p='Frame Editor runs on a Mac only, for now. FrameFlow will work on Windows if you also need to convert files.';go=[['#frame-editor','See Frame Editor'],['#frameflow','See FrameFlow']]}
  else if(st.job==='convert'){h='FrameFlow';p='It converts every file your camera shoots, on '+(st.os==='mac'?'your Mac':'Windows')+'. It is out now.';go=[['#ff-download','Download FrameFlow'],['#frameflow','See FrameFlow']]}
  else if(st.os==='mac'){h='Both apps';p='Convert your footage with FrameFlow first, then cut it in Frame Editor and finish in Premiere Pro.';go=[['#frame-editor','See Frame Editor'],['#frameflow','See FrameFlow']]}
  else{h='FrameFlow now, Frame Editor on a Mac';p='FrameFlow works on Windows. Frame Editor runs on a Mac only, for now.';go=[['#frameflow','See FrameFlow'],['#frame-editor','See Frame Editor']]}
  const f=$('fres');f.innerHTML=`<span class="k">We suggest</span><h3>${h}</h3><p>${p}</p><div class="go">${go.map(([u,t],i)=>`<a class="${i?'alt':''}" href="${u}">${t}</a>`).join('')}</div>`;
  f.classList.remove('pop');void f.offsetWidth;f.classList.add('pop');
 };
 document.querySelectorAll('.fcard .chips').forEach(g=>{
  g.addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;st[g.dataset.q]=b.dataset.v;g.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-checked',c===b));out()});
  g.addEventListener('keydown',e=>{if(!['ArrowRight','ArrowLeft'].includes(e.key))return;const bs=[...g.querySelectorAll('.chip')];let i=bs.findIndex(c=>c.getAttribute('aria-checked')==='true');i=(i+(e.key==='ArrowRight'?1:bs.length-1))%bs.length;bs[i].click();bs[i].focus();e.preventDefault()});
 });
 out();
}

/* walkthroughs: auto-play while visible, click a step to pick it */
const PLAY='<svg viewBox="0 0 10 10"><path d="M2 1l7 4-7 4z"/></svg>Play',PAUSE='<svg viewBox="0 0 10 10"><path d="M2 1h2v8H2zM6 1h2v8H6z"/></svg>Pause';
document.querySelectorAll('.wave').forEach(w=>{let s=+w.dataset.s*7.3;w.innerHTML=Array.from({length:+w.dataset.n},(_,k)=>{const v=Math.abs(Math.sin(k*.55+s)*.6+Math.sin(k*1.7+s*2)*.4);return `<i style="height:${Math.round(30+v*70)}%"></i>`}).join('')});
document.querySelectorAll('.wt').forEach(box=>{
 const bs=[...box.querySelectorAll('.wt-st')],scs=[...box.querySelectorAll('.sc')],now=box.querySelector('.now'),pb=box.querySelector('.wt-pause');
 const dur=parseFloat(getComputedStyle(box).getPropertyValue('--dur'))*1000||5000;
 let i=0,timer=null,visible=false,playing=!reduce;
 const set=n=>{i=n;bs.forEach((b,k)=>{b.setAttribute('aria-selected',k===n);b.classList.toggle('done',k<n)});scs.forEach((c,k)=>c.classList.toggle('on',k===n));now.textContent=bs[n].querySelector('b').textContent;
  const pg=bs[n].querySelector('.pg');pg.style.animation='none';pg.offsetWidth;pg.style.animation=''};
 const run=()=>{clearInterval(timer);box.classList.toggle('playing',playing&&visible);pb.innerHTML=playing?PAUSE:PLAY;pb.setAttribute('aria-label',playing?'Pause the walkthrough':'Play the walkthrough');if(playing&&visible)timer=setInterval(()=>set((i+1)%bs.length),dur)};
 bs.forEach((b,k)=>b.addEventListener('click',()=>{playing=false;set(k);run()}));
 box.querySelector('.wt-list').addEventListener('keydown',e=>{if(!['ArrowDown','ArrowUp','ArrowRight','ArrowLeft'].includes(e.key))return;const n=(i+(/Down|Right/.test(e.key)?1:bs.length-1))%bs.length;bs[n].click();bs[n].focus();e.preventDefault()});
 pb.addEventListener('click',()=>{playing=!playing;if(playing)set((i+1)%bs.length);run()});
 set(0);run();
 new IntersectionObserver(es=>es.forEach(e=>{const was=visible;visible=e.isIntersecting;if(visible&&!was&&playing)set(0);run()}),{threshold:.45}).observe(box);
});

/* logo: the orange frame follows the mouse like a magnifier */
{
 const a=$('hdr-logo'),sv=a.querySelector('svg'),els=[...sv.querySelectorAll('.fqmove')],base=els.map(e=>e.getAttribute('transform'));
 let cur=0,goal=0,raf=0;
 const draw=()=>{cur+=(goal-cur)*.16;if(Math.abs(goal-cur)<.3)cur=goal;els.forEach((e,k)=>e.setAttribute('transform',`translate(${cur.toFixed(1)} 0) `+base[k]));raf=cur===goal?0:requestAnimationFrame(draw)};
 const go=v=>{goal=v;if(!raf)raf=requestAnimationFrame(draw)};
 if(!reduce){
  a.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=sv.getBoundingClientRect();const x=95+(e.clientX-r.left)/r.width*1015;go(Math.max(-660,Math.min(250,x-804)))});
  a.addEventListener('pointerleave',()=>go(0));
 }
}

/* FrameFlow download: suggest the file for this computer */
{
 const ua=navigator.userAgent,pl=(navigator.userAgentData&&navigator.userAgentData.platform)||navigator.platform||'';
 let os=/Win/i.test(pl+ua)?'win':/Mac/i.test(pl+ua)&&!/iPhone|iPad/.test(ua)?'mac':'';
 const mark=k=>{const b=document.querySelector(`.dlb[data-os="${k}"]`);if(b)b.classList.add('sug')};
 if(os==='win')mark('win');
 else if(os==='mac'){
  let arm=null;try{const gl=document.createElement('canvas').getContext('webgl');const d=gl&&gl.getExtension('WEBGL_debug_renderer_info');const r=d?gl.getParameter(d.UNMASKED_RENDERER_WEBGL):'';if(/Apple M|Apple GPU/i.test(r))arm=true;else if(/Intel/i.test(r))arm=false}catch(e){}
  if(navigator.userAgentData&&navigator.userAgentData.getHighEntropyValues)navigator.userAgentData.getHighEntropyValues(['architecture']).then(v=>{if(v.architecture==='arm')mark('mac-arm')}).catch(()=>{if(arm!==false)mark('mac-arm')});
  else if(arm!==false)mark('mac-arm');
 }
}

/* time calculator */
{
 const ratio=(6*60+12+2*60+26)/(42*60+18),MAX=180;
 const r=$('calc-r'),B=$('c2-before'),A=$('c2-after'),pre=[...document.querySelectorAll('.c2-pre button')];
 const hash=k=>{const x=Math.sin(k*12.9898+3.1)*43758.5453;return x-Math.floor(x)};
 const hs=Array.from({length:MAX},(_,k)=>Math.round(30+Math.abs(Math.sin(k*.45)*.55+Math.sin(k*1.9)*.45)*70));
 const bars=hs.map(h=>`<i style="--h:${h}%"></i>`).join('');B.innerHTML=bars;A.innerHTML=bars;
 const bi=[...B.children],ai=[...A.children];
 const mmss=m=>m>=60?Math.floor(m/60)+':'+String(m%60).padStart(2,'0')+':00':m+':00';
 const upd=()=>{const m=+r.value,cut=Math.round(m*ratio),left=m-cut;
  const order=Array.from({length:m},(_,k)=>k).sort((a,b)=>hash(a)-hash(b)),cs=new Set(order.slice(0,cut));
  for(let k=0;k<MAX;k++){const on=k<m,x=cs.has(k);[bi[k],ai[k]].forEach(el=>{el.classList.toggle('off',!on);el.classList.toggle('x',on&&x)})}
  B.style.width=(m/MAX*100)+'%';A.style.width=(left/MAX*100)+'%';
  $('calc-in').textContent=m>=60?(m/60).toFixed(m%60?2:0).replace(/\.?0+$/,'')+(m===60?' hour':' hours')+' · '+m+' min':m+' min';
  $('calc-cut').textContent=cut+' min';$('calc-left').textContent=left+' min';$('calc-pc').textContent=Math.round(cut/m*100)+'%';
  $('c2-bt').textContent=mmss(m);$('c2-at').textContent=mmss(left);
  pre.forEach(b=>b.setAttribute('aria-pressed',+b.dataset.m===m));
  r.setAttribute('aria-valuetext',m+' minutes, about '+cut+' minutes of pauses and filler words')};
 r.addEventListener('input',upd);pre.forEach(b=>b.addEventListener('click',()=>{r.value=b.dataset.m;upd()}));upd();
}

/* comparison column highlight */
{
 const t=document.querySelector('.cmp');
 t.addEventListener('pointerover',e=>{const c=e.target.closest('[data-c]');t.querySelectorAll('[data-c]').forEach(x=>x.classList.toggle('hl',!!c&&x.dataset.c===c.dataset.c))});
 t.addEventListener('pointerleave',()=>t.querySelectorAll('.hl').forEach(x=>x.classList.remove('hl')));
}

/* FAQ search */
{
 const inp=$('qfind');const items=[...document.querySelectorAll('#qs details')];
 items.forEach(d=>{d.dataset.q=d.querySelector('summary').textContent;d.dataset.a=d.querySelector('p').textContent});
 const esc=x=>x.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 const mark=(t,q)=>{if(!q)return esc(t);const i=t.toLowerCase().indexOf(q);return i<0?esc(t):esc(t.slice(0,i))+'<mark>'+esc(t.slice(i,i+q.length))+'</mark>'+esc(t.slice(i+q.length))};
 inp.addEventListener('input',()=>{const q=inp.value.trim().toLowerCase();let n=0;
  items.forEach(d=>{const hit=!q||(d.dataset.q+' '+d.dataset.a).toLowerCase().includes(q);d.hidden=!hit;if(hit)n++;
   d.querySelector('summary').innerHTML='<span>'+mark(d.dataset.q,q)+'</span>';d.querySelector('p').innerHTML=mark(d.dataset.a,q);d.open=!!q&&hit&&d.dataset.a.toLowerCase().includes(q)});
  $('qnone').hidden=n>0});
}

/* active nav also for new sections */
}

/* What's new: read the newest FrameFlow update notes from the public release file */
{
 const ver=document.getElementById('ff-ver'),list=document.getElementById('ff-notes');
 if(ver&&list&&window.fetch){
  fetch('https://raw.githubusercontent.com/Framique/FrameFlow-Downloads/main/latest.json',{credentials:'omit',referrerPolicy:'no-referrer'})
   .then(r=>r.ok?r.json():null).then(d=>{
    if(!d||typeof d.version!=='string'||!/^\d+(\.\d+){1,3}$/.test(d.version)||typeof d.notes!=='string')return;
    const notes=d.notes.split('\n').map(l=>l.replace(/^\s*[-*]\s*/,'').trim()).filter(Boolean).slice(0,6).map(l=>l.slice(0,160));
    if(!notes.length)return;
    ver.textContent={'0.6.9':'0.6.8.1','0.6.10':'0.6.8.2'}[d.version]||d.version;
    list.replaceChildren(...notes.map(t=>{const li=document.createElement('li');li.textContent=t;return li}));
   }).catch(()=>{});
 }
}

/* Visit and download totals for the FRAMIQUE admin panel. Only adds one to today's total:
   no cookies and nothing about the visitor. Counted once per browser tab, on the real address only. */
if(location.hostname==='framiquestudio.com'&&!navigator.webdriver&&!navigator.globalPrivacyControl){
 const count=what=>fetch('https://feqyjlhpyiiyzmyrktnu.supabase.co/rest/v1/rpc/count_site',{method:'POST',keepalive:true,credentials:'omit',referrerPolicy:'no-referrer',headers:{apikey:'sb_publishable_b3Sn80nJAFEKhh8uyJdTtA_8mY8CmRN','Content-Type':'application/json'},body:JSON.stringify({what})}).catch(()=>{});
 let seen=false;try{seen=sessionStorage.getItem('counted')==='1';sessionStorage.setItem('counted','1')}catch(e){}
 if(!seen)count('visit');
 document.addEventListener('click',e=>{const a=e.target.closest('#ff-download a');if(a)count({'mac-arm':'mac',win:'windows'}[a.dataset.os]||'github')});
}

/* Feature cards: a soft whoosh when a card flips. Made in the browser (no sound file).
   Browsers only allow sound after the visitor's first click, tap or key press on the page. */
{
 const AC=window.AudioContext||window.webkitAudioContext;
 const sb=document.getElementById('sndbtn');
 if(!AC){if(sb)sb.hidden=true}else{
  let ctx=null,noise=null,last=-1,on=true,heard=false;try{on=localStorage.getItem('fq-sound')!=='off'}catch(e){}
  const unlock=()=>{if(!ctx){ctx=new AC();const n=ctx.createBuffer(1,ctx.sampleRate*.5,ctx.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;noise=n}if(ctx.state==='suspended')ctx.resume()};
  ['pointerdown','pointerup','mousedown','click','keydown','touchend'].forEach(ev=>addEventListener(ev,unlock,{passive:true,capture:true}));
  const whoosh=(back)=>{
   if(!on||!ctx||ctx.state!=='running')return;const t=ctx.currentTime;if(t-last<.12)return;last=t;heard=true;
   const len=back?.24:.32,vol=back?.55:1;
   const src=ctx.createBufferSource();src.buffer=noise;
   const f=ctx.createBiquadFilter();f.type='bandpass';f.Q.value=1.4;
   f.frequency.setValueAtTime(back?2200:500,t);f.frequency.exponentialRampToValueAtTime(back?600:2600,t+len);
   const g=ctx.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+len*.45);g.gain.exponentialRampToValueAtTime(.0001,t+len);
   src.connect(f).connect(g).connect(ctx.destination);src.start(t);src.stop(t+len+.02);
   if(!back){const o=ctx.createOscillator(),og=ctx.createGain();o.type='triangle';o.frequency.setValueAtTime(900,t+len*.8);o.frequency.exponentialRampToValueAtTime(320,t+len*.8+.05);
    og.gain.setValueAtTime(.0001,t+len*.8);og.gain.exponentialRampToValueAtTime(.25,t+len*.8+.005);og.gain.exponentialRampToValueAtTime(.0001,t+len*.8+.07);
    o.connect(og).connect(ctx.destination);o.start(t+len*.8);o.stop(t+len*.8+.08)}
  };
  const hover=matchMedia('(hover: hover)');
  document.querySelectorAll('.fg').forEach(fg=>{
   fg.addEventListener('pointerover',e=>{if(!hover.matches||e.pointerType!=='mouse')return;const c=e.target.closest('.fg>div');if(c&&!c.contains(e.relatedTarget))whoosh(false)});
   fg.addEventListener('pointerout',e=>{if(!hover.matches||e.pointerType!=='mouse')return;const c=e.target.closest('.fg>div');if(c&&!c.contains(e.relatedTarget))whoosh(true)});
  });
  document.addEventListener('click',e=>{const f=e.target.closest('.flip');if(f&&!hover.matches){unlock();whoosh(f.getAttribute('aria-pressed')!=='true')}});
  const showBtn=()=>{if(!sb)return;sb.setAttribute('aria-pressed',on);sb.setAttribute('aria-label',on?'Card sounds on':'Card sounds off')};showBtn();
  if(sb)sb.addEventListener('click',async()=>{if(!(on&&!heard)){on=!on;try{localStorage.setItem('fq-sound',on?'on':'off')}catch(e){}showBtn()}if(on){unlock();try{await ctx.resume()}catch(e){}last=-1;whoosh(false)}});
  document.addEventListener('focusin',e=>{if(e.target.matches&&e.target.matches('.flip:focus-visible'))whoosh(false)});
 }
}
