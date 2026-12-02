// Edit these details before publishing. Leave unknown contact fields empty.
const contact = { email: 'audreyleesaludaga3@gmail.com', phone: '09198502706', linkedin: '', github: 'https://github.com/itsnotlee12' };
// Replace these placeholders with your EmailJS Service ID, Template ID, and Public Key.
const emailjsConfig = { serviceId: 'service_nww2rlc', templateId: 'template_ffe7qp9', publicKey: 'Da4M6IgLUH2Vc2kBL' };
const skills = [
 ['code-2','Frontend',['HTML, CSS, JavaScript','React, Tailwind CSS','Vite']],
 ['server','Backend & databases',['PHP, Python','FastAPI','Node.js','MySQL, PostgreSQL, Supabase']],
 ['smartphone','Mobile & AI',['React Native, Expo','CNN model integration']],
 ['wrench','Tools & practices',['Git, GitHub','Figma','Canva','UI/UX Design','Database modeling','System testing']]
];
const projects = [
 {name:'DermAI',type:'Capstone · Team project',category:'AI & mobile',description:'A StartUP web and mobile AI-assisted skin condition analysis system with a dermatology clinic finder for Cebu. Supports preliminary skin analysis, clinic discovery, appointment workflows and administrative review. AI results are informational, not a medical diagnosis.',tech:['React','React Native','Python','Supabase','FastAPI','ResNet50','MobileNetV2', 'tailwind css', 'Node.js'],icon:'code',github:'https://github.com/OppaJoshua/dermaiVersion9.git'},
 {name:'MiralServe',type:'Academic · Team project',category:'Web',description:'A client based management system for Phil Miral Welfare Paglaum Center that streamlines program enrollment, appointment scheduling, vocational rehabilitation services and announcements through user and administrator dashboards.',tech:['PHP','HTML', 'JavaScript','MySQL','tailwind css'],icon:'hand-heart',github:'https://github.com/itsnotlee12/MiralServee'},
 {name:'Lapu-Lapu City District Hospital',type:'Academic project',category:'Web',description:'A modern, responsive healthcare website designed for Lapu-Lapu City District Hospital. It features hospital information, healthcare services, patient guides, and an interactive appointment booking demo. The website emphasizes accessibility, intuitive navigation, and a professional, patient-centered UI/UX design.',tech:['HTML', 'Tailwind CSS', 'JavaScript','Supabase'],icon:'hospital',github:'https://github.com/itsnotlee12/LAPU-LAPU-CITY-DISTRICT-HOSPITAL'},
 {name:'Iancris Electronics',type:'Academic · Team project',category:'Web',description:'IanCris Electronics is a Client Web-based e-commerce system developed using PHP, MySQL, JavaScript, and Firebase. It features product browsing, shopping cart, order placement, user authentication, chatbot assistance, and an admin dashboard for managing products, orders, customers, and service requests, enhancing business operations and customer experience',tech:['PHP','JavaScript','Firebase','mysql'],icon:'globe',github:'https://github.com/itsnotlee12/iancris-electronics.git'},
 {name:'Printing Services',type:'Academic · Team project',category:'Web',description:'A comprehensive web-based Printing Services Management System built to streamline online print ordering, custom file uploads, pickup scheduling, and print job workflow management for both customers and administrators.',tech:['PHP','Tailwind CSS','MySQL','JavaScript','HTML'],icon:'layout',github:'https://github.com/itsnotlee12/Printing_Services.git'},
 {name:'Biometric Senior Citizen',type:'Academic project',category:'Web',description:'A web-based for Senior Citizen.',tech:['C#','ASP.NET','HTML','CSS','SQL','jQuery','JavaScript'],icon:'code',github:'https://github.com/itsnotlee12/Biometric-Senior-Citizen.git'}
];
// Add real screenshots to these folders. Missing images are hidden automatically.
const folders=['dermai','miralserve','district-hospital','iancris-electronics','printing-services','biometric-senior'];
projects.forEach((p,i)=>{p.images=['cover','dashboard','feature'].map((name,j)=>({src:`images/${folders[i]}/${name}.jpg`,caption:['Project overview','Dashboard','Key feature'][j]}));});
const available=new Map();
const gallery=document.querySelector('#gallery');
function projectMedia(p){const items=available.get(p)||[];return items.length?`<div class="media" data-preview="${items[0].src}" data-title="${escapeHTML(p.name)}" title="Click to view full image"><img src="${items[0].src}" alt="${escapeHTML(p.name)} screenshot" loading="lazy"></div>`:`<div class="project-placeholder">${icon('image','w-8 h-8 stroke-1')}<span class="text-xs">Add project screenshots</span></div>`;}
document.querySelector('#project-grid').addEventListener('click',e=>{const m=e.target.closest('.media');if(m&&gallery){document.querySelector('#gallery-image').src=m.dataset.preview;document.querySelector('#gallery-title').textContent=m.dataset.title;if(!gallery.open)gallery.showModal();}});
if(gallery){document.querySelector('#gallery-close')?.addEventListener('click',()=>gallery.close());gallery.addEventListener('click',e=>{if(e.target===gallery)gallery.close();});}
const icons=()=>window.lucide?.createIcons();
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon=(name,cls='w-5 h-5')=>`<i data-lucide="${name}" class="${cls}" aria-hidden="true"></i>`;
document.querySelector('#skills-grid').innerHTML=skills.map(([i,title,items])=>`<article class="glass card lift"><div class="tile">${icon(i,'')}</div><h3>${title}</h3><ul>${items.map(s=>`<li>${escapeHTML(s)}</li>`).join('')}</ul></article>`).join('');
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
const revealObserver=typeof IntersectionObserver!=='undefined'?new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove('reveal-pending');entry.target.classList.add('reveal-visible');revealObserver.unobserve(entry.target);}});},{threshold:.08}):null;
function observeReveals(){if(!revealObserver||reducedMotion.matches)return;document.querySelectorAll('main section:not(#home) h2, #about>div, #education article, #achievements article, #skills-grid article, .project, #filters, .panel, footer').forEach((el,i)=>{if(el.dataset.reveal)return;el.dataset.reveal='1';el.style.setProperty('--delay',`${(i%4)*65}ms`);el.classList.add('reveal-pending');revealObserver.observe(el);});}
const filters=['All','Web','AI & mobile'];
function render(filter='All'){
 document.querySelector('#filters').innerHTML=filters.map(f=>`<button type="button" data-filter="${f}" aria-pressed="${f===filter}">${f}</button>`).join('');
 document.querySelector('#project-grid').innerHTML=projects.filter(p=>filter==='All'||p.category===filter).map(p=>`<article class="project glass">${projectMedia(p)}<div class="project-copy"><p class="kind">${escapeHTML(p.type)}</p><h3>${escapeHTML(p.name)}</h3><p class="desc">${escapeHTML(p.description)}</p><div class="tech">${p.tech.map(t=>`<span class="chip">${escapeHTML(t)}</span>`).join('')}</div><div class="plinks">${p.github?`<a href="${p.github}" target="_blank" rel="noopener noreferrer">${icon('github','w-4 h-4')} Source code ${icon('arrow-up-right','w-3 h-3')}</a>`:''}${p.demo?`<a href="${p.demo}">Live demo ${icon('external-link','w-4 h-4')}</a>`:''}</div></div></article>`).join('');icons();observeReveals();
}
document.querySelector('#filters').addEventListener('click',e=>{const b=e.target.closest('button[data-filter]');if(b){render(b.dataset.filter);document.querySelector(`[data-filter="${b.dataset.filter}"]`).focus();}});
const links=[['github','GitHub',contact.github],['mail','Email',contact.email?'mailto:'+contact.email:''],['phone','Phone',contact.phone?'tel:'+contact.phone.replace(/[^+\d]/g,''):''],['linkedin','LinkedIn',contact.linkedin]];
document.querySelector('#contact-links').innerHTML=links.filter(x=>x[2]).map(([i,label,url])=>`<a class="clink" href="${escapeHTML(url)}">${icon(i)}<span>${label==='Email'?escapeHTML(contact.email):label==='Phone'?escapeHTML(contact.phone):label}</span>${icon('arrow-up-right','w-4 h-4 ml-auto')}</a>`).join('');
const contactForm=document.querySelector('#contact-form'),contactStatus=document.querySelector('#contact-status');
if(contactForm){
 const submitBtn=contactForm.querySelector('.btn-submit');
 const fields={name:{el:contactForm.elements.name,err:document.querySelector('#error-name'),msg:'Please enter your full name.'},email:{el:contactForm.elements.email,err:document.querySelector('#error-email'),msg:'Please enter your email address.'},message:{el:contactForm.elements.message,err:document.querySelector('#error-message'),msg:'Please enter your message.'}};
 const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
 let isSending=false,lastSentAt=0;
 const setError=(f,text)=>{f.err.textContent=text;f.el.classList.toggle('is-invalid',!!text);f.el.setAttribute('aria-invalid',text?'true':'false');};
 const showStatus=(text,isError=false)=>{if(!contactStatus)return;contactStatus.classList.toggle('is-error',isError);contactStatus.innerHTML=`${icon(isError?'alert-circle':'check-circle-2','')}<span>${escapeHTML(text)}</span>`;contactStatus.hidden=false;icons();};
 const setLoading=loading=>{isSending=loading;if(!submitBtn)return;submitBtn.disabled=loading;submitBtn.classList.toggle('is-loading',loading);submitBtn.innerHTML=loading?`Sending... ${icon('loader-2','')}`:`Send Message ${icon('send','')}`;icons();};
 Object.values(fields).forEach(f=>f.el.addEventListener('input',()=>{setError(f,'');if(contactStatus)contactStatus.hidden=true;}));
 contactForm.addEventListener('submit',async e=>{
  e.preventDefault();
  if(isSending)return;
  if(contactStatus)contactStatus.hidden=true;
  if(contactForm.elements.website?.value.trim())return;
  if(Date.now()-lastSentAt<30000){showStatus('Please wait 30 seconds before sending another message.',true);return;}
  let firstInvalid=null;
  const nameVal=fields.name.el.value.trim(),emailVal=fields.email.el.value.trim(),msgVal=fields.message.el.value.trim();
  if(!nameVal){setError(fields.name,fields.name.msg);firstInvalid=firstInvalid||fields.name.el;}else setError(fields.name,'');
  if(!emailVal){setError(fields.email,fields.email.msg);firstInvalid=firstInvalid||fields.email.el;}else if(!emailPattern.test(emailVal)){setError(fields.email,'Please enter a valid email address.');firstInvalid=firstInvalid||fields.email.el;}else setError(fields.email,'');
  if(!msgVal){setError(fields.message,fields.message.msg);firstInvalid=firstInvalid||fields.message.el;}else setError(fields.message,'');
  if(firstInvalid){firstInvalid.focus();return;}
  const isConfigured=!Object.values(emailjsConfig).some(v=>!v||v.startsWith('YOUR_'));
  if(!isConfigured||!window.emailjs){showStatus('Email service is not configured yet. Please add your EmailJS keys in script.js.',true);return;}
  setLoading(true);
  try{
   await window.emailjs.send(emailjsConfig.serviceId,emailjsConfig.templateId,{from_name:nameVal,from_email:emailVal,reply_to:emailVal,message:msgVal},{publicKey:emailjsConfig.publicKey});
   contactForm.reset();
   Object.values(fields).forEach(f=>setError(f,''));
   lastSentAt=Date.now();
   showStatus('Thank you! Your message has been sent successfully.');
  }catch(err){
   showStatus('Failed to send message. Please try again or email me directly.',true);
  }finally{
   setLoading(false);
  }
 });
}
const menu=document.querySelector('#menu'),nav=document.querySelector('#nav');menu.addEventListener('click',()=>{const open=nav.classList.contains('hidden');nav.classList.toggle('hidden',!open);nav.classList.toggle('flex',open);menu.setAttribute('aria-expanded',open);});nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.add('hidden');nav.classList.remove('flex');menu.setAttribute('aria-expanded','false');}});
const portrait=document.querySelector('#portrait');function showPhoto(){if(portrait.naturalWidth){portrait.classList.remove('hidden');document.querySelector('#photo-placeholder').classList.add('hidden');}}portrait.addEventListener('load',showPhoto);if(portrait.complete)showPhoto();document.querySelector('#year').textContent=new Date().getFullYear();render();icons();

