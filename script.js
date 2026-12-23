(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lerp=(a,b,t)=>a+(b-a)*t;
const WA='918383848516';
const PAGE=(location.pathname.split('/').pop()||'index.html').toLowerCase();
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}},sget(k){try{return sessionStorage.getItem(k)}catch(e){return null}},sset(k,v){try{sessionStorage.setItem(k,v)}catch(e){}}};

/* ====================== DATA ====================== */
const GROUPS=['Soft Skills & Stage','Hard Skills & Careers','Execution & Startups','Wellness & Global'];
const INI=[
 {n:'Fluency & Weekend Sessions',g:0,img:'fluency',d:'Regular practice to speak clearly and confidently.',who:'Anyone who freezes, rushes or fills silence with "umm".',do:'Short speaking rounds, peer feedback and weekend sessions that build a steady habit.',gain:'Clearer delivery, calmer nerves and a speaking routine you keep.'},
 {n:'InspireTalk',g:0,img:'inspire-talk',d:'Leadership talks and stage time.',who:'Students who want to lead from the front.',do:'Hear leadership stories, then take the stage and share your own.',gain:'Presence, storytelling and the confidence to address a room.'},
 {n:'Theatre Group',g:0,img:'theatre-group',d:'Expression, presence and storytelling.',who:'People who want to be more expressive on and off stage.',do:'Acting exercises, improvisation and performance with the group.',gain:'Voice control, body language and ease in front of people.'},
 {n:'Mock Interviews & Contests',g:1,img:'core-community',d:'The core student community: practise, compete, improve.',who:'Students preparing for internships, placements and competitions.',do:'Mock interview rounds and contests, each followed by feedback.',gain:'Interview readiness and a competitive edge.'},
 {n:'LinkedIn Personal Branding',g:1,img:'linkedin-branding',d:'Build a profile that opens doors.',who:'Students and early professionals with a thin or empty profile.',do:'Craft a headline, summary and posts that show your real work.',gain:'A profile recruiters and collaborators remember.'},
 {n:'InteractUp Professionals',g:1,img:'professionals',d:'Networking for working professionals.',who:'Working professionals who want a peer network.',do:'Meet, share and learn alongside other professionals.',gain:'Contacts, perspective and mentoring opportunities.'},
 {n:'Live Projects',g:2,img:'live-projects',d:'Audits, research and campus activation with real briefs.',who:'Students who want proof of work, not just marks.',do:'Join a team on a live brief such as an audit, research study or activation.',gain:'Field experience and a deliverable you can show.',more:'live-projects.html'},
 {n:'Blueprint Syndicate',g:2,img:'blueprint-syndicate',d:'Turn plans into execution.',who:'Doers with plans who struggle to ship.',do:'Structured planning with accountability from peers.',gain:'A habit of finishing what you start.'},
 {n:'Start-Up Group',g:2,img:'startup-group',d:'For people building something of their own.',who:'Aspiring founders and early builders.',do:'Share progress, get feedback and find collaborators.',gain:'Co-founders, feedback and momentum.'},
 {n:'Mind Nutrients',g:2,img:'mind-nutrients',d:'Invite-only peer learning: groups teach a topic in 10 minutes.',who:'Curious members who learn best by teaching.',do:'Groups of 6–7 prepare and teach a topic in 10 minutes, such as AI, valuation or strategy.',gain:'Fast learning, structured thinking and teaching skills.'},
 {n:'Connect Circle',g:3,img:'connect-circle',d:'Peer support and friendship.',who:'Anyone who wants a supportive circle.',do:'Meetups, including city chapter meetups.',gain:'Friendship, support and a sense of belonging.'},
 {n:'InteractUp Social',g:3,img:'interactup-social',d:'School and community welfare work.',who:'Members who want to give back.',do:'Take part in school and community welfare activities.',gain:'Purpose, leadership and real community impact.'},
 {n:'InteractUp International',g:3,img:'interactup-international',d:'Monthly international youth conferences.',who:'Students and young professionals curious about the world.',do:'Join monthly international youth conferences.',gain:'A global network and cross-cultural exposure.'}];
const PATHS={
 student:{t:'For students',d:'Beat stage fear, build a portfolio and meet people who are going places.',i:[['Weekly speaking sessions','Fluency, debates and impromptu rounds.'],['Mock interviews & contests','Practise before it counts.'],['Live projects','Real audits and research across 45+ cities.'],['Streak certificates','LinkedIn-verifiable proof of consistency.']],cta:['Join the community','community.html']},
 college:{t:'For colleges',d:'Give your students exposure, confidence and employability, without adding to your workload.',i:[['Campus chapter','A student-run InteractUp chapter on your campus.'],['University Immersion','2–7 days in New Delhi for 20+ students.'],['Branded competitions','Co-host national-level contests.'],['Placement readiness','Interview and communication practice at scale.']],cta:['See college options','colleges.html']},
 company:{t:'For companies & brands',d:'Reach and work with motivated young talent across India.',i:[['Live project tracks','Mystery audits, market and youth research, campus activation.'],['Branded challenges','Competitions built around your brief.'],['Corporate collaborations','Co-created programmes with student teams.'],['Talent pipeline','Meet candidates through their work, not just CVs.']],cta:['Partner with us','partners.html']},
 founder:{t:'For founders & builders',d:'Find co-founders, test ideas and learn from peers.',i:[['Startup Launch','Co-founder matching and launch support.'],['Start-Up Group','A room of people building too.'],['Mind Nutrients','Invite-only peer learning on AI, valuation and strategy.'],['Blueprint Syndicate','Structured execution with accountability.']],cta:['Browse initiatives','initiatives.html']}};
