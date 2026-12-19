{
const GH='https://github.com/seam57/';
const P=[
 {k:'fullstack',feat:1,t:'Livestock Pro',m:'Final-year project · Django',live:'https://livestock-pro.onrender.com/',gh:GH+'Dairy-farm',d:'Farm management web app for dairy and poultry farmers: herd and production records, dashboards, an AI vet assistant (Groq LLM with retrieval over vet knowledge) and machine-learning forecasts of milk yield and broiler weight.',s:['Django','PostgreSQL','Groq API','scikit-learn','pandas','Render']},
 {k:'frontend',feat:1,t:'Kaaru Coffee Roastery',m:'Inovegen Internship · Front-end',live:'https://kaaru-teal.vercel.app',gh:GH+'kaaru',d:'Responsive site for a small-batch roastery and tasting bar: menu, brewing process, testimonials section, FAQ and a seat-reservation form, with no build step.',s:['HTML','CSS','JavaScript','Vercel']},
 {k:'fullstack',t:'Campus Lost & Found',m:'Full-stack · Django',gh:GH+'campus-Lost-Found',post:'https://lnkd.in/p/gnfceFmZ',d:'Students report, search and manage lost or found items: login, reports with image upload, filters by item, type, category and status, and edit or delete of their own reports.',s:['Django','Python','SQLite']},
 {k:'fullstack',t:'Smart Restaurant',m:'VibeAthon 6.0 · Next.js',gh:GH+'Smart-Restaurant',d:'Restaurant management for customers and staff with email and OTP login, Google sign-in, MongoDB data and optional Gemini business insights.',s:['Next.js 14','Tailwind','MongoDB','NextAuth','Gemini']},
 {k:'fullstack',t:'RentEase',m:'Property rental · Django',gh:GH+'Property-Rental-Management-System',d:'Owners list properties and tenants search, send rental requests and leave reviews. Two roles, full CRUD, rent filters, pagination and dashboards.',s:['Django','Python','Bootstrap']},
 {k:'api',t:'Learning Management System',m:'REST API · DRF',gh:GH+'Learning-Management-System',d:'Students and instructors with JWT role-based access, course management, enrolment and password reset links sent over Gmail SMTP.',s:['Django REST','Simple JWT','Bootstrap 5']},
 {k:'api',t:'Mini Bank API',m:'REST API · DRF',gh:GH+'mini_bank',d:'Accounts with unique 12-digit numbers, deposit, withdraw and transfer that are atomic and row-locked, and paginated, filterable transaction history.',s:['Django REST','Token auth','Transactions']},
 {k:'frontend',t:'Student Management Dashboard',m:'React · Redux Toolkit',gh:GH+'Student-Management-Dashboard',d:'Add, update, delete, search and filter student records with global Redux state, seeded from a mock API.',s:['React','Redux Toolkit','Vite']},
 {k:'data',t:'Supply Chain Analytics',m:'SQL · Power BI',d:'SQL queries and Power BI dashboards on procurement and inventory data to track supply chain KPIs and spot cost savings.',s:['SQL','Power BI','KPIs']},
 {k:'data',t:'Coffee Shop Sales Dashboard',m:'Power BI',post:'https://lnkd.in/p/gdF5Mith',d:'Interactive dashboard of total sales, orders and quantity sold, broken down by weekday or weekend, product category and store location.',s:['Power BI','DAX','Data viz']},
 {k:'data',t:'SAMS',m:'Student Academic Management System',d:'Database system for student records, course enrolments and performance, with queries for top scores, averages and trends.',s:['SQL','Database design']},
 {k:'frontend',t:'Tolpar Tea House',m:'Inovegen Internship · Front-end',gh:GH+'Tolpar_tea_house',d:'Two-page tea house site with a brew timer, filterable menu with live search, FAQ accordion, light and dark theme and a table booking form.',s:['HTML','CSS','JavaScript']},
 {k:'fullstack',t:'DevBlog',m:'Django blog',gh:GH+'DevBlog',d:'Users write, edit and delete their own posts, with categories, drafts, images, search and pagination.',s:['Django','Python']},
 {k:'frontend',t:'Expense Tracker',m:'Vanilla JavaScript',gh:GH+'expense-tracker',d:'Income and expense tracking with live balance, filters, search, monthly summary and LocalStorage saving.',s:['JavaScript','LocalStorage']},
 {k:'frontend',t:'SQAT Summit website',m:'Event site',gh:GH+'SQAT_SUMMIT',d:'Website for the 1st SQAT Summit at DIU, presenting the showcase, bug hunting and prompt battle segments.',s:['HTML','CSS']}
];
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const grid=document.getElementById('grid');
const lnk=(u,l)=>u?`<a href="${esc(u)}" target="_blank" rel="noopener">${l}</a>`:'';
function render(k){
  grid.innerHTML=P.filter(p=>k==='all'||p.k===k).map(p=>`<article class="card${p.feat&&k==='all'?' feat':''}"><div class="meta"><span>${esc(p.m)}</span>${p.live?'<span class="live">● Live</span>':''}</div><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p><ul class="tags">${p.s.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><div class="acts">${lnk(p.live,'Live site ↗')}${lnk(p.gh,'GitHub ↗')}${lnk(p.post,'LinkedIn post ↗')}</div></article>`).join('');
}
const fb=[...document.querySelectorAll('.filters button')];
function setF(k){fb.forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));render(k)}
fb.forEach(b=>b.addEventListener('click',()=>setF(b.dataset.k)));
document.querySelectorAll('[data-f]').forEach(a=>a.addEventListener('click',()=>setF(a.dataset.f)));
render('all');

const root=document.documentElement,tbtn=document.getElementById('theme'),mq=window.matchMedia('(prefers-color-scheme: dark)');
const mode=()=>root.getAttribute('data-theme')||(mq.matches?'dark':'light');
function syncTheme(){const m=mode();tbtn.dataset.mode=m;tbtn.setAttribute('aria-label',m==='dark'?'Switch to light mode':'Switch to dark mode')}
tbtn.addEventListener('click',()=>{const n=mode()==='dark'?'light':'dark';root.setAttribute('data-theme',n);try{localStorage.setItem('theme',n)}catch(e){}syncTheme()});
mq.addEventListener('change',syncTheme);
syncTheme();

const clock=document.getElementById('clock');
function tick(){try{clock.textContent=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Dhaka',hour:'2-digit',minute:'2-digit',second:'2-digit'}).format(new Date())+' Dhaka'}catch(e){}}
tick();const timer=setInterval(tick,1000);

const EMAIL='seamahmed718@gmail.com';
const note=document.getElementById('note');
document.getElementById('mailform').addEventListener('submit',e=>{
  e.preventDefault();
  const f=e.target,n=f.name.value.trim(),em=f.email.value.trim(),m=f.message.value.trim();
  if(!n||!m||!/^\S+@\S+\.\S+$/.test(em)){note.textContent='Please add your name, a valid email and a message.';return}
  const sub=f.subject.value.trim()||('Portfolio enquiry from '+n);
  const body=m+'\n\n— '+n+' ('+em+')';
  location.href='mailto:'+EMAIL+'?subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent(body);
  note.textContent='Your email app should open with the message ready. If nothing opens, write to '+EMAIL+'.';
});
document.getElementById('copy').addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText(EMAIL);note.textContent='Copied '+EMAIL}catch(err){note.textContent='Copy failed. My email is '+EMAIL}
});

}