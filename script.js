const nav=document.querySelector('.site-nav');
const menuButton=document.querySelector('.menu-toggle');
menuButton.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded',String(open));
  menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation');
});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded','false');
  menuButton.setAttribute('aria-label','Open navigation');
}));
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&nav.classList.contains('open')){
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded','false');
    menuButton.focus();
  }
});

const filters=[...document.querySelectorAll('[data-filter]')];
const projects=[...document.querySelectorAll('.project-card[data-category]')];
projects.forEach(card=>{
  const panel=document.createElement('div');panel.className='project-hover-details';
  const kicker=document.createElement('span');kicker.className='detail-kicker';kicker.textContent=`PROJECT DETAILS / ${card.querySelector('.card-top span')?.textContent||''}`;
  const heading=document.createElement('h4');heading.textContent=card.querySelector('h3')?.textContent||'Project';
  const description=document.createElement('p');description.textContent=card.dataset.detail||card.querySelector('p')?.textContent||'';
  const tags=document.createElement('div');tags.className='detail-tags';(card.dataset.stack||'').split('·').map(tag=>tag.trim()).filter(Boolean).forEach(label=>{const chip=document.createElement('span');chip.textContent=label;tags.append(chip)});
  panel.append(kicker,heading,description,tags);
  const source=card.querySelector('.card-bottom a');
  if(source){const open=source.cloneNode(false);open.removeAttribute('aria-label');open.className='detail-open';open.textContent=source.textContent.includes('PUBLICATION')?'VIEW PUBLICATION':'OPEN PROJECT';panel.append(open)}
  card.append(panel);
});
const detailTags=(panel,labels)=>{
  const tags=document.createElement('div');tags.className='detail-tags';
  labels.forEach(label=>{const chip=document.createElement('span');chip.textContent=label;tags.append(chip)});
  panel.append(tags);
};
document.querySelectorAll('.expertise-card').forEach(card=>{
  const panel=document.createElement('div');panel.className='project-hover-details';
  const kicker=document.createElement('span');kicker.className='detail-kicker';kicker.textContent=card.querySelector('span')?.textContent||'TOOLS & PRACTICE';
  const heading=document.createElement('h4');heading.textContent=card.querySelector('h3')?.textContent||'Expertise';
  const description=document.createElement('p');description.textContent=card.dataset.detail||'';
  const listed=(card.querySelector('p')?.textContent||'').split('·').map(item=>item.trim()).filter(Boolean);
  panel.append(kicker,heading,description);detailTags(panel,listed.slice(0,6));card.append(panel);
});
document.querySelectorAll('.credential-card').forEach(card=>{
  const panel=document.createElement('div');panel.className='project-hover-details';
  const original=card.querySelector('button[data-cert]');
  const kicker=document.createElement('span');kicker.className='detail-kicker';kicker.textContent=card.querySelector('span')?.textContent||'CERTIFICATE';
  const heading=document.createElement('h4');heading.textContent=card.querySelector('h3')?.textContent||'Certificate';
  const description=document.createElement('p');description.textContent=card.querySelector('p')?.textContent||'';
  panel.append(kicker,heading,description);detailTags(panel,['CERTIFICATE']);
  if(original){const open=document.createElement('button');open.type='button';open.className='detail-open';open.textContent='VIEW CERTIFICATE';open.addEventListener('click',()=>original.click());panel.append(open)}
  card.append(panel);
});
const publication=document.querySelector('.publication-card');
if(publication){
  const panel=document.createElement('div');panel.className='project-hover-details publication-hover-details';
  const kicker=document.createElement('span');kicker.className='detail-kicker';kicker.textContent='RESEARCH / 2024';
  const heading=document.createElement('h4');heading.textContent=publication.querySelector('h3')?.textContent||'Research';
  const description=document.createElement('p');description.textContent=publication.dataset.detail||'';
  panel.append(kicker,heading,description);detailTags(panel,['CONFERENCE PRESENTATION','JOURNAL PUBLICATION','EV TECHNOLOGY']);
  publication.querySelectorAll('.publication-actions button[data-cert]').forEach(original=>{
    const open=document.createElement('button');open.type='button';open.className='detail-open';open.textContent=original.textContent.replace(' ↗','').toUpperCase();
    open.addEventListener('click',()=>original.click());panel.append(open);
  });
  publication.append(panel);
}
filters.forEach(filter=>filter.addEventListener('click',()=>{
  const category=filter.dataset.filter;
  filters.forEach(button=>{
    const active=button===filter;
    button.classList.toggle('active',active);
    button.setAttribute('aria-pressed',String(active));
  });
  projects.forEach(card=>{card.hidden=category!=='all'&&card.dataset.category!==category});
}));