const TR=[
 {n:'Mystery Audit',d:'Visit outlets as an anonymous customer and report on the experience against a checklist.',do:['Visit assigned outlets as a regular customer','Score service, cleanliness and process against a checklist','Document the visit with notes and evidence'],skills:'Observation, objectivity, clear reporting',out:'An audit report with scores and recommendations.'},
 {n:'Fixed Asset Audit',d:'Verify and document physical assets for an organisation, with structured reporting.',do:['Locate and tag assets against the register','Record location and condition','Flag missing or mismatched items'],skills:'Attention to detail, documentation, process discipline',out:'A reconciled asset list with exceptions highlighted.'},
 {n:'Stock Audit',d:'Count and reconcile inventory in the field and flag discrepancies.',do:['Count stock in the field','Reconcile counts with records','Report variances and likely causes'],skills:'Accuracy, teamwork, spreadsheets',out:'A variance report the business can act on.'},
 {n:'Pan-India Market & Youth Research',d:'Run surveys and interviews to understand what young India thinks, buys and wants.',do:['Design questions with the team','Collect responses across cities','Analyse patterns and write up insights'],skills:'Research design, communication, analysis',out:'An insights report on young consumers.'},
 {n:'Campus Activation & Youth Awareness',d:'Plan and run on-campus activations and awareness drives.',do:['Plan the activation and logistics','Run the on-campus event','Measure reach and engagement'],skills:'Planning, event execution, outreach',out:'An activation summary with reach and learnings.'},
 {n:'Corporate Collaborations & Competitions',d:'Work on briefs and competitions set by partner organisations.',do:['Take a brief from a partner','Develop and test a solution as a team','Present the final idea'],skills:'Problem solving, teamwork, presenting',out:'A solution or pitch presented to the partner.'}];
const TOPICS=['Describe a failure that taught you something','Should college attendance be optional?','Sell me this pen','If you ran India\'s youth ministry for a day','The best advice you ignored','Is AI a threat or a teammate?','A skill everyone should learn by 20','Describe your city to an alien','Why startups fail','What does leadership mean to you?'];
const NAV=[['about.html','About'],['initiatives.html','Initiatives'],['live-projects.html','Projects'],['speaker-booth.html','Booth'],['community.html','Community'],['colleges.html','Colleges'],['partners.html','Partner']];

