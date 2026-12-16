const projects={
 textsql:{kicker:'PYTHON · SQL · NLP',title:'Text-to-SQL Agent & Natural Language Querying System',description:'A Python-based system that translates natural-language questions into executable SQL queries, making structured data easier to explore and query.',tags:['Python','SQL','NLP','Databases']},
 drift:{kicker:'PYTHON · DATA QUALITY',title:'Data Drift & Quality Monitoring Pipeline',description:'A monitoring workflow designed to check data quality, identify missing values and schema anomalies, and monitor statistical feature drift across incoming datasets.',tags:['Python','Data Quality','Monitoring','Statistics']},
 document:{kicker:'PYTHON · ETL · FEATURE ENGINEERING',title:'Document-AI Ingestion Pipeline & Real-Time Feature Store',description:'A document ingestion and data preparation workflow focused on extracting, cleaning and normalising unstructured data, paired with a feature store for downstream analytics and machine-learning workloads.',tags:['Python','ETL','Document AI','Feature Store']},
 heart:{kicker:'MACHINE LEARNING · PREDICTIVE ANALYTICS',title:'Heart Disease Prediction Using Machine Learning',description:'A supervised machine-learning project involving data preprocessing, model training and evaluation for a heart-disease prediction task.',tags:['Python','Scikit-learn','Classification','ML'],repo:'https://github.com/shivanim6/Heart-Disease-Prediction-Using-Machine-Learning-with-Python'}
};
const more=[
['Analytics','Diwali Sales Exploratory Data Analysis','analytics'],['Analytics','Zomato Data Analysis','analytics'],['Analytics','LLM & System Observability Dashboard','analytics'],
['Python & Data','Real-Time Feature Store','python'],['Python & Data','Pipeline Observability','python'],['AI & ML','GraphRAG Knowledge System','ai'],['AI & ML','Hybrid RAG System','ai'],['AI & ML','RAG & Agent Evaluation Harness','ai'],['AI & ML','Guardrails + Red-Team Testbed','ai'],['AI & ML','AI PR-Review Bot','ai'],['AI & ML','Autonomous Coding Agent','ai'],['AI & ML','Browser-Automation Agent','ai'],['AI & ML','Multi-Agent Ops Crew','ai'],['AI & ML','Custom MCP Server','ai'],['AI & ML','Real-Time Voice Agent','ai'],['AI & ML','LoRA & QLoRA Fine-Tuning','ai'],['AI & ML','Quantize & Self-Host an LLM','ai'],['AI & ML','AI Resume Analyzer','ai'],['AI & ML','Chatbots','ai'],['Web & IoT','EV Station Search & Slot Booking','web'],['Web & IoT','IoT-Based Soil Moisture Monitoring Dashboard','web'],['Web & IoT','Gather — Room Booking System','web'],['Web & IoT','On-Chain Autonomous Agent','web'],['Web & IoT','Live Detection & Inspection App','web'],['Web & IoT','E-Commerce Website','web'],['Web & IoT','Real-Time Voice Translator','web'],['Web & IoT','MATLAB Simulink','web']
];
const projectRepos={
 'Zomato Data Analysis':'https://github.com/shivanim6/data-analysis-for-zomato',
 'AI PR-Review Bot':'https://github.com/shivanim6/AI-PR-Review-Bot-TION',
 'AI Resume Analyzer':'https://github.com/shivanim6/AI-Resume-Analyzer',
 'Heart Disease Prediction':'https://github.com/shivanim6/Heart-Disease-Prediction-Using-Machine-Learning-with-Python',
 'Gather — Room Booking System':'https://github.com/shivanim6/Gather-The-conference-room-booking-system',
 'E-Commerce Website':'https://github.com/shivanim6/Ecommerce-Website-main',
 'MATLAB Simulink':'https://github.com/shivanim6/MATLAB-Simulink-Challenge-Project-Hub'
};
const all=document.getElementById('all-projects');
more.forEach(([group,name])=>{
 const card=document.createElement('article');
 card.innerHTML='<span class="micro"></span><h4></h4>';
 card.querySelector('.micro').textContent=group.toUpperCase();
 card.querySelector('h4').textContent=name;
 const repo=projectRepos[name];
 if(repo){
  const link=document.createElement('a');
  link.className='archive-link';link.href=repo;link.target='_blank';link.rel='noreferrer';
  link.textContent='Open repository ↗';card.append(link);
 }
 all.append(card);
});
document.getElementById('show-all').addEventListener('click',e=>{
 all.hidden=!all.hidden;
 e.currentTarget.setAttribute('aria-expanded',String(!all.hidden));
 e.currentTarget.innerHTML=all.hidden?'Explore all projects <span>↗</span>':'Show less <span>↑</span>';
});
function openProject(id){const p=projects[id];if(!p)return;document.getElementById('modal-kicker').textContent=p.kicker;document.getElementById('modal-title').textContent=p.title;document.getElementById('modal-description').textContent=p.description;const tags=document.getElementById('modal-tags');tags.replaceChildren(...p.tags.map(t=>{const s=document.createElement('span');s.textContent=t;return s}));const repo=document.getElementById('modal-repo');repo.hidden=!p.repo;if(p.repo)repo.href=p.repo;document.getElementById('project-modal').showModal()}
document.querySelectorAll('[data-project]').forEach(b=>b.addEventListener('click',()=>openProject(b.dataset.project)));
document.querySelectorAll('[data-cert]').forEach(b=>b.addEventListener('click',()=>{const src='assets/'+b.dataset.cert;document.getElementById('cert-image').src=src;const title=b.closest('.credential-card')?.querySelector('h3')?.textContent||b.closest('.publication')?.querySelector('h3')?.textContent||'Research credential';document.getElementById('cert-title').textContent=title;document.getElementById('cert-image').alt=title+' certificate';docume// Decorative motion pauses for reduced-motion and touch-first devices.
const motionOK=!matchMedia('(prefers-reduced-motion: reduce)').matches&&matchMedia('(pointer: fine)').matches;
const canvas=document.getElementById('particles'),ctx=canvas.getContext('2d');
if(motionOK&&ctx){
 let w=0,h=0,pts=[],frame=0;
 function resize(){w=canvas.width=innerWidth;h=canvas.height=innerHeight;pts=Array.from({length:Math.min(55,Math.floor(w/24))},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.18,vy:(Math.random()-.5)*.18,r:Math.random()*1.2+.3}))}
 function draw(now){if(now-frame>42){frame=now;ctx.clearRect(0,0,w,h);for(let i=0;i<pts.length;i++){const p=pts[i];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle='rgba(255,91,99,.52)';ctx.fill();for(let k=i+1;k<pts.length;k++){const q=pts[k],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<120){ctx.strokeStyle=`rgba(255,91,99,${(1-d/120)*.08})`;ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke()}}}}requestAnimationFrame(draw)}
 resize();requestAnimationFrame(draw);addEventListener('resize',resize);
 const dot=document.querySelector('.cursor-dot'),ring=document.querySelector('.cursor-ring');
 addEventListener('pointermove',e=>{dot.style.left=e.clientX+'px';dot.style.top=e.clientY+'px';ring.style.left=e.clientX+'px';ring.style.top=e.clientY+'px'});
 document.querySelectorAll('a,button').forEach(el=>{el.addEventListener('mouseenter',()=>ring.classList.add('hover'));el.addEventListener('mouseleave',()=>ring.classList.remove('hover'))});
}else{canvas.hidden=true}