const archiveButton=document.querySelector('.archive-toggle');
const archive=document.getElementById('project-archive');
archiveButton.addEventListener('click',()=>{
  const open=archive.hidden;
  archive.hidden=!open;
  archiveButton.setAttribute('aria-expanded',String(open));
  archiveButton.innerHTML=open?'Close project archive <span>↑</span>':'Open project archive <span>↓</span>';
});

const dialog=document.getElementById('certificate-dialog');
const image=document.getElementById('certificate-preview');
const title=document.getElementById('certificate-title');
document.querySelectorAll('[data-cert]').forEach(button=>button.addEventListener('click',()=>{
  const label=button.dataset.title||button.closest('.credential-card')?.querySelector('h3')?.textContent||'Certificate';
  title.textContent=label;
  image.src='assets/'+button.dataset.cert;
  image.alt=label;
  dialog.showModal();
}));
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
dialog.addEventListener('close',()=>{image.removeAttribute('src')});

const year=document.getElementById('year');
year.textContent=new Date().getFullYear();
const navLinks=[...document.querySelectorAll('.site-nav a')];
const sectionObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      navLinks.forEach(link=>{
        if(link.getAttribute('href')==='#'+entry.target.id)link.setAttribute('aria-current','location');
        else link.removeAttribute('aria-current');
      });
    }
  });
},{rootMargin:'-30% 0px -60% 0px',threshold:0});
['about','projects','skills','experience','credentials','contact'].forEach(id=>{
  const section=document.getElementById(id);
  if(section)sectionObserver.observe(section);
});