/* ====================== SHARED CHROME ====================== */
const cube='<div class="cube"><i></i><i></i><i></i><i></i><i></i><i></i></div>',gyro='<div class="gyro"><i></i><i></i><i></i></div>',cross='<div class="cross"></div>';
const SH=[["left:-1%;top:12%",".06",cube],["right:-2%;top:20%","-.05",gyro],["left:3%;top:33%","-.04",cross],["right:1%;top:44%",".05",cube],["left:-3%;top:55%",".04",gyro],["right:3%;top:63%","-.06",cross],["left:1%;top:74%",".05",cube],["right:-2%;top:84%","-.04",gyro],["left:4%;top:92%",".06",cross]];
document.body.insertAdjacentHTML('afterbegin',`<div class="mesh" aria-hidden="true"></div><div class="grain" aria-hidden="true"></div><div class="deco" aria-hidden="true">${SH.map(s=>`<div class="dc" style="${s[0]}" data-s="${s[1]}">${s[2]}</div>`).join('')}</div><div class="ring-cur" aria-hidden="true"></div><div class="progress" aria-hidden="true"></div><nav class="rail" id="rail" aria-label="Section progress"></nav>`);
const IC={'about.html':'<path d="M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 3.6-7 8-7s8 3 8 7"/>','initiatives.html':'<path d="M3 9l9-5 9 5-9 5-9-5zM7 11.5V16c0 1.5 2.2 3 5 3s5-1.500 5-3v-4.500"/>','live-projects.html':'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2M3 13h18"/>','speaker-booth.html':'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>','community.html':'<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-3.500 3-6 6.500-6s6.500 2.500 6.500 6M16 5a3.500 3.500 0 010 7M18 14c2.200.8 3.500 3 3.500 6"/>','colleges.html':'<path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6"/>','partners.html':'<path d="M3 12l5-5 4 3 4-3 5 5-6 6a3 3 0 01-4 0l-8-6zM8 7L3 12M16 7l5 5"/>'};
const navHTML=`<header class="nav glass" id="nav"><a class="brand" href="index.html" aria-label="InteractUp home"><img class="logo-img" src="assets/photos/logo.png" alt="" width="34" height="34"><span>Interact<em>Up</em></span></a><nav aria-label="Primary" id="menu"><small class="nlabel">Explore the community</small>${NAV.map(n=>`<a href="${n[0]}"${PAGE===n[0]?' class="on" aria-current="page"':''}><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n[0]]||''}</svg><span>${n[1]}</span></a>`).join('')}</nav><button class="kbtn" id="theme" aria-label="Switch between light and dark theme">◐</button><button class="kbtn" id="kbtn" aria-label="Open quick navigation (Ctrl K)">⌘K</button><a class="pill-btn" href="#join" id="joinBtn">Join free</a><button class="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span></button><div class="nfoot"><i></i>People. Potential. Possibility.</div></header>`;
$('#pre').insertAdjacentHTML('afterend',navHTML);
$('#nav').insertAdjacentHTML('afterbegin','<button type="button" class="nmin" id="nmin" aria-label="Collapse or expand menu"><span></span><span></span><span></span></button>');
try{if(localStorage.getItem('iu-nav')==='min')document.body.classList.add('nav-min')}catch(e){}
$('#nmin').addEventListener('click',function(){var m=document.body.classList.toggle('nav-min');try{localStorage.setItem('iu-nav',m?'min':'full')}catch(e){}});
document.querySelectorAll('#menu a').forEach(function(a){a.title=a.textContent});
const footHTML=`<section id="join" class="join"><p class="eyebrow">Your turn</p><h2>Start before <em>you're ready.</em></h2><p class="sub">Join the free community and speak at your first session this week.</p><div class="cta"><a class="pill-btn hot big" href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0" target="_blank" rel="noopener">Join the WhatsApp community</a><a class="pill-btn big" href="https://www.linkedin.com/company/interactup/" target="_blank" rel="noopener">LinkedIn</a><a class="pill-btn big" href="https://www.instagram.com/interactup/" target="_blank" rel="noopener">Instagram</a></div></section><footer><div class="wordmark" aria-hidden="true">InteractUp</div><p class="tagline">People. Potential. Possibility.</p><div class="foot-cols"><div><b>Explore</b>${NAV.map(n=>`<a href="${n[0]}">${n[1]}</a>`).join('')}<a href="index.html">Home</a></div><div><b>Community</b><a href="community.html#circle">Find your circle</a><a href="community.html#streak">Streak ladder</a><a href="speaker-booth.html#booth">Speaker booth</a></div><div><b>Work with us</b><a href="colleges.html">University Immersion</a><a href="live-projects.html">Live projects</a><a href="partners.html#partner">Contact the team</a></div></div><p class="made">Made for the next version of you.</p><div class="foot-row"><span>© 2026 InteractUp Community. Concept redesign for the InteractUp Nexus National Hackathon.</span><a href="https://www.interactup.in" target="_blank" rel="noopener">Original site ↗</a></div></footer><div class="pal" id="pal" hidden><div class="pal-box glass" role="dialog" aria-label="Quick navigation"><input id="palIn" placeholder="Jump to… (try “speak”, “college”, “projects”)" aria-label="Search pages"><ul id="palList"></ul></div></div>`;
$('main').insertAdjacentHTML('afterend',footHTML);
/* extra chrome: announcement pill, side tag, avatar stack, mono index line */
document.body.insertAdjacentHTML('beforeend','<a class="annc glass" href="speaker-booth.html#booth" id="annc"><i class="pulse"></i><span>The next generation doesn\u2019t wait for a mic. Take the 30-second challenge \u2197</span><button type="button" aria-label="Dismiss" id="anncX">\u00d7</button></a><div class="sidetag" aria-hidden="true">New voices welcome \u00b7 Always</div>');
$('#anncX').addEventListener('click',function(e){e.preventDefault();e.stopPropagation();$('#annc').remove()});
var jn=$('#join .cta');if(jn)jn.insertAdjacentHTML('afterend','<div class="avs rv"><span class="av">R</span><span class="av">A</span><span class="av">M</span><span class="av">+</span><p>A place for your first step. Across 45+ campus communities.</p></div>');
var IDX={'index.html':'Speak / Lead / Build','about.html':'Mission / People / Questions','initiatives.html':'Speak / Lead / Launch','live-projects.html':'Audit / Research / Activate','speaker-booth.html':'Topic / Speak / Reflect','community.html':'Circles / Streaks / Belonging','colleges.html':'Campus / Delhi / Immersion','partners.html':'Campus / Projects / Partners'};
var ph=$('.page-hero .eyebrow');if(ph&&IDX[PAGE])ph.insertAdjacentHTML('afterend','<p class="idxline">'+IDX[PAGE].toUpperCase().split(' / ').join(' <b>/</b> ')+'</p>');


