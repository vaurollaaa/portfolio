// @ts-nocheck
import { CATEGORIES, PROJECTS, SKILLS } from "./data";

export function initKitchen(){
  var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine=window.matchMedia&&matchMedia('(pointer:fine)').matches;
  $('#yr').textContent=new Date().getFullYear();

  /* ---- nav ---- */
  var burger=$('#burger'),links=$('#links');
  burger.addEventListener('click',function(){var o=links.classList.toggle('open');burger.setAttribute('aria-expanded',String(o))});
  $$('#links a').forEach(function(a){a.addEventListener('click',function(){links.classList.remove('open');burger.setAttribute('aria-expanded','false')})});

  /* ---- toast / fx ---- */
  var toast=$('#toast'),tt;
  function say(m){toast.textContent=m;toast.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('show')},2600)}
  $('#cvBtn')?.addEventListener('click', (e) => {
  e.preventDefault();
  const a = document.createElement('a');
  a.href = '/Vaurolla_Azzahra_CV.pdf';
  a.download = 'Vaurolla_Azzahra_CV.pdf';
  document.body.appendChild(a); a.click(); a.remove();
});
  $('#cvTop').addEventListener('click',function(){$('#cvBtn').click()});
  function fx(src,x,y,size,frames,dur){
    if(reduce)return;var i=document.createElement('img');i.src=src;i.alt='';i.className='fx';
    i.style.cssText+='left:'+(x-size/2)+'px;top:'+(y-size/2)+'px;width:'+size+'px;height:auto';
    document.body.appendChild(i);var a=i.animate(frames,{duration:dur,easing:'cubic-bezier(.2,.7,.3,1)',fill:'forwards'});
    a.onfinish=function(){i.remove()};
  }
  function burst(x,y,n){
    if(reduce)return;n=n||9;
    for(var k=0;k<n;k++){
      var ang=Math.random()*Math.PI*2,d=50+Math.random()*90,s=26+Math.random()*26;
      fx('/assets/crumbs.svg',x,y,s,[{transform:'translate(0,0) rotate(0deg) scale(.4)',opacity:1},{transform:'translate('+Math.cos(ang)*d+'px,'+(Math.sin(ang)*d+40)+'px) rotate('+(Math.random()*360)+'deg) scale(1)',opacity:0}],900+Math.random()*400);
    }
  }
  if(fine&&!reduce){
    document.addEventListener('pointerdown',function(e){
      if(e.target.closest('#overlay,#modal'))return;
      fx('/assets/flour-burst.svg',e.clientX,e.clientY,70,[{transform:'scale(.3)',opacity:.95},{transform:'scale(1.5)',opacity:0}],650);
    });
  }

  /* ---- time of day in the kitchen ---- */
  var hero=$('#home'),win=$('#winImg'),light=$('#lightImg');
  var skies={day:['/assets/hero-2-window.svg','/assets/hero-3-light.svg'],sunset:['/assets/hero-2-window-sunset.svg','/assets/hero-3-light-sunset.svg'],night:['/assets/hero-2-window-night.svg',null]};
  Object.keys(skies).forEach(function(k){skies[k].forEach(function(s){if(s){var i=new Image();i.src=s}})});
  function setTime(t){
    hero.dataset.time=t;win.src=skies[t][0];
    if(skies[t][1]){light.src=skies[t][1];light.classList.remove('nightonly');light.style.display=''}else{light.style.display='none'}
    $$('.tod button').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.t===t))});
  }
  $$('.tod button').forEach(function(b){b.addEventListener('click',function(){setTime(b.dataset.t)})});
  var h=new Date().getHours();setTime(h>=19||h<5?'night':(h>=16?'sunset':'day'));

  /* ---- parallax + dust ---- */
  var scene=$('#scene');
  if(fine&&!reduce){
    var raf=0,tx=0,ty=0;
    hero.addEventListener('pointermove',function(e){
      var r=hero.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*2;ty=((e.clientY-r.top)/r.height-.5)*2;
      if(!raf)raf=requestAnimationFrame(function(){raf=0;scene.style.setProperty('--mx',tx.toFixed(3));scene.style.setProperty('--my',ty.toFixed(3))});
    });
    hero.addEventListener('pointerleave',function(){scene.style.setProperty('--mx',0);scene.style.setProperty('--my',0)});
  }
  if(!reduce){
    var m=$('#motes'),html='';
    for(var i=0;i<16;i++){html+='<span class="mote" style="left:'+(26+Math.random()*50)+'%;top:'+(25+Math.random()*60)+'%;--d:'+(6+Math.random()*7).toFixed(1)+'s;--dl:-'+(Math.random()*8).toFixed(1)+'s;--dx:'+(Math.random()*60-30).toFixed(0)+'px"></span>'}
    m.innerHTML=html;
  }

  /* ---- book sounds (synthesized, no audio files) ---- */
  var bac=null;
  function bookCtx(){bac=bac||new (window.AudioContext||window.webkitAudioContext)();if(bac.state==='suspended')bac.resume();return bac}
  function paperNoise(c,dur){var n=Math.floor(c.sampleRate*dur),b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(var i=0;i<n;i++)d[i]=Math.random()*2-1;return b}
  function swish(c,t,dur,f0,f1,vol){
    var s=c.createBufferSource();s.buffer=paperNoise(c,dur);
    var bp=c.createBiquadFilter();bp.type='bandpass';bp.Q.value=.9;
    bp.frequency.setValueAtTime(f0,t);bp.frequency.exponentialRampToValueAtTime(f1,t+dur);
    var g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+dur*.25);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
    s.connect(bp);bp.connect(g);g.connect(c.destination);s.start(t);s.stop(t+dur);
  }
  function thump(c,t,vol){
    var o=c.createOscillator(),g=c.createGain();o.type='sine';
    o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(55,t+.12);
    g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+.16);
    o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.18);
  }
  function bookOpenSound(){try{var c=bookCtx(),t=c.currentTime;
    thump(c,t,.35);swish(c,t+.02,.2,500,1800,.22);      /* cover lifts */
    swish(c,t+.34,.45,900,3500,.3);swish(c,t+.5,.14,2500,5200,.14); /* pages fan open */
  }catch(e){}}
  function bookCloseSound(){try{var c=bookCtx(),t=c.currentTime;
    swish(c,t,.22,3200,700,.2);thump(c,t+.17,.32);
  }catch(e){}}

  /* ---- book overlay ---- */
  var ov=$('#overlay'),lastFocus=null,openT=0;
  function openBook(){
    lastFocus=document.activeElement;bookOpenSound();ov.hidden=false;document.body.style.overflow='hidden';ov.classList.remove('open');
    void ov.offsetWidth;clearTimeout(openT);openT=setTimeout(function(){ov.classList.add('open')},reduce?0:350);
    $('#bkClose').focus();
  }
  function closeBook(){bookCloseSound();ov.classList.remove('open');ov.hidden=true;document.body.style.overflow='';if(lastFocus&&lastFocus.focus)lastFocus.focus()}
  $('#bookBtn').addEventListener('click',openBook);$('#openBook').addEventListener('click',openBook);
  $('#bkClose').addEventListener('click',closeBook);
  ov.addEventListener('click',function(e){if(e.target===ov)closeBook()});
  $$('#overlay .bk-right a').forEach(function(a){a.addEventListener('click',function(){ov.hidden=true;ov.classList.remove('open');document.body.style.overflow=''})});

  /* ---- project modal ---- */
  var data=PROJECTS;
  var catLabel={};CATEGORIES.forEach(function(c){catLabel[c.key]=c.label});

  var modal=$('#modal'),mLast=null;
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
  function sec(body,title,node){var w=el('section','cs');w.appendChild(el('h4',null,title));w.appendChild(node);body.appendChild(w)}
  function list(items){var ul=el('ul');items.forEach(function(x){ul.appendChild(el('li',null,x))});return ul}
  function openProject(id){
    var p=data.filter(function(x){return x.id===id})[0];if(!p)return;mLast=document.activeElement;
    $('#mEyebrow').textContent=p.cats.map(function(k){return catLabel[k]}).join(' \u00b7 ');
    $('#mTitle').textContent=p.title;$('#mIntro').textContent=p.tagline;
    var b=$('#mBody');b.innerHTML='';
    var badges=[p.role,p.duration,p.team,p.status].filter(Boolean);
    if(badges.length){var bd=el('div','badges');badges.forEach(function(x){bd.appendChild(el('span','badge',x))});b.appendChild(bd)}
    if(p.problem)sec(b,'The problem',el('p',null,p.problem));
    if(p.solution)sec(b,'The solution',el('p',null,p.solution));
    if(p.images&&p.images.length){var g=el('div','gallery'+(p.wideImages?' wide':'')+(p.heroImages?' hero-shot':''));p.images.forEach(function(x){var fg=el('figure'),im2=el('img');im2.src=x.src;im2.alt=x.alt;fg.appendChild(im2);fg.appendChild(el('figcaption',null,x.alt));g.appendChild(fg)});sec(b,'App screenshots',g)}
    if(p.userFlow){var uf=el('ol');p.userFlow.forEach(function(x){uf.appendChild(el('li',null,x))});sec(b,p.userFlowLabel||'Rental flow',uf)}
    if(p.flow&&p.flow.length){var ol=el('ol','flow');p.flow.forEach(function(x){ol.appendChild(el('li',null,x))});sec(b,'Architecture & flow',ol)}
    if(p.image){var im=el('img','shot');im.src=p.image;im.alt=p.title+' diagram';im.loading='lazy';b.appendChild(im)}
    if(p.results&&p.results.length){var m=el('div','metrics');p.results.forEach(function(r){var d=el('div','metric');d.appendChild(el('b',null,r.v));d.appendChild(el('span',null,r.l));m.appendChild(d)});sec(b,'Results',m)}
    if(p.highlights&&p.highlights.length)sec(b,'Highlights',list(p.highlights));
    if(p.stack&&p.stack.length){var t=el('div','tags');p.stack.forEach(function(x){t.appendChild(el('span','pill',x))});sec(b,'Tech stack',t)}
    var L=p.links||{};if(L.github||L.demo){var row=el('div','links-row');
      if(L.github){var a=el('a','btn dark','View on GitHub');a.href=L.github;a.target='_blank';a.rel='noopener noreferrer';row.appendChild(a)}
      if(L.demo){var d2=el('a','btn','Live demo');d2.href=L.demo;d2.target='_blank';d2.rel='noopener noreferrer';row.appendChild(d2)}
      b.appendChild(row)}
    modal.hidden=false;document.body.style.overflow='hidden';$('#mClose').focus();$('.panel',modal).scrollTop=0;
  }
  function closeModal(){modal.hidden=true;document.body.style.overflow='';if(mLast&&mLast.focus)mLast.focus()}
  /* ---- project filters ---- */
  var chips=$$('.chip'),cards=$$('#cards .card'),noMatch=$('#noMatch');
  chips.forEach(function(c){c.addEventListener('click',function(){
    var f=c.dataset.f,shown=0;
    chips.forEach(function(x){x.setAttribute('aria-pressed',x===c?'true':'false')});
    cards.forEach(function(card){var ok=f==='all'||card.dataset.cats.split(' ').indexOf(f)>-1;card.hidden=!ok;if(ok)shown++});
    if(noMatch)noMatch.hidden=shown>0;
  })});
  $$('[data-project]').forEach(function(b){b.addEventListener('click',function(){openProject(b.dataset.project)})});
  $('#mClose').addEventListener('click',closeModal);
  modal.addEventListener('click',function(e){if(e.target===modal)closeModal()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){if(!modal.hidden)closeModal();else if(!ov.hidden)closeBook()}});

  /* ---- pantry ---- */
  var skills=SKILLS;

  function showSkill(k,animate){
    var s=skills[k];$('#ckTitle').textContent=s[0];$('#ckText').textContent=s[1];
    var ul=$('#ckList');ul.innerHTML='';
    s[2].forEach(function(x,i){var li=document.createElement('li');li.textContent=x;li.style.setProperty('--i',i);if(!animate)li.style.animation='none';ul.appendChild(li)});
    $$('#jars .jarbtn').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.k===k))});
  }
  $$('#jars .jarbtn').forEach(function(b){b.addEventListener('click',function(){showSkill(b.dataset.k,true)})});
  showSkill('data',false);

  /* ---- mascot ---- */
  var mImg=$('#mascotImg'),bub=$('#bubble'),bt=$('#bubbleTxt'),bTimer=0,cur='';
  function mascotSay(t,pose){
    bt.textContent=t;bub.classList.add('show');clearTimeout(bTimer);bTimer=setTimeout(function(){bub.classList.remove('show')},4200);
    if(pose)mImg.src='/assets/mascot-egg-'+pose+'.svg';
  }
  var quips=['Cracking good work, right?','I am an egg. Eggs are underrated.','Click the cupcake. Trust me.','Whisk takers, recipe makers.','Try typing "bake".'];
  var qi=0;
  $('#mascot').addEventListener('click',function(e){
    var r=e.currentTarget.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
    mImg.src='/assets/mascot-egg-cracked.svg';burst(cx,cy,12);mascotSay(quips[qi++%quips.length]);
    setTimeout(function(){mImg.src='/assets/mascot-egg-'+(cur||'wave')+'.svg'},1600);
  });

  /* ---- sections: nav highlight + mascot lines ---- */
  var secs=$$('main > section'),firstSeen=true;
  var io=new IntersectionObserver(function(es){
    es.forEach(function(en){
      if(!en.isIntersecting)return;var s=en.target;
      $$('#links a').forEach(function(a){a.classList.toggle('on',a.dataset.s===s.id)});
      cur=s.dataset.pose||'wave';
      if(firstSeen){firstSeen=false;setTimeout(function(){mascotSay(s.dataset.say,cur)},1200)}else{mascotSay(s.dataset.say,cur)}
    });
  },{rootMargin:'-45% 0px -50% 0px'});
  secs.forEach(function(s){io.observe(s)});

  /* ---- reveals ---- */
  var rio=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');rio.unobserve(en.target)}})},{threshold:.12});
  $$('.rv').forEach(function(el){rio.observe(el)});

  /* ---- counter props slide in (watch the counter itself: a prop parked off-screen never "intersects") ---- */
  var counter=$('#recipes .ly-bot');
  if(counter){
    var sio=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){
      $$('#recipes .slide-l, #recipes .slide-r').forEach(function(el){el.classList.add('in')});
      sio.disconnect();
    }})},{threshold:.25});
    sio.observe(counter);
  }

  /* ---- scroll: dough progress + oven timer ---- */
  var dImg=$('#doughImg'),dLab=$('#doughLab'),oven=$('#ovenCol'),oSay=$('#ovenSay'),jn=$('#journey'),lastStage='';
  function onScroll(){
    var max=document.documentElement.scrollHeight-innerHeight,p=max>0?Math.min(1,Math.max(0,scrollY/max)):0;
    var st=p<.25?'dough-bowl-1':p<.55?'dough-bowl-2':p<.93?'dough-bowl-3':'tray-buns';
    if(st!==lastStage){lastStage=st;dImg.src='/assets/'+st+'.svg';dImg.style.transform='scale(1.12)';setTimeout(function(){dImg.style.transform=''},250)}
    dLab.textContent=Math.round(p*100)+'%';
    var r=jn.getBoundingClientRect(),q=Math.min(1,Math.max(0,(innerHeight*.65-r.top)/(r.height-innerHeight*.1)));
    oven.style.setProperty('--p',q.toFixed(3));
    oSay.textContent=q<.08?'Preheating…':q<.97?'Baking… '+Math.round(q*100)+'%':'Ting! Fresh out of the oven.';
  }
  addEventListener('scroll',function(){requestAnimationFrame(onScroll)},{passive:true});onScroll();

  /* ---- bell ---- */
  var ac=null;
  function ding(){
    try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();var t=ac.currentTime;
      [[880,.28],[1320,.14],[1760,.07]].forEach(function(f){var o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=f[0];g.gain.setValueAtTime(f[1],t);g.gain.exponentialRampToValueAtTime(.0001,t+1.6);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+1.7)});
    }catch(e){}
  }
  $('#bell').addEventListener('click',function(e){
    var b=e.currentTarget;b.classList.remove('ring');void b.offsetWidth;b.classList.add('ring');ding();
    var r=b.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height*.4,14);
    $('#ticket').textContent='Order up! One idea, coming right out.';$('#bellsay').style.visibility='hidden';
    mascotSay('Ding! I heard that.','happy');
  });

  /* ---- easter egg: type "bake" ---- */
  var buf='';
  document.addEventListener('keydown',function(e){
    if(e.target.closest&&e.target.closest('input,textarea'))return;
    buf=(buf+e.key.toLowerCase()).slice(-4);
    if(buf==='bake'){buf='';for(var i=0;i<26;i++){(function(i){setTimeout(function(){burst(Math.random()*innerWidth,-10+Math.random()*innerHeight*.4,2)},i*70)})(i)}mascotSay('Preheating the whole page!','surprised')}
  });
  /* hero cupcake click */
  $('.cup').addEventListener('click',function(e){burst(e.clientX,e.clientY,10)});
}