// Visible interaction layer: scroll reveals, pointer tracking, tilt, and magnetic CTAs.
const motionOK=!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(motionOK){
  const revealTargets=document.querySelectorAll('.section-head,.prose,.profile-facts,.featured-project,.project-toolbar,.project-card,.archive-toggle-row,.expertise-card,.journey-column,.credential-card,.publication-card,.contact-panel,.footer-row');
  revealTargets.forEach((element,index)=>{element.dataset.reveal='';if(element.matches('.project-card,.expertise-card,.credential-card'))element.style.transitionDelay=`${(index%4)*75}ms`});
  const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-in');revealObserver.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
  revealTargets.forEach(element=>revealObserver.observe(element));
}
const cursorCore=document.createElement('span'),cursorHalo=document.createElement('span');
cursorCore.className='cursor-core';cursorHalo.className='cursor-halo';cursorCore.setAttribute('aria-hidden','true');cursorHalo.setAttribute('aria-hidden','true');document.body.append(cursorCore,cursorHalo);
let pointerX=-100,pointerY=-100,haloX=-100,haloY=-100,cursorFrame=0;
const finePointer=window.matchMedia('(pointer:fine)').matches;
if(finePointer&&motionOK){
  const movePointer=event=>{pointerX=event.clientX;pointerY=event.clientY;document.documentElement.style.setProperty('--pointer-x',`${pointerX}px`);document.documentElement.style.setProperty('--pointer-y',`${pointerY}px`);cursorCore.classList.add('is-visible');cursorHalo.classList.add('is-visible');if(!cursorFrame)cursorFrame=requestAnimationFrame(animateCursor)};
  const animateCursor=()=>{haloX+=(pointerX-haloX)*.18;haloY+=(pointerY-haloY)*.18;cursorCore.style.transform=`translate(${pointerX}px,${pointerY}px) translate(-50%,-50%)`;cursorHalo.style.transform=`translate(${haloX}px,${haloY}px) translate(-50%,-50%)`;if(Math.abs(pointerX-haloX)+Math.abs(pointerY-haloY)>0.5)cursorFrame=requestAnimationFrame(animateCursor);else cursorFrame=0};
  window.addEventListener('pointermove',movePointer,{passive:true});
  document.addEventListener('pointerover',event=>{if(event.target.closest('a,button,.project-card,.credential-card'))cursorHalo.classList.add('is-hover')});
  document.addEventListener('pointerout',event=>{if(event.target.closest('a,button,.project-card,.credential-card'))cursorHalo.classList.remove('is-hover')});
  document.addEventListener('pointerleave',()=>{cursorCore.classList.remove('is-visible');cursorHalo.classList.remove('is-visible')});
}
let scrollTick=false;
const updateScroll=()=>{document.documentElement.style.setProperty('--scroll-progress',String(window.scrollY/Math.max(1,document.documentElement.scrollHeight-window.innerHeight)));scrollTick=false};
window.addEventListener('scroll',()=>{if(!scrollTick){requestAnimationFrame(updateScroll);scrollTick=true}},{passive:true});updateScroll();
if(finePointer&&motionOK){
  document.querySelectorAll('.project-card,.expertise-card,.credential-card').forEach(card=>{
    card.addEventListener('pointermove',event=>{const box=card.getBoundingClientRect();const x=(event.clientX-box.left)/box.width,y=(event.clientY-box.top)/box.height;card.style.setProperty('--spot-x',`${x*100}%`);card.style.setProperty('--spot-y',`${y*100}%`);if(event.pointerType==='mouse'){card.style.transform=`perspective(750px) rotateX(${(0.5-y)*6}deg) rotateY(${(x-0.5)*8}deg) translateY(-5px)`}});
    card.addEventListener('pointerleave',()=>{card.style.transform=''});
  });
  const portrait=document.querySelector('.portrait-card');
  portrait?.addEventListener('pointermove',event=>{const box=portrait.getBoundingClientRect();const x=(event.clientX-box.left)/box.width,y=(event.clientY-box.top)/box.height;portrait.style.transform=`perspective(800px) rotateX(${(0.5-y)*4}deg) rotateY(${(x-0.5)*5}deg)`});
  portrait?.addEventListener('pointerleave',()=>{portrait.style.transform=''});
  document.querySelectorAll('.button-primary').forEach(button=>button.addEventListener('pointermove',event=>{const box=button.getBoundingClientRect();button.style.transform=`translate(${(event.clientX-box.left-box.width/2)*.07}px,${(event.clientY-box.top-box.height/2)*.12-2}px)`}));
  document.querySelectorAll('.button-primary').forEach(button=>button.addEventListener('pointerleave',()=>{button.style.transform=''}));
}

// The opening now plays as a short title sequence, then gives way to the page.
const introLoader=document.getElementById('intro-loader');
if(motionOK&&introLoader&&!sessionStorage.getItem('shivaniIntroSeen')){
  sessionStorage.setItem('shivaniIntroSeen','1');introLoader.hidden=false;document.body.classList.add('is-intro-playing');
  window.setTimeout(()=>{introLoader.classList.add('is-out');document.body.classList.remove('is-intro-playing');document.body.classList.add('intro-name-in')},1500);
  window.setTimeout(()=>{introLoader.remove();document.body.classList.remove('intro-name-in')},2350);
}