/* theme */
const root=document.body;
{const t=store.get('iu-theme');if(t?t==='light':matchMedia('(prefers-color-scheme:light)').matches)root.classList.add('light')}
$('#theme').onclick=()=>{const l=root.classList.toggle('light');store.set('iu-theme',l?'light':'dark')};

/* preloader + page transitions */
const preN=$('#preN');
function loaded(){document.body.classList.add('loaded')}
if(!store.sget('iuSeen')&&!reduce){let pv=0;const t=setInterval(()=>{pv=Math.min(100,pv+Math.ceil(Math.random()*9));preN.textContent=pv;if(pv>=100){clearInterval(t);store.sset('iuSeen','1');setTimeout(loaded,250)}},45)}
else{preN.textContent='100';setTimeout(loaded,reduce?0:120)}
setTimeout(loaded,4000);
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.button||a.target==='_blank'||a.hasAttribute('download'))return;
 const u=new URL(a.href,location.href);if(u.origin!==location.origin&&u.protocol!=='file:')return;if(!/\.html$|\/$/.test(u.pathname))return;
 if(u.pathname===location.pathname&&u.hash)return;if(reduce)return;
 e.preventDefault();document.body.classList.add('leave');setTimeout(()=>{location.href=a.href},480)});
addEventListener('pageshow',e=>{if(e.persisted)document.body.classList.remove('leave')});
/* join button: scroll to footer CTA on this page */
$('#joinBtn').onclick=e=>{e.preventDefault();$('#join').scrollIntoView({behavior:reduce?'auto':'smooth'})};

/* nav, burger, progress, cursor */
const burger=$('.burger'),menu=$('#menu');
burger.onclick=()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)};
const bar=$('.progress');addEventListener('scroll',()=>{bar.style.width=scrollY/Math.max(1,document.body.scrollHeight-innerHeight)*100+'%'},{passive:true});
const rc=$('.ring-cur');let cx=0,cy=0,rx=0,ry=0;const mouse={x:0,y:0,tx:0,ty:0};
addEventListener('pointermove',e=>{cx=e.clientX;cy=e.clientY;mouse.tx=(e.clientX/innerWidth-.5)*2;mouse.ty=-(e.clientY/innerHeight-.5)*2},{passive:true});
(function rcl(){rx=lerp(rx,cx,.18);ry=lerp(ry,cy,.18);rc.style.transform=`translate(${rx}px,${ry}px)`;requestAnimationFrame(rcl)})();
document.addEventListener('pointerover',e=>rc.classList.toggle('big',!!e.target.closest('.card,.trk-tab,.door,.circ,.olg')&&!e.target.closest('a:not(.door)')));

/* split headline */
$$('.split').forEach(el=>{const t=el.textContent;el.textContent='';[...t].forEach((c,i)=>{const s=document.createElement('span');s.className='ch';s.style.setProperty('--i',i+(el.closest('.r2')?8:0));s.textContent=c;el.append(s)})});

/* reveal + counters + scramble */
function count(el){const t=+el.dataset.count,s=el.dataset.suffix||'',t0=performance.now();
 (function f(n){const k=Math.min(1,Math.max(0,(n-t0)/1800));el.textContent=Math.round(t*(1-Math.pow(1-k,4))).toLocaleString('en-IN')+s;if(k<1)requestAnimationFrame(f)})(t0)}
function scramble(el){if(reduce||!el)return;const t=el.dataset.t||el.textContent;el.dataset.t=t;let i=0;const ch='01<>/#ABCDEFGHJKLMNPRSTUVWXYZ';
 const iv=setInterval(()=>{el.textContent=[...t].map((c,k)=>c===' '?' ':k<i?c:ch[Math.random()*ch.length|0]).join('');if(i++>=t.length){clearInterval(iv);el.textContent=t}},26)}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);if(e.target.dataset.count)count(e.target);$$('[data-count]',e.target).forEach(count);if(e.target.classList.contains('head'))scramble($('.eyebrow',e.target))}}),{threshold:.15});
const watch=()=>$$('.rv:not([data-w])').forEach(el=>{el.dataset.w=1;io.observe(el)});
watch();
$$('.float b').forEach(b=>setTimeout(()=>count(b),2000));