Promise.all(projects.map(async p=>{const results=await Promise.all(p.images.map(item=>new Promise(resolve=>{const img=new Image();img.onload=()=>resolve(item);img.onerror=()=>resolve(null);img.src=item.src;})));available.set(p,results.filter(Boolean));})).then(()=>render(document.querySelector('#filters [aria-pressed="true"]')?.dataset.filter||'All'));

const sections=[...document.querySelectorAll('main section')];function track(){const max=document.documentElement.scrollHeight-innerHeight;document.querySelector('#progress').style.width=(max>0?scrollY/max*100:0)+'%';let active=sections[0];for(const s of sections)if(s.getBoundingClientRect().top<160)active=s;document.querySelectorAll('#nav a').forEach(a=>{if(a.hash==='#'+active.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}addEventListener('scroll',track,{passive:true});track();
const roles=['Web & mobile development','Database design & management','AI-assisted application development'];let roleIndex=0;if(!reducedMotion.matches)setInterval(()=>{const el=document.querySelector('#role-line');el.animate([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:350});el.textContent=roles[++roleIndex%roles.length];},3500);

document.addEventListener('pointermove',e=>{const g=e.target.closest?.('.glass');if(!g)return;const r=g.getBoundingClientRect();g.style.setProperty('--mx',e.clientX-r.left+'px');g.style.setProperty('--my',e.clientY-r.top+'px');if(g.classList.contains('project')&&!reducedMotion.matches){g.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*7+'deg');g.style.setProperty('--rx',-((e.clientY-r.top)/r.height-.5)*7+'deg');}});
document.addEventListener('pointerout',e=>{const g=e.target.closest?.('.project');if(g&&!g.contains(e.relatedTarget)){g.style.setProperty('--rx','0deg');g.style.setProperty('--ry','0deg');}});

if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!reducedMotion.matches){const c=document.querySelector('#cursor');let x=-100,y=-100,tx=-100,ty=-100;addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY;c.style.opacity=1;c.classList.toggle('big',!!e.target.closest?.('a,button,.media'));},{passive:true});document.documentElement.addEventListener('mouseleave',()=>{c.style.opacity=0;});(function f(){x+=(tx-x)*.18;y+=(ty-y)*.18;c.style.transform=`translate3d(${x}px,${y}px,0)`;requestAnimationFrame(f);})();}
