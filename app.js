document.addEventListener('DOMContentLoaded',()=>{
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// Mobile menu: toggle + aria state + close on link click / Escape
const m=document.querySelector('.menu'),l=document.querySelector('.links');
if(m&&l){
  m.setAttribute('aria-expanded','false');
  const setMenu=open=>{l.classList.toggle('open',open);m.setAttribute('aria-expanded',String(open))};
  m.onclick=()=>setMenu(!l.classList.contains('open'));
  l.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
}

// Search filter (cards) with a visible result count when present
const s=document.querySelector('#search'),count=document.querySelector('#search-count');
if(s)s.addEventListener('input',e=>{
  const q=e.target.value.trim().toLowerCase();let shown=0;
  document.querySelectorAll('[data-search]').forEach(c=>{
    const hit=!q||c.dataset.search.toLowerCase().includes(q);
    c.style.display=hit?'':'none';if(hit)shown++;
  });
  if(count)count.textContent=q?(shown?shown+' result'+(shown>1?'s':'')+' for "'+e.target.value.trim()+'"':'No matches — try "kitchen", "closet" or "bathroom".'):'';
});

// Product cards (honest: no price/rating unless a real affiliate URL exists)
const grid=document.querySelector('#products');
if(grid&&window.PRODUCTS){
  grid.innerHTML=window.PRODUCTS.map(p=>`<article class="card" data-search="${esc(p.name+' '+p.category)}"><img data-img="${esc(p.image)}" width="900" height="675" loading="lazy" decoding="async" alt="${esc(p.alt)}"><div class="p"><div class="tag">${esc(p.category)}</div><h3>${esc(p.name)}</h3><p>${esc(p.description)}</p><ul>${p.benefits.map(b=>`<li>${esc(b)}</li>`).join('')}</ul>${p.bestFor?`<p class="meta-line"><strong>Best for:</strong> ${esc(p.bestFor)}</p>`:''}${p.watchOut?`<p class="meta-line"><strong>Watch out:</strong> ${esc(p.watchOut)}</p>`:''}${p.guide?`<p class="guide-link"><a href="${esc(p.guide)}">Read first: ${esc(p.guideLabel||'related guide')} →</a></p>`:''}${p.affiliateUrl?`<a class="btn gold" rel="sponsored nofollow noopener" target="_blank" href="${esc(p.affiliateUrl)}">Check Price on Amazon</a>`:`<span class="btn light" aria-disabled="true">Amazon link coming soon</span>`}</div></article>`).join('');
}

// Honest comparison table, built from the same PRODUCTS data (single source of truth)
const compareBody=document.querySelector('#compare-body');
if(compareBody&&window.PRODUCTS){
  compareBody.innerHTML=window.PRODUCTS.map(p=>`<tr><th scope="row">${esc(p.name)}<span class="tag">${esc(p.category)}</span></th><td>${esc(p.bestFor||'—')}</td><td>${esc(p.watchOut||'—')}</td><td>${esc(p.measure||'—')}</td><td>${p.guide?`<a href="${esc(p.guide)}">${esc(p.guideLabel||'Read the guide')} →</a>`:'—'}</td><td>${p.affiliateUrl?`<a rel="sponsored nofollow noopener" target="_blank" href="${esc(p.affiliateUrl)}">Check Price on Amazon</a>`:'<span class="muted">Link coming soon</span>'}</td></tr>`).join('');
}

// Before / after: range slider drives the CSS reveal (illustration, not a photo)
const ba=document.querySelector('.ba'),baRange=document.querySelector('#ba-range');
if(ba&&baRange){
  const setBA=()=>{ba.style.setProperty('--ba',baRange.value+'%');baRange.setAttribute('aria-valuetext',baRange.value+'% after shown')};
  baRange.addEventListener('input',setBA);setBA();
}

// Newsletter via mailto: no backend, nothing stored. Builds a pre-filled email
// in the visitor's own mail app; they still press Send themselves.
// Testable: the fallback link href and the status line always show the exact
// mailto that will open, before anything is submitted.
const form=document.querySelector('#newsletter-form');
if(form){
  const email=form.querySelector('#newsletter-email');
  const status=form.querySelector('#newsletter-status');
  const fallback=form.querySelector('#newsletter-fallback');
  const to=form.dataset.to||'';
  const build=()=>{
    const addr=(email.value||'').trim();
    const subject='Subscribe to Small Space Sorted';
    const body='Hi Small Space Sorted,\n\nPlease add me to the newsletter.\nMy email: '+(addr||'(your email)')+'\n\nThanks!';
    return 'mailto:'+to+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  };
  const refresh=()=>{if(fallback)fallback.href=build()};
  if(email)email.addEventListener('input',refresh);
  refresh();
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const addr=(email.value||'').trim();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(addr)){
      if(status)status.textContent='Please enter a valid email address first.';
      if(email)email.focus();
      return;
    }
    refresh();
    if(status)status.textContent='Opening your email app to write to '+to+' — just press Send there to subscribe. Nothing is stored on this site.';
    window.location.href=build();
  });
}

// Lazy images (existing behaviour, unchanged)
const base=location.pathname.includes('/articles/')?'../img/':'img/';
const load=img=>{const k=img.dataset.img;if(!k)return;if(window.IMG&&IMG[k]){img.src=IMG[k];return}
const sc=document.createElement('script');sc.src=base+'img-'+k+'.js?v=7';sc.onload=()=>{if(window.IMG&&IMG[k])img.src=IMG[k]};document.head.appendChild(sc)};
const imgs=document.querySelectorAll('img[data-img]');
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){load(e.target);io.unobserve(e.target)}}),{rootMargin:'500px'});imgs.forEach(i=>io.observe(i))}else imgs.forEach(load);
});