/* ====================== ANIMATION LOOP ====================== */
const heroArt=$('.hero-art'),decos=$$('.dc'),mt=$$('.mtrack');
let vel=0,lastY=scrollY,ringY=0,ringV=.18,ringDrag=false,ringVis=false,ringEl=null;
function frame(){
 mouse.x=lerp(mouse.x,mouse.tx,.06);mouse.y=lerp(mouse.y,mouse.ty,.06);
 if(heroArt&&!reduce&&scrollY<innerHeight*1.2){heroArt.style.setProperty('--px',(mouse.x*-22)+'px');heroArt.style.setProperty('--py',(mouse.y*14-scrollY*.12)+'px')}
 const dy=scrollY-lastY;lastY=scrollY;vel=lerp(vel,dy,.1);
 if(mt.length){const d=Math.max(8,45-Math.abs(vel)*2)+'s';mt.forEach(m=>m.style.animationDuration=d)}
 if(manifestOn)manifest();
 if(ringEl&&ringVis){if(!ringDrag){ringY+=ringV;ringV=lerp(ringV,.18,.03)}ringEl.style.transform=`rotateX(-7deg) rotateY(${ringY+scrollY*.04}deg)`}
 decos.forEach(d=>{const k=+d.dataset.s;d.style.translate=`0 ${scrollY*k}px`;d.style.rotate=`${scrollY*k*4}deg`});
 requestAnimationFrame(frame)}
let manifestOn=false,manifest=()=>{};

/* ====================== RAIL ====================== */
{const secs=$$('main [data-rail]');
 if(secs.length>1){const rail=$('#rail');rail.innerHTML=secs.map((s,i)=>{if(!s.id)s.id='sec'+i;return `<a href="#${s.id}" data-id="${s.id}" aria-label="${s.dataset.rail}"><span>${s.dataset.rail}</span></a>`}).join('');
  const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('a',rail).forEach(a=>a.classList.toggle('on',a.dataset.id===e.target.id))}),{rootMargin:'-45% 0px -50%'});secs.forEach(s=>ro.observe(s))}
 else $('#rail').remove()}

/* ====================== COMMAND PALETTE ====================== */
const ENTRIES=[['Home','index.html','top hero'],['About InteractUp','about.html','mission who ngo'],['All initiatives','initiatives.html','programs 13 ecosystems'],['Live projects','live-projects.html','audit research tracks'],['30-Second Speaker Booth','speaker-booth.html#booth','speak talk practice'],['Speaking tips','speaker-booth.html#tips','confidence'],['Community','community.html','circles'],['Find your circle quiz','community.html#circle','match'],['Streak ladder','community.html#streak','certificate'],['University Immersion','colleges.html','college delhi'],['Immersion cost estimate','colleges.html#immersion','price calculator'],['Partner with us','partners.html','brand company collaborate'],['Contact the team','partners.html#partner','whatsapp message'],['FAQ','about.html#faq','questions help'],['Join the community','#join','whatsapp free']];
const pal=$('#pal'),pin=$('#palIn'),pl=$('#palList');let sel=0,list=[];
function renderPal(){const q=pin.value.toLowerCase();list=ENTRIES.filter(e=>(e[0]+e[2]).toLowerCase().includes(q));sel=Math.min(sel,Math.max(0,list.length-1));
 pl.innerHTML=list.map((e,i)=>`<li class="${i===sel?'sel':''}"><a href="${e[1]}">${e[0]}</a></li>`).join('')||'<li><a>No matches</a></li>';
 $$('a[href]',pl).forEach(a=>a.addEventListener('click',()=>pal.hidden=true))}
const openP=()=>{pal.hidden=false;pin.value='';sel=0;renderPal();pin.focus()},closeP=()=>pal.hidden=true;
$('#kbtn').onclick=openP;pal.onclick=e=>{if(e.target===pal)closeP()};pin.oninput=()=>{sel=0;renderPal()};
addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();pal.hidden?openP():closeP();return}
 if(pal.hidden)return;
 if(e.key==='Escape')closeP();
 else if(e.key==='ArrowDown'){e.preventDefault();sel=Math.min(sel+1,list.length-1);renderPal()}
 else if(e.key==='ArrowUp'){e.preventDefault();sel=Math.max(sel-1,0);renderPal()}
 else if(e.key==='Enter'&&list[sel]){const a=$$('a[href]',pl)[sel];if(a)a.click()}});

