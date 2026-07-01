const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---- boot sequence ----
const bootLines = [
  "INITIALIZING_RUNTIME...",
  "MEM: <span class='ok'>OK</span>",
  "NET: <span class='ok'>OK</span>",
  "LOADING_PROFILE: lakshmidhar.sys",
  "MOUNTING_PROJECTS [3]...",
  "SYSTEM_ONLINE <span class='boot-cursor'></span>"
];
const bootEl = document.getElementById('bootLines');
function runBoot(){
  const boot = document.getElementById('boot');
  if(!boot) return;
  if(reduceMotion){ boot.classList.add('hide'); startTyping(); return; }
  bootLines.forEach((line, i)=>{
    const div = document.createElement('div');
    div.innerHTML = line;
    div.style.animationDelay = (i*0.28)+'s';
    if(bootEl) bootEl.appendChild(div);
  });
  setTimeout(()=>{ boot.classList.add('hide'); startTyping(); }, bootLines.length*280+500);
}
runBoot();

// ---- typing animation for hero h2 (home page only) ----
const typedTag = document.getElementById('typedTag');
const phrases = [
  "BUILDING SYSTEMS THAT LEARN, EXPLAIN & DECIDE",
  "AI & DS STUDENT — SAVEETHA ENGINEERING COLLEGE",
  "DATA INTO MODELS. MODELS INTO PRODUCTS."
];
let pIdx=0, cIdx=0, deleting=false;
function typeLoop(){
  if(!typedTag) return;
  const current = phrases[pIdx];
  if(!deleting){
    typedTag.textContent = current.slice(0,cIdx+1);
    cIdx++;
    if(cIdx===current.length){ deleting=true; setTimeout(typeLoop, 1800); return; }
    setTimeout(typeLoop, 48);
  } else {
    typedTag.textContent = current.slice(0,cIdx-1);
    cIdx--;
    if(cIdx===0){ deleting=false; pIdx=(pIdx+1)%phrases.length; setTimeout(typeLoop, 320); return; }
    setTimeout(typeLoop, 22);
  }
}
function startTyping(){
  if(!typedTag) return;
  if(reduceMotion){ typedTag.textContent = phrases[0]; return; }
  typeLoop();
}
if(reduceMotion) startTyping();

// ---- live date ----
const d = new Date();
const liveDateEl = document.getElementById('liveDate');
if(liveDateEl){
  liveDateEl.textContent =
    `[DATE] ${String(d.getDate()).padStart(2,'0')}.${String(d.getMonth()+1).padStart(2,'0')}.${d.getFullYear()}`;
}
const copyYearEl = document.getElementById('copyYear');
if(copyYearEl){
  copyYearEl.textContent = `© ${d.getFullYear()} LN.DEV — ALL_RIGHTS_RESERVED`;
}

// ---- mobile drawer ----
const menuBtn = document.getElementById('menuBtn');
const drawer = document.getElementById('drawer');
const scrim = document.getElementById('scrim');
function closeDrawer(){ drawer.classList.remove('open'); scrim.classList.remove('open'); }
if(menuBtn && drawer && scrim){
  menuBtn.addEventListener('click', ()=>{ drawer.classList.add('open'); scrim.classList.add('open'); });
  scrim.addEventListener('click', closeDrawer);
  drawer.querySelectorAll('a').forEach(a=>a.addEventListener('click', closeDrawer));
}

// ---- nav active state (based on current page file) + scroll progress + back to top ----
const navAnchors = document.querySelectorAll('.nav-links a, .mobile-drawer a');
let currentPage = window.location.pathname.split('/').pop();
if(currentPage === '' ) currentPage = 'index.html';
navAnchors.forEach(a=>{
  const href = a.getAttribute('href');
  a.classList.toggle('active', href === currentPage);
});

const toTop = document.getElementById('toTop');
const progress = document.getElementById('progress');
window.addEventListener('scroll', ()=>{
  const scrollY = window.scrollY;
  const docH = document.documentElement.scrollHeight - window.innerHeight;
  if(progress) progress.style.width = (docH>0 ? (scrollY/docH*100) : 0)+'%';
  if(toTop) toTop.classList.toggle('show', scrollY > 600);
},{passive:true});
if(toTop) toTop.addEventListener('click', ()=> window.scrollTo({top:0, behavior:reduceMotion?'auto':'smooth'}));

// ---- reveal on scroll + trigger counters + skill bars ----
let countersRan=false, skillBarsRan=false;
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('show');
      io.unobserve(e.target);
    }
  });
},{threshold:0.12});
revealEls.forEach(el=>io.observe(el));

// counter animation
const statNums = document.querySelectorAll('.stat-num[data-target]');
const statsSection = document.querySelector('.stats-row');
if(statsSection){
  const statsObs = new IntersectionObserver((entries)=>{
    if(entries[0].isIntersecting && !countersRan){
      countersRan=true;
      statNums.forEach(el=>{
        const target = parseInt(el.dataset.target);
        let count=0;
        const step = Math.ceil(target/30);
        const timer = setInterval(()=>{
          count=Math.min(count+step, target);
          el.textContent = count;
          if(count>=target) clearInterval(timer);
        }, 40);
      });
    }
  },{threshold:0.5});
  statsObs.observe(statsSection);
}

// skill bar animation
const skillSection = document.getElementById('skillBars');
if(skillSection){
  const skillObs = new IntersectionObserver((entries)=>{
    if(entries[0].isIntersecting && !skillBarsRan){
      skillBarsRan=true;
      document.querySelectorAll('.skillbar-fill').forEach(bar=>{
        bar.style.width = (bar.dataset.width||'0')+'%';
      });
    }
  },{threshold:0.3});
  skillObs.observe(skillSection);
}

// ---- project modal (work page) ----
function openModal(id){
  const tpl = document.getElementById('tpl-'+id);
  if(!tpl) return;
  document.getElementById('modalContent').innerHTML = tpl.innerHTML;
  document.getElementById('modal').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeModal(){
  const modal = document.getElementById('modal');
  if(!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow='';
}
const modalEl = document.getElementById('modal');
if(modalEl){
  modalEl.addEventListener('click', function(e){
    if(e.target===this) closeModal();
  });
}
document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeModal(); });

// ---- contact form (contact page) ----
const contactForm = document.getElementById('contactForm');
if(contactForm){
  contactForm.addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('cname').value;
    const email = document.getElementById('cemail').value;
    const msg = document.getElementById('cmsg').value;
    const btn = this.querySelector('button[type=submit]');
    window.location.href = `mailto:lakshmidhar2007@gmail.com?subject=Portfolio message from ${encodeURIComponent(name)}&body=${encodeURIComponent(msg+'\n\nFrom: '+email)}`;
    btn.textContent = 'TRANSMISSION_SENT ✓';
    btn.style.background = 'linear-gradient(120deg,#1565c0,#29b6f6)';
    setTimeout(()=>{ btn.textContent='SEND_TRANSMISSION →'; btn.style.background=''; }, 4000);
  });
}
