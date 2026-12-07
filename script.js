const $=s=>document.querySelector(s),root=document.documentElement,RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const L=s=>s.split(','),tag=l=>l.map(x=>`<span>${x}</span>`).join('');
const D=[
{id:'qa',n:'QA & Test Automation',c:'#f472b6',h:'QA & Test Automation Engineer',z:[62,24,1.9],
 s:'Automation-minded QA: API and smoke tests in CI, evaluation pipelines, edge-case hunting and defect reports developers can act on.',
 k:L('Functional testing,API testing (REST),Smoke & regression tests,Vitest,GitHub Actions CI,Edge-case reproduction,Bug & defect reports,SQL data checks,Python,JavaScript'),
 b:L('Selenium,Playwright,JUnit / TestNG,Postman,Pytest,Jira,Test plans & STLC,Agile / Scrum')},
{id:'cyber',n:'Cyber Security',c:'#22c55e',h:'Cyber Security · L1 SOC Analyst',z:[78,30,2.6],
 s:'Fortinet-certified graduate targeting L1 SOC work: log analysis, anomaly detection, incident triage and OWASP-aware testing.',
 k:L('Log & event analysis,Incident triage,OWASP Top 10,Nmap,Burp Suite,OWASP ZAP,Phishing & malware basics,Microsoft Sentinel,M365 Defender,Linux & Windows'),
 b:L('Splunk,Wireshark,MITRE ATT&CK,Threat intelligence,Vulnerability management,Incident response lifecycle,EDR alert triage')},
{id:'cloud',n:'Cloud Security',c:'#38bdf8',h:'Cloud Security & AI Automation',z:[36,12,2.1],
 s:'AWS-focused cloud security: IAM, networking, Kubernetes hardening and IaC, with Python automation and LLM-based validation on top.',
 k:L('AWS IAM,AWS networking (VPC),CSPM & KSPM,Terraform / IaC security,CIS Benchmarks,NIST,ISO 27001,PCI-DSS,Docker,Kubernetes,Traefik & TLS'),
 b:L('AWS CloudTrail,AWS Config,GuardDuty,Security Hub,KMS & encryption,Least privilege,Trivy / Prowler')},
{id:'infra',n:'IT Infrastructure & Networking',c:'#f59e0b',h:'IT Infrastructure & Networking',z:[50,88,1.5],
 s:'First-line infrastructure and network monitoring: TCP/IP, DNS, DHCP, uptime checks, Windows and Linux troubleshooting and clean SOPs.',
 k:L('TCP/IP & OSI,DNS,DHCP,ICMP,HTTP/TLS,Routers & switches (basics),Windows & Linux troubleshooting,ITIL,ServiceNow,SolarWinds / PRTG (concepts),Microsoft 365,Bash & Python'),
 b:L('Active Directory,VLANs & subnetting,NAT & VPN,Firewalls (Fortinet),Wireshark,SNMP monitoring,PowerShell,Patching & backups')}];
const AL=[['AI & LLM apps','Claude API,Hugging Face,LangChain,ChromaDB,QLoRA,Prompt engineering,LLM-as-judge'],['Full-stack','React,Node.js,Express,FastAPI,PostgreSQL,JWT & RBAC,Docker Compose'],['Data & analytics','Python,SQL,MySQL,MongoDB,ETL pipelines,Tableau,Power BI']];
const DN={qa:'QA',cyber:'Cyber',cloud:'Cloud',infra:'IT Infra',ai:'AI'},DC={qa:'#f472b6',cyber:'#22c55e',cloud:'#38bdf8',infra:'#f59e0b',ai:'#a78bfa'};
const crop=(z,a)=>`<div class="crop" style="--a:${a};--px:${z[0]}%;--py:${z[1]}%;--z:${z[2]}"><img src="assets/photo.png" alt="" loading="lazy"></div>`;
$('#dg').innerHTML=D.map((d,i)=>`<article class="dc" id="${d.id}" style="--a:${d.c}"><span class="num">0${i+1}</span>${crop(d.z,d.c)}<div class="bd"><h3>${d.n}</h3><p class="hd2">${d.h}</p><p>${d.s}</p><p class="lb">Core skills</p><div class="sc">${tag(d.k)}</div><p class="lb">Building next</p><div class="sc b">${tag(d.b)}</div></div></article>`).join('');
$('#al').innerHTML=AL.map(([t,l])=>`<article class="card"><h3>${t}</h3><div class="sc">${tag(L(l))}</div></article>`).join('');
let X=[];try{X=JSON.parse(localStorage.getItem('xp')||'[]')}catch(e){}
try{if(/[?&]edit=0\b/.test(location.search))localStorage.removeItem('edit');else if(/[?&]edit\b/.test(location.search))localStorage.setItem('edit','1')}catch(e){}
let ed=0;try{ed=localStorage.getItem('edit')==='1'}catch(e){}
const EDIT=['localhost','127.0.0.1','::1',''].includes(location.hostname)||ed;
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pc=(p,x)=>`<article class="card">${x!=null?`<button class="del" data-i="${x}" aria-label="Remove project">×</button>`:''}<div class="pb">${p[3].map(k=>`<em style="--c:${DC[k]}">${DN[k]}</em>`).join('')}</div><h3>${p[4]?`<a href="${esc(p[4])}" target="_blank" rel="noopener">${esc(p[0])} ↗</a>`:esc(p[0])}</h3><p>${esc(p[1])}</p><div class="tg">${tag(L(p[2]).map(esc))}</div></article>`;
function renderPJ(){$('#pj').innerHTML=PJ.map(p=>pc(p)).join('')+X.map((p,i)=>pc(p,i)).join('')+(EDIT?'<button class="card add" id="add"><b>+</b>Add project</button>':'')}
renderPJ();
const dlg=$('#dlg'),fm=$('#fm'),sv=()=>{try{localStorage.setItem('xp',JSON.stringify(X))}catch(e){}};
$('#pj').addEventListener('click',e=>{if(e.target.closest('#add')){fm.reset();$('#ht').textContent='';dlg.showModal()}
 const d=e.target.closest('.del');if(d){X.splice(+d.dataset.i,1);sv();renderPJ()}});
