document.addEventListener('DOMContentLoaded',()=>{
const m=document.querySelector('.menu'),l=document.querySelector('.links');
if(m&&l)m.onclick=()=>l.classList.toggle('open');
const s=document.querySelector('#search');
if(s)s.addEventListener('input',e=>{const q=e.target.value.toLowerCase();document.querySelectorAll('[data-search]').forEach(c=>c.style.display=c.dataset.search.toLowerCase().includes(q)?'':'none')});
const grid=document.querySelector('#products');
if(grid&&window.PRODUCTS){grid.innerHTML=window.PRODUCTS.map(p=>`<article class="card" data-search="${p.name} ${p.category}"><img data-img="${p.image}" width="900" height="675" loading="lazy" decoding="async" alt="${p.alt}"><div class="p"><div class="tag">${p.category}</div><h3>${p.name}</h3><p>${p.description}</p><ul>${p.benefits.map(b=>`<li>${b}</li>`).join('')}</ul>${p.affiliateUrl?`<a class="btn gold" rel="sponsored nofollow noopener" target="_blank" href="${p.affiliateUrl}">Check Price on Amazon</a>`:`<span class="btn light" aria-disabled="true">Amazon link coming soon</span>`}</div></article>`).join('')}
const base=location.pathname.includes('/articles/')?'../img/':'img/';
const load=img=>{const k=img.dataset.img;if(!k)return;if(window.IMG&&IMG[k]){img.src=IMG[k];return}
const sc=document.createElement('script');sc.src=base+'img-'+k+'.js?v=7';sc.onload=()=>{if(window.IMG&&IMG[k])img.src=IMG[k]};document.head.appendChild(sc)};
const imgs=document.querySelectorAll('img[data-img]');
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){load(e.target);io.unobserve(e.target)}}),{rootMargin:'500px'});imgs.forEach(i=>io.observe(i))}else imgs.forEach(load);
});
