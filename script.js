const cfg=window.PORTFOLIO||{};
const menu=document.querySelector('.menu');const nav=document.querySelector('#navigation');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'✕':'☰';});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰';}));
const theme=document.querySelector('#theme');theme.addEventListener('click',()=>{document.body.classList.toggle('light');theme.setAttribute('aria-label',document.body.classList.contains('light')?'Switch to dark theme':'Switch to light theme');});
document.querySelector('#year').textContent=new Date().getFullYear();
const email=document.querySelector('#email-link');if(cfg.email&&cfg.email!=='omondihilary58@gmail.com')email.href='mailto:'+encodeURIComponent(cfg.email);else{email.href='#contact';email.textContent='Email Me ↗';}
function applyLink(selector,url){document.querySelectorAll(selector).forEach(a=>{if(url&&/^https:\/\//.test(url)){a.href=url;a.target='_blank';a.rel='noopener noreferrer';}else{a.href='#contact';a.title='Add your profile URL in config.js';}});}
applyLink('[data-github],#github-link',cfg.github);applyLink('[data-linkedin],#linkedin-link',cfg.linkedin);
document.querySelectorAll('[data-project]').forEach(a=>{const url=(cfg.projects||[])[Number(a.dataset.project)];if(url&&/^https:\/\//.test(url)){a.href=url;a.textContent='View repository ↗';a.target='_blank';a.rel='noopener noreferrer';}});
const roles=['Cybersecurity Enthusiast','ICT pursuer & Developer','Digital Forensics Explorer','Network Security Learner'];const el=document.querySelector('#typed');let role=0,pos=0,deleting=false;function type(){const str=roles[role];el.textContent=str.slice(0,pos);if(!deleting&&pos<str.length){pos++;setTimeout(type,75);}else if(!deleting){deleting=true;setTimeout(type,1700);}else if(pos>0){pos--;setTimeout(type,35);}else{deleting=false;role=(role+1)%roles.length;setTimeout(type,250);}}if(!matchMedia('(prefers-reduced-motion: reduce)').matches){pos=0;type();}

// Optional CV download
const cv=document.querySelector('#cv-link');if(cfg.cv){cv.href=cfg.cv;}else{cv.removeAttribute('download');cv.textContent='Add CV in config.js ↓';}
// Gallery modal
const dialog=document.querySelector('#gallery-dialog');document.querySelectorAll('[data-demo]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const i=Number(a.dataset.demo);document.querySelector('#gallery-image').src=(cfg.projectImages||[])[i]||'';document.querySelector('#gallery-caption').textContent=['Network Security Lab','Digital Forensics Case Study','Student Progress Tracker'][i];dialog.showModal();}));document.querySelector('#close-gallery').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
// Skills filter
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('active',x===b));document.querySelectorAll('[data-category]').forEach(c=>{c.hidden=b.dataset.filter!=='all'&&c.dataset.category!==b.dataset.filter;});}));
// Scroll reveal
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));}else document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));
// Functional contact: validates inputs and opens the visitor's email client; no backend or data storage.
document.querySelector('#contact-form').addEventListener('submit',e=>{e.preventDefault();const fd=new FormData(e.currentTarget);if(!cfg.email||cfg.email==='your.email@example.com'){document.querySelector('#form-status').textContent='Set your email in config.js first.';return;}const subject=encodeURIComponent('Portfolio enquiry from '+fd.get('name'));const body=encodeURIComponent('From: '+fd.get('name')+' ('+fd.get('email')+')\n\n'+fd.get('message'));window.location.href='mailto:'+cfg.email+'?subject='+subject+'&body='+body;document.querySelector('#form-status').textContent='Your email application should open. Send the message there to complete contact.';});
// Live public GitHub repositories; needs internet and a public GitHub username.
(async()=>{const box=document.querySelector('#github-repos');const username=(cfg.githubUsername||'').trim();if(!username)return;if(!/^[a-zA-Z0-9-]{1,39}$/.test(username)){box.textContent='Invalid GitHub username.';return;}box.textContent='Loading public repositories...';try{const res=await fetch('https://api.github.com/users/'+encodeURIComponent(username)+'/repos?sort=updated&per_page=6',{headers:{Accept:'application/vnd.github+json'}});if(!res.ok)throw Error('GitHub returned '+res.status);const repos=await res.json();box.replaceChildren();if(!repos.length){box.textContent='No public repositories found.';return;}repos.forEach(r=>{const card=document.createElement('article');card.className='repo-item';const link=document.createElement('a');link.href=r.html_url;link.target='_blank';link.rel='noopener noreferrer';const title=document.createElement('strong');title.textContent=r.name;link.append(title);const desc=document.createElement('p');desc.textContent=r.description||'Public GitHub repository';const lang=document.createElement('small');lang.textContent=(r.language||'Repository')+' · ★ '+r.stargazers_count;card.append(link,desc,lang);box.append(card);});}catch(err){box.textContent='Could not load repositories. Check your username or connection.';}})();
// Three.js background: graceful fallback if CDN unavailable
function startThree(){if(!window.THREE||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const canvas=document.querySelector('#cyber-canvas');const scene=new THREE.Scene();const camera=new THREE.PerspectiveCamera(65,1,.1,100);camera.position.z=24;const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:false});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));const count=110;const points=new Float32Array(count*3);for(let i=0;i<count;i++){points[i*3]=(Math.random()-.5)*42;points[i*3+1]=(Math.random()-.5)*20;points[i*3+2]=(Math.random()-.5)*20;}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(points,3));const cloud=new THREE.Points(geo,new THREE.PointsMaterial({color:0x53e5e3,size:.11}));scene.add(cloud);function resize(){const w=canvas.clientWidth,h=canvas.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}resize();addEventListener('resize',resize);let running=true;const observer=new IntersectionObserver(entries=>running=entries[0].isIntersecting);observer.observe(canvas);function animate(){requestAnimationFrame(animate);if(!running||document.hidden)return;cloud.rotation.y+=.0006;renderer.render(scene,camera);}animate();}if(document.readyState==='complete')startThree();else addEventListener('load',startThree);
// Loader
addEventListener('load',()=>{const loader=document.querySelector('#loader');loader.classList.add('done');setTimeout(()=>loader.remove(),600);});setTimeout(()=>{const loader=document.querySelector('#loader');if(loader){loader.classList.add('done');setTimeout(()=>loader.remove(),600);}},2500);
// Load profile picture from config.js

const profilePicture = document.querySelector(".profile.png");

if (profilePicture && window.PORTFOLIO.profileImage) {
    profilePicture.src = window.PORTFOLIO.profileImage;
}
// Automatically update project card images

const projectCards = document.querySelectorAll(".project-art");

projectCards.forEach((card, index) => {

    const image = window.PORTFOLIO.projectImages[index];

    if (image) {
        card.style.backgroundImage =
            `linear-gradient(
                rgba(3,13,24,0.2),
                rgba(3,13,24,0.6)
            ), url("${image}")`;
    }

});