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