// A light particle field follows the pointer and links nearby points in the hero.
const particleCanvas=document.getElementById('hero-particles');
if(particleCanvas&&motionOK&&'2d' in document.createElement('canvas').getContext('2d')){
  const ctx=particleCanvas.getContext('2d');let particles=[],fieldWidth=0,fieldHeight=0,mouse={x:-500,y:-500};
  const resizeField=()=>{const rect=particleCanvas.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,1.5);fieldWidth=rect.width;fieldHeight=rect.height;particleCanvas.width=Math.round(rect.width*dpr);particleCanvas.height=Math.round(rect.height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);const count=Math.min(60,Math.max(22,Math.round(rect.width/18)));particles=Array.from({length:count},()=>({x:Math.random()*fieldWidth,y:Math.random()*fieldHeight,vx:(Math.random()-.5)*.28,vy:(Math.random()-.5)*.28,r:Math.random()*1.6+.5,phase:Math.random()*Math.PI*2}))};
  resizeField();window.addEventListener('resize',resizeField,{passive:true});
  particleCanvas.addEventListener('pointermove',event=>{const rect=particleCanvas.getBoundingClientRect();mouse={x:event.clientX-rect.left,y:event.clientY-rect.top}},{passive:true});
  particleCanvas.addEventListener('pointerleave',()=>{mouse={x:-500,y:-500}});
  let fieldFrame=0;
  const drawField=now=>{if(document.hidden){fieldFrame=requestAnimationFrame(drawField);return}ctx.clearRect(0,0,fieldWidth,fieldHeight);for(let i=0;i<particles.length;i++){const p=particles[i];p.phase+=.012;p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>fieldWidth)p.vx*=-1;if(p.y<0||p.y>fieldHeight)p.vy*=-1;const dx=p.x-mouse.x,dy=p.y-mouse.y,dist=Math.hypot(dx,dy);if(dist<130){const push=(130-dist)*.00045;p.vx+=dx*push;p.vy+=dy*push}p.vx*=.995;p.vy*=.995;ctx.beginPath();ctx.arc(p.x,p.y,p.r+Math.sin(p.phase)*.35,0,Math.PI*2);ctx.fillStyle=`rgba(255,82,99,${.22+Math.sin(p.phase)*.13})`;ctx.fill();for(let j=i+1;j<particles.length;j++){const q=particles[j],distance=Math.hypot(p.x-q.x,p.y-q.y);if(distance<100){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle=`rgba(218,61,78,${(1-distance/100)*.11})`;ctx.lineWidth=.7;ctx.stroke()}}if(dist<150){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(mouse.x,mouse.y);ctx.strokeStyle=`rgba(255,94,109,${(1-dist/150)*.32})`;ctx.lineWidth=.8;ctx.stroke()}}fieldFrame=requestAnimationFrame(drawField)};
  fieldFrame=requestAnimationFrame(drawField);window.addEventListener('pagehide',()=>cancelAnimationFrame(fieldFrame),{once:true});
}
const updateHeroParallax=()=>{const hero=document.querySelector('.hero');if(!hero||!motionOK)return;const rect=hero.getBoundingClientRect(),progress=Math.max(0,Math.min(1,-rect.top/Math.max(1,rect.height)));hero.style.setProperty('--hero-scroll',progress.toFixed(3))};
window.addEventListener('scroll',updateHeroParallax,{passive:true});updateHeroParallax();

// Scrub small parallax shifts against scroll position for visible, continuous movement.
const scrollMotionTargets=[...document.querySelectorAll('.section-head,.hero-side,.featured-visual,.featured-project,.profile-facts,.project-card,.expertise-card,.journey-item,.credential-card,.publication-card,.contact-panel')];
let scrollMotionFrame=0;
const updateScrollMotion=()=>{const viewHeight=window.innerHeight||1,coarse=window.matchMedia('(pointer:coarse)').matches,range=viewHeight*.72,travel=coarse?30:68;scrollMotionTargets.forEach((element,index)=>{const rect=element.getBoundingClientRect();if(rect.bottom<-viewHeight*.18||rect.top>viewHeight*1.18)return;const center=rect.top+rect.height*.5,progress=Math.max(-1,Math.min(1,(viewHeight*.52-center)/range));element.style.setProperty('--scroll-drift',`${(progress*travel).toFixed(1)}px`);if(element.matches('.section-head'))element.style.setProperty('--scroll-x',`${(progress*(index%2?1:-1)*(coarse?12:28)).toFixed(1)}px`);if(element.matches('.project-card,.expertise-card,.credential-card,.journey-item')){element.style.setProperty('--scroll-tilt',`${(progress*(index%2?1:-1)*(coarse ? 0.45 : 1.4)).toFixed(2)}deg`);element.style.setProperty('--scroll-scale',(1-Math.abs(progress)*(coarse ? .012 : .028)).toFixed(3))}});scrollMotionFrame=0};
window.addEventListener('scroll',()=>{if(!scrollMotionFrame)scrollMotionFrame=requestAnimationFrame(updateScrollMotion)},{passive:true});
window.addEventListener('resize',()=>{if(!scrollMotionFrame)scrollMotionFrame=requestAnimationFrame(updateScrollMotion)},{passive:true});
updateScrollMotion();