$('#dl').onclick=()=>{const rows=[...PJ,...X].map(p=>' '+JSON.stringify(p)).join(',\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['// Add new projects here: [title, description, \'Tag1,Tag2\', [\'qa\',\'cyber\',\'cloud\',\'infra\',\'ai\'], \'optional link\']\nconst PJ=[\n'+rows+'\n];\n'],{type:'text/javascript'}));
 a.download='projects.js';a.click();$('#ht').textContent='Downloaded. Replace projects.js in your folder with it, then drag the folder onto Netlify > Deploys.'};
$('#cl').onclick=()=>dlg.close();
fm.addEventListener('submit',()=>{const f=new FormData(fm),dm=f.getAll('dm');X.push([f.get('t'),f.get('d'),f.get('g')||'',dm.length?dm:['ai'],f.get('u')||'']);sv();renderPJ()});
$('#cp').onclick=()=>{const t=X.map(p=>JSON.stringify(p)+',').join('\n');navigator.clipboard&&navigator.clipboard.writeText(t);$('#ht').textContent=t?'Copied. Paste it inside the PJ list in projects.js, then redeploy to make it public.':'Nothing saved yet.'};
$('#mos').innerHTML=[[[50,40,1.1],'#8b5cf6'],[[78,30,3],'#22c55e'],[[35,10,2.2],'#f59e0b'],[[50,90,1.8],'#38bdf8'],[[62,24,1.9],'#f472b6']].map(([z,c])=>crop(z,c)).join('');
$('#mq').innerHTML=[0,1].map(()=>['QA automation','Cyber security','Cloud security','IT infrastructure','Networking','SOC triage','CI/CD','Kubernetes'].map(w=>`<span>${w}</span><i>✦</i>`).join('')).join('');
$('#cr').innerHTML=crop([78,30,2.2],'#8b5cf6');
function scramble(el,txt){if(RM){el.textContent=txt;return}const ch='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/_';let f=0;clearInterval(el._t);
 el._t=setInterval(()=>{el.textContent=[...txt].map((c,i)=>c===' '||i<f/2?c:ch[Math.random()*ch.length|0]).join('');if(++f>txt.length*2){clearInterval(el._t);el.textContent=txt}},26)}
let hi=0;scramble($('#hd'),D[0].h);if(!RM)setInterval(()=>{hi=(hi+1)%D.length;scramble($('#hd'),D[hi].h)},3400);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
const ai=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)root.style.setProperty('--a',e.target.dataset.c||getComputedStyle(e.target).getPropertyValue('--a'))}),{threshold:.55});
document.querySelectorAll('.dc').forEach(el=>{el.dataset.c=el.style.getPropertyValue('--a');ai.observe(el)});
const hero=$('.hero');hero.dataset.c='#8b5cf6';new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&root.style.setProperty('--a','#8b5cf6')),{threshold:.5}).observe(hero);
document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.grid .card');if(!c)return;const r=c.getBoundingClientRect();
 c.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*8+'deg');c.style.setProperty('--rx',((e.clientY-r.top)/r.height-.5)*-8+'deg')});
document.addEventListener('pointerout',e=>{const c=e.target.closest&&e.target.closest('.grid .card');if(c){c.style.removeProperty('--rx');c.style.removeProperty('--ry')}});

// background: drifting signal mesh in the active accent colour
const cv=$('#bg'),cx=cv.getContext('2d');let W,H,P=[],m={x:-999,y:-999};
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;P=Array.from({length:Math.min(110,W*H/14000|0)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4}))}
addEventListener('resize',size);addEventListener('pointermove',e=>{m={x:e.clientX,y:e.clientY}});size();
function draw(){cx.clearRect(0,0,W,H);const col=getComputedStyle(root).getPropertyValue('--a').trim()||'#8b5cf6';cx.fillStyle=cx.strokeStyle=col;
 for(const p of P){if(!RM){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1}
  cx.globalAlpha=.7;cx.beginPath();cx.arc(p.x,p.y,1.6,0,6.3);cx.fill()}
 for(let i=0;i<P.length;i++){const a=P[i];
  for(let j=i+1;j<P.length;j++){const b=P[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<130){cx.globalAlpha=(1-d/130)*.35;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}}
  const d=Math.hypot(a.x-m.x,a.y-m.y);if(d<170){cx.globalAlpha=(1-d/170)*.8;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(m.x,m.y);cx.stroke()}}
 if(!RM)requestAnimationFrame(draw)}
draw();
