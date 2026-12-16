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
    card.addEventListener('pointermove',event=>{const box=card.getBoundingClientRect();const x=(event.clientX-box.left)/box.width,y=(event.clientY-box.top)/box.height;card.style.setProperty('--spot-x',`${x*100}%`);card.style.setProperty('--spot-y',`${y*100}%`);if(event.pointerType==='mouse'){card.style.transform=`perspective(750px) rotateX(${(0.5-y)*3}deg) rotateY(${(x-0.5)*4}deg) translateY(-3px)`}});
    card.addEventListener('pointerleave',()=>{card.style.transform=''});
  });
  const portrait=document.querySelector('.portrait-card');
  portrait?.addEventListener('pointermove',event=>{const box=portrait.getBoundingClientRect();const x=(event.clientX-box.left)/box.width,y=(event.clientY-box.top)/box.height;portrait.style.transform=`perspective(800px) rotateX(${(0.5-y)*4}deg) rotateY(${(x-0.5)*5}deg)`});
  portrait?.addEventListener('pointerleave',()=>{portrait.style.transform=''});
  document.querySelectorAll('.button-primary').forEach(button=>button.addEventListener('pointermove',event=>{const box=button.getBoundingClientRect();button.style.transform=`translate(${(event.clientX-box.left-box.width/2)*.07}px,${(event.clientY-box.top-box.height/2)*.12-2}px)`}));
  document.querySelectorAll('.button-primary').forEach(button=>button.addEventListener('pointerleave',()=>{button.style.transform=''}));
}

