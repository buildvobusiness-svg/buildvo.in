(() => {
  'use strict';
  const c = window.BUILDVO;
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  window.buildvoEscape = esc;
  let toastTimer;
  function notify(message) { const t=$('.toast'); if(!t) return; t.textContent=message; t.hidden=false; clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.hidden=true,7000); }
  function validNumber(){return /^[1-9]\d{7,14}$/.test(c.whatsapp);}
  function wa(message){return `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(message || c.message)}`;}
  function lead(){try{if(typeof window.fbq==='function') window.fbq('track','Lead');}catch(e){/* Tracking must never block enquiries. */}}
  window.setupWhatsApp = () => document.querySelectorAll('[data-wa]').forEach(a => {a.href=wa(a.dataset.message);a.target='_blank';a.rel='noopener noreferrer';if(a.dataset.bound)return;a.dataset.bound='true';a.addEventListener('click',e=>{if(!validNumber()){e.preventDefault();notify('WhatsApp is not connected yet. Please check back once Buildvo launches.');return;}lead();});});
  window.openBuildvoEnquiry = message => {if(!validNumber()){notify('WhatsApp is not connected yet. Please check back once Buildvo launches.');return;}lead();window.open(wa(message),'_blank','noopener,noreferrer');};
  if($('#hero')){
    $('#hero-eyebrow').textContent=c.hero.eyebrow;
    $('#hero-title').innerHTML=`${esc(c.hero.title)}<br><em>${esc(c.hero.emphasis)}</em>`;
    $('#hero-description').textContent=c.hero.description;$('#hero-note').textContent=c.hero.note;$('#hero-image').src=c.demos[0].thumbnail;
    $('#phone-content').innerHTML='<img src="/assets/phone-sutra.webp" width="390" height="1800" alt="Actual mobile view of Sutra Interiors" loading="eager">';
    $('.preview-tabs').innerHTML=c.demos.map((d,i)=>`<button type="button" data-preview="${i}" aria-pressed="${i===0}">${esc(d.title)}</button>`).join('');
    $('.preview-tabs').addEventListener('click',e=>{const button=e.target.closest('[data-preview]');if(!button)return;const d=c.demos[Number(button.dataset.preview)];$('#hero-image').src=d.thumbnail;$('#hero-image').alt='Actual preview of '+d.title;$('.browser-preview').href=d.link;$('.browser-preview').setAttribute('aria-label','Open '+d.title+' demo');$('#preview-address').textContent=d.title+' / Portfolio';document.querySelectorAll('[data-preview]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));});
    $('#pain-points').innerHTML=c.painPoints.map((p,i)=>`<p><span aria-hidden="true">${['◎','◇','⌁'][i]}</span>${esc(p)}</p>`).join('');
    $('#demo-grid').innerHTML=c.demos.map(d=>`<article class="demo-card"><a class="demo-preview" style="--demo-color:${esc(d.color)}" href="${esc(d.link)}" aria-label="Explore ${esc(d.title)} live demo"><img src="${esc(d.thumbnail)}" width="1440" height="1000" alt="Actual screenshot of the ${esc(d.title)} website" loading="lazy"></a><div class="demo-info"><div class="demo-style">${esc(d.style)}</div><h3>${esc(d.title)}</h3><p>${esc(d.description)}</p><ul class="demo-features">${d.features.map(f=>'<li>'+esc(f)+'</li>').join('')}</ul><a class="text-link" href="${esc(d.link)}">Explore the live website<span class="sr-only"> — ${esc(d.title)}</span></a></div></article>`).join('');
    $('#deliverables').innerHTML=c.deliverables.map(x=>`<li>${esc(x)}</li>`).join('');
    $('#steps').innerHTML=c.steps.map((s,i)=>`<article class="step"><span class="step-number">STEP ${i+1}</span><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></article>`).join('');
    $('#plans').innerHTML=c.plans.map(p=>`<article class="plan"><p class="eyebrow">${esc(p.tag)}</p><h3>${esc(p.name)}</h3><p>${esc(p.description)}</p><div class="price">${esc(p.price)}</div><span class="period">${esc(p.period)}</span><ul>${p.features.map(f=>`<li>${esc(f)}</li>`).join('')}</ul><a class="button" data-wa data-message="${esc(c.message+' I would like to know more about the '+p.name+' plan.')}">${esc(p.cta)}</a></article>`).join('');
    $('#promises').innerHTML=c.promise.map(x=>`<li>${esc(x)}</li>`).join('');
    $('#faqs').innerHTML=c.faqs.map(f=>`<details><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join('');
    $('#enquiry-form').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.currentTarget);window.openBuildvoEnquiry(`${c.message}\n\nName: ${f.get('name')}\nCity: ${f.get('city')}\nInstagram: ${f.get('instagram') || 'Not provided'}\nProject: ${f.get('message') || 'I would like to discuss a portfolio website.'}`);});
    const toggle=$('.motion-toggle');toggle.addEventListener('click',()=>{const paused=$('.hero-art').classList.toggle('paused');toggle.setAttribute('aria-pressed',String(paused));toggle.textContent=paused?'Play motion':'Pause motion';});
    if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{$('.mobile-cta').hidden=entry.isIntersecting || entry.boundingClientRect.top>0;},{threshold:0}).observe($('#hero'));
    if(window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches){
      $('#hero-title').innerHTML=$('#hero-title').innerHTML.replace(/([^<>\s]+)(?![^<]*>)/g,'<span class="word">$1</span>');
      gsap.from('#hero-title .word',{opacity:0,y:20,duration:.7,stagger:.07,clearProps:'all'});
      if(window.ScrollTrigger){gsap.registerPlugin(ScrollTrigger);document.querySelectorAll('.section-heading,.demo-card,.step').forEach(el=>ScrollTrigger.create({trigger:el,start:'top 94%',once:true,onEnter:()=>gsap.fromTo(el,{opacity:.6,y:18},{opacity:1,y:0,duration:.65,clearProps:'all'})}));}
    }
  }
  if($('#social-links')){const links=[];if(c.email&&!c.email.endsWith('@example.com'))links.push(`<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>`);if(c.instagram)links.push(`<a href="https://instagram.com/${encodeURIComponent(c.instagram.replace('@',''))}" target="_blank" rel="noopener noreferrer">Instagram</a>`);$('#social-links').innerHTML=links.join('');}
  document.querySelectorAll('[data-contact-email]').forEach(el=>el.textContent=c.email);
  if($('#year'))$('#year').textContent=new Date().getFullYear();
  window.setupWhatsApp();
})();