/* magnetic buttons */
if(!reduce)document.addEventListener('pointermove',e=>{const b=e.target.closest('.pill-btn');if(!b)return;const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.2}px,${(e.clientY-r.top-r.height/2)*.3}px)`});
document.addEventListener('pointerout',e=>{const b=e.target.closest&&e.target.closest('.pill-btn');if(b&&!b.contains(e.relatedTarget))b.style.transform=''});

/* ====================== INITIATIVE CARDS (home featured + initiatives page) ====================== */
const cards=$('#cards');
function openModal(i){const m=INI[i],M=$('#modal');if(!M)return;
 $('#mImg').src=`assets/photos/${m.img}.jpg`;$('#mImg').alt=m.n;$('#mGroup').textContent=GROUPS[m.g];$('#mTitle').textContent=m.n;$('#mBlurb').textContent=m.d;$('#mWho').textContent=m.who;$('#mDo').textContent=m.do;$('#mGain').textContent=m.gain;
 const more=$('#mMore');if(m.more){more.href=m.more;more.textContent='See how it works'}else{more.href='community.html#circle';more.textContent='Find your circle'}
 M.hidden=false;document.body.classList.add('lock');$('#mClose').focus()}
function closeModal(){const M=$('#modal');if(M){M.hidden=true;document.body.classList.remove('lock')}}
if(cards){
 const feat=+cards.dataset.featured||0;const FEAT=[0,3,6,8,9,12];
 const idx=feat?FEAT.slice(0,feat):INI.map((_,i)=>i);
 idx.forEach(i=>{const m=INI[i],c=document.createElement('article');c.className='card glass rv';c.dataset.g=m.g;c.tabIndex=0;c.setAttribute('role','button');
  c.innerHTML=`<img class="cimg" src="assets/photos/${m.img}.jpg" alt="${m.n}" loading="lazy" width="560" height="316"><span class="tag">${GROUPS[m.g]}</span><h3>${m.n}</h3><p>${m.d}</p><span class="more">${feat?'Learn more →':'Open details →'}</span>`;
  c.onpointermove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');if(!reduce)c.style.transform=`perspective(800px) rotateY(${(x-.5)*10}deg) rotateX(${(.5-y)*10}deg)`};
  c.onpointerleave=()=>c.style.transform='';
  const go=()=>{if($('#modal'))openModal(i);else location.href='initiatives.html'};
  c.addEventListener('click',go);c.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}});cards.append(c)});
 const chips=$('#chips');
 if(chips)['All',...GROUPS].forEach((g,i)=>{const b=document.createElement('button');b.textContent=g;b.className=i?'':'on';b.onclick=()=>{$$('button',chips).forEach(x=>x.classList.toggle('on',x===b));$$('.card',cards).forEach(c=>c.classList.toggle('hide',i&&+c.dataset.g!==i-1))};chips.append(b)});
 if($('#modal')){$('#mClose').onclick=closeModal;$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')closeModal()});addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#modal').hidden)closeModal()});
  const q=decodeURIComponent((location.hash||'').slice(1));const f=INI.findIndex(m=>m.img===q);if(f>-1)setTimeout(()=>openModal(f),600)}
 watch()}

/* ====================== ABOUT: audience tabs + ecosystems ====================== */
const panel=$('#pathPanel');
if(panel){const showPath=k=>{const p=PATHS[k];panel.innerHTML=`<div><h3>${p.t}</h3><p>${p.d}</p><a class="pill-btn hot" href="${p.cta[1]}">${p.cta[0]}</a></div><ul>${p.i.map((x,n)=>`<li style="animation-delay:${n*90}ms"><b>${x[0]}</b><span>${x[1]}</span></li>`).join('')}</ul>`};
 $$('.tabs button').forEach(b=>b.onclick=()=>{$$('.tabs button').forEach(x=>x.classList.toggle('on',x===b));showPath(b.dataset.p)});showPath('student')}
const eco=$('#eco');
if(eco){eco.innerHTML=GROUPS.map((g,gi)=>`<article class="eco-g glass rv"><span class="en">0${gi+1}</span><h3>${g}</h3><ul>${INI.filter(m=>m.g===gi).map(m=>`<li><a href="initiatives.html#${m.img}">${m.n}</a></li>`).join('')}</ul></article>`).join('');watch()}

/* ====================== HOME: typing, marquees, manifesto, ring ====================== */
const sw=$('#swap');
if(sw){const WORDS=['speak','lead','build','launch','connect'];let wi=0,ci=0,del=false;
 (function type(){const w=WORDS[wi];sw.textContent=w.slice(0,ci);if(!del&&ci===w.length){del=true;return setTimeout(type,1400)}if(del&&ci===0){del=false;wi=(wi+1)%WORDS.length}ci+=del?-1:1;setTimeout(type,del?50:100)})()}
const m1=$('#m1'),m2=$('#m2');
if(m1){const mk=a=>[...a,...a].map(i=>`<span>${i}</span>`).join('');m1.innerHTML=mk(['Speak','Lead','Build','Launch','Connect','Compete']);m2.innerHTML=mk(INI.map(i=>i.n))}
const mf=$('#manifest');
if(mf){mf.innerHTML=mf.textContent.split(' ').map(w=>`<span class="wd">${w}</span>`).join(' ');const wds=$$('.wd',mf),msec=$('#manifesto');
 manifest=()=>{const r=msec.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight))),n=Math.round(p*1.15*wds.length);wds.forEach((w,i)=>w.classList.toggle('on',i<n))};
 manifestOn=!reduce;if(reduce)wds.forEach(w=>w.classList.add('on'))}
const cyl=$('#cyl'),stage=$('#stage3d');
if(cyl){const RING=[['event-stage','Live stage'],['fluency','Fluency'],['startup-group','Start-Up Group'],['theatre-group','Theatre'],['event-cafe','Peer meetups'],['live-projects','Live Projects'],['inspire-talk','InspireTalk'],['interactup-international','International'],['event-skills','Skills sessions'],['mind-nutrients','Mind Nutrients']];
 ringEl=cyl;cyl.innerHTML=RING.map((r,i)=>`<figure class="pane" style="--i:${i}"><img src="assets/photos/${r[0]}.jpg" alt="${r[1]}" loading="lazy" draggable="false"><figcaption>${r[1]}</figcaption></figure>`).join('');
 const sizeRing=()=>{const n=RING.length,w=innerWidth<700?170:250;cyl.style.setProperty('--n',n);cyl.style.setProperty('--w',w+'px');cyl.style.setProperty('--r',Math.round(w/2/Math.tan(Math.PI/n))+26+'px')};sizeRing();addEventListener('resize',sizeRing);
 new IntersectionObserver(es=>ringVis=es[0].isIntersecting,{rootMargin:'200px'}).observe(stage);
 let lx=0;stage.addEventListener('pointerdown',e=>{ringDrag=true;lx=e.clientX;stage.setPointerCapture(e.pointerId)});
 stage.addEventListener('pointermove',e=>{if(!ringDrag)return;const dx=e.clientX-lx;lx=e.clientX;ringY+=dx*.35;ringV=dx*.35});
 const end=()=>ringDrag=false;stage.addEventListener('pointerup',end);stage.addEventListener('pointercancel',end)}

/* ====================== LIVE PROJECTS: track explorer ====================== */
const tabs=$('#trkTabs');
if(tabs){const pnl=$('#trkPanel');
 tabs.innerHTML=TR.map((t,i)=>`<button class="trk-tab${i?'':' on'}" role="tab" data-i="${i}"><span>0${i+1}</span>${t.n}</button>`).join('');
 const show=i=>{const t=TR[i];pnl.innerHTML=`<p class="eyebrow">Track 0${i+1}</p><h3>${t.n}</h3><p class="sub">${t.d}</p><div class="trk-cols"><div><h4>What you do</h4><ul>${t.do.map(x=>`<li>${x}</li>`).join('')}</ul></div><div><h4>Skills you build</h4><p>${t.skills}</p><h4>What you deliver</h4><p>${t.out}</p></div></div><div class="cta"><a class="pill-btn hot" href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0" target="_blank" rel="noopener">Join as a student</a><a class="pill-btn" href="partners.html#partner">Commission this track</a></div>`;
  $$('.trk-tab',tabs).forEach((b,k)=>b.classList.toggle('on',k===i))};
 tabs.addEventListener('click',e=>{const b=e.target.closest('.trk-tab');if(b)show(+b.dataset.i)});show(0);
 const h=(location.hash||'').match(/^#track-(\d)$/);if(h)show(+h[1]-1)}

/* ====================== SPEAKER BOOTH ====================== */
const topicEl=$('#topic');
if(topicEl){let DUR=30,T=30,timer,audio,an,run=false,peaks=0,spoken=0,energy=[],quiet=0;
 const timeEl=$('#time'),ring=$('#ringFg'),btn=$('#boothBtn'),wave=$('#wave'),wc=wave.getContext('2d'),note=$('#boothNote'),CIRC=339.3;
 const newTopic=()=>topicEl.textContent=TOPICS[Math.random()*TOPICS.length|0];
 $('#topicBtn').onclick=()=>{if(!run)newTopic()};
 $$('.mode').forEach(b=>b.onclick=()=>{if(run)return;DUR=+b.dataset.d;$$('.mode').forEach(x=>x.classList.toggle('on',x===b));timeEl.textContent=DUR;ring.style.strokeDashoffset=0});
 const paint=()=>{wc.clearRect(0,0,wave.width,wave.height);
  if(!an){wc.strokeStyle='rgba(255,255,255,.15)';wc.beginPath();wc.moveTo(0,40);wc.lineTo(600,40);wc.stroke();return}
  const d=new Uint8Array(an.fftSize);an.getByteTimeDomainData(d);let sum=0;const g=wc.createLinearGradient(0,0,600,0);g.addColorStop(0,'#e8641c');g.addColorStop(.5,'#b3202a');g.addColorStop(1,'#ff8a3d');wc.strokeStyle=g;wc.lineWidth=2.5;wc.beginPath();
  d.forEach((v,i)=>{const y=v/255*80;sum+=Math.abs(v-128);i?wc.lineTo(i/d.length*600,y):wc.moveTo(0,y)});wc.stroke();
  const lvl=sum/d.length;energy.push(lvl);if(lvl>4)quiet=0;else if(++quiet===45)peaks++;if(lvl>4)spoken+=1/60};
 const loop=()=>{paint();if(run)requestAnimationFrame(loop)};
 const tick=()=>{timeEl.textContent=T;ring.style.strokeDashoffset=CIRC*(1-T/DUR);if(T--<=0)stop(true)};
 async function start(){if(topicEl.textContent.startsWith('Press'))newTopic();
  T=DUR;peaks=0;spoken=0;energy=[];quiet=0;$('#score').hidden=true;run=true;btn.textContent='Stop';
  try{const s=await navigator.mediaDevices.getUserMedia({audio:true});audio=new AudioContext();const src=audio.createMediaStreamSource(s);an=audio.createAnalyser();src.connect(an);audio.stream=s;note.textContent='Listening locally. Nothing leaves your device.'}
  catch(e){an=null;note.textContent='Microphone unavailable: running as a timer only.'}
  tick();loop();timer=setInterval(tick,1000)}
 function stop(done){clearInterval(timer);run=false;btn.textContent='Start speaking';
  if(audio){audio.stream.getTracks().forEach(t=>t.stop());audio.close();audio=null}
  const had=an;an=null;paint();
  if(had&&energy.length){const avg=energy.reduce((a,b)=>a+b,0)/energy.length;$('#sPace').textContent=Math.min(100,Math.round(avg*8))+'/100';$('#sPeaks').textContent=peaks;$('#sTime').textContent=Math.round(spoken);$('#score').hidden=false}
  if(done)note.textContent='Time! Come back tomorrow and beat your streak.';timeEl.textContent=done?'0':DUR;ring.style.strokeDashoffset=done?CIRC:0}
 btn.onclick=()=>run?stop(false):start();paint()}

/* ====================== COMMUNITY: quiz + streak ====================== */
const quiz=$('#quiz');
if(quiz){const Q=[['What do you want most right now?',[['Speak without fear','stage'],['A job or internship','career'],['To build something','build'],['Friends who get it','people']]],['Your ideal weekend session?',[['A debate or impromptu round','stage'],['Mock interview marathon','career'],['Pitching an idea','build'],['A relaxed meetup','people']]],['Pick a superpower',[['Commanding a room','stage'],['Cracking any interview','career'],['Spotting opportunities','build'],['Making anyone feel welcome','people']]]];
 const RES={stage:['The Stage Circle','Fluency & Weekend Sessions, InspireTalk and Theatre Group will get you speaking.'],career:['The Career Circle','Mock Interviews, LinkedIn Personal Branding and Live Projects will make you hireable.'],build:['The Builder Circle','Start-Up Group, Blueprint Syndicate and Mind Nutrients are your room.'],people:['The Connect Circle','Connect Circle and InteractUp Social will give you your people.']};
 let qi=0,tally={};const rq=()=>{if(qi>=Q.length){const k=Object.entries(tally).sort((a,b)=>b[1]-a[1])[0][0],r=RES[k];
  quiz.innerHTML=`<div class="res"><p class="eyebrow">Your match</p><h3>${r[0]}</h3><p>${r[1]}</p><a class="pill-btn hot" href="initiatives.html">Browse initiatives</a><button class="pill-btn" id="again">Retake</button></div>`;$('#again').onclick=()=>{qi=0;tally={};rq()};return}
  const[q,o]=Q[qi];quiz.innerHTML=`<div class="bar"><i style="width:${qi/Q.length*100}%"></i></div><h3>${q}</h3><div class="opts">${o.map(x=>`<button data-k="${x[1]}">${x[0]}</button>`).join('')}</div>`;
  $$('.opts button',quiz).forEach(b=>b.onclick=()=>{tally[b.dataset.k]=(tally[b.dataset.k]||0)+1;qi++;rq()})};rq()}
const rng=$('#streakRange');
if(rng){const STEPS=[[1,'First session','Attend and speak once'],[4,'Consistent speaker','A month of showing up'],[12,'Community regular','A full quarter'],[26,'Leader','Half a year; lead a session']],steps=$('#steps');
 const paintL=()=>{const w=+rng.value;$('#weeks').textContent=w;steps.innerHTML=STEPS.map(s=>`<li class="${w>=s[0]?'got':''}"><i></i><div>Week ${s[0]}: ${s[1]}<small>${s[2]}</small></div></li>`).join('')};rng.oninput=paintL;paintL()}

/* ====================== COLLEGES: calculator ====================== */
const inS=$('#inS'),inD=$('#inD');
if(inS){const calc=()=>{$('#oS').textContent=inS.value;$('#oD').textContent=inD.value;$('#est').textContent='₹'+(inS.value*inD.value*3000).toLocaleString('en-IN')};inS.oninput=inD.oninput=calc;calc();
 const ib=$('#immBtn');if(ib)ib.onclick=()=>{const f=$('#pForm');if(f){f.type.value='University Immersion';f.msg.value=`We're interested in the University Immersion: ${inS.value} students, ${inD.value} days.`}}}

/* ====================== PARTNER FORM -> WhatsApp ====================== */
const pf=$('#pForm');
if(pf)pf.onsubmit=e=>{e.preventDefault();const f=e.target,t=`Hi InteractUp, I'm ${f.name.value} from ${f.org.value}. Interest: ${f.type.value}. ${f.msg.value}`;open(`https://wa.me/${WA}?text=${encodeURIComponent(t)}`,'_blank','noopener')};

requestAnimationFrame(frame);
})();
