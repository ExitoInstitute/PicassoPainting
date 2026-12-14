// Galería: carrusel de la portada, franja de fotos en cada página y cuadrícula de galeria.html
(function(){
const N=10,photos=Array.from({length:N},(_,i)=>'img/trabajos/t'+String(i+1).padStart(2,'0')+'.jpg');
const alt='Picasso Painting project photo';
// SEO y accesibilidad: cada foto con un texto alternativo que describe lo que se ve (en el mismo orden que t01–t10).
const alts=['Gray single-story house exterior with white trim after painting','Two-story house painted red and sage green with white trim','Wood deck and vintage travel trailer on a hillside property','Gray house exterior with dark roof and front garden','Red and sage green two-story house with white garage door','Close-up of red siding, white window trim and sage green base','Gray house exterior seen from the front yard','Front view of a red and sage green two-story house','Red and sage green two-story house seen from the sidewalk','Red and sage green house exterior with white garage door'];
const altOf=p=>alts[photos.indexOf(p)]||alt;
const arrow=(cls,label,txt)=>`<button type="button" class="gal-arrow ${cls}" aria-label="${label}">${txt}</button>`;
// Guía 11.2: en móvil, deslizar en horizontal sobre las fotos hace lo mismo que las flechas (que siguen visibles); el desplazamiento vertical no cambia nada.
const swipe=(el,go)=>{let x0=null,y0=0;el.style.touchAction='pan-y';
  el.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'){x0=e.clientX;y0=e.clientY;}});
  el.addEventListener('pointerup',e=>{if(x0===null)return;const dx=e.clientX-x0,dy=e.clientY-y0;x0=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.5)go(dx<0?1:-1);});
  el.addEventListener('pointercancel',()=>{x0=null;});};
// Guía 11.12: los lectores de pantalla oyen qué foto se muestra después de cambiarla.
const live=el=>{el.insertAdjacentHTML('beforeend','<span aria-live="polite" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)"></span>');return el.lastElementChild;};

// Portada: la foto actual del hero pasa a ser la primera de un carrusel con flechas.
const hero=document.querySelector('.hero-photo');
if(hero){
  const img=hero.querySelector('img'),slides=[img.src,...photos];let i=0;
  hero.insertAdjacentHTML('beforeend',arrow('gal-prev','Previous photo','‹')+arrow('gal-next','Next photo','›'));
  const say=live(hero);
  const go=d=>{i=(i+d+slides.length)%slides.length;img.src=slides[i];img.alt=i?altOf(slides[i]):img.dataset.alt;new Image().src=slides[(i+1)%slides.length];say.textContent=`Photo ${i+1} of ${slides.length}`;};
  img.dataset.alt=img.alt;
  hero.querySelector('.gal-prev').onclick=()=>go(-1);
  hero.querySelector('.gal-next').onclick=()=>go(1);
  swipe(img,go);
}

// Franja tipo collage (4 fotos) con flechas, en todas las páginas.
const banner=document.querySelector('[data-gal-banner]');
if(banner){
  const per=4,groups=Math.ceil(N/per);let g=Math.floor(Math.random()*groups);
  banner.innerHTML=`<div class="wrap"><div class="gal-head"><div><div class="eyebrow">Project gallery</div><h2>Our recent work</h2></div><div class="gal-controls">${arrow('gal-prev','Previous photos','‹')}${arrow('gal-next','Next photos','›')}</div></div><div class="gal-row"></div><a class="text-link gal-more" href="galeria.html">View full gallery</a></div>`;
  const row=banner.querySelector('.gal-row');
  const say=live(banner);
  const show=()=>{row.innerHTML=[0,1,2,3].map(k=>`<img src="${photos[(g*per+k)%N]}" alt="${altOf(photos[(g*per+k)%N])}" loading="lazy" decoding="async">`).join('');};
  const go=d=>{g=(g+d+groups)%groups;show();say.textContent=`Photo set ${g+1} of ${groups}`;};
  banner.querySelector('.gal-prev').onclick=()=>go(-1);
  banner.querySelector('.gal-next').onclick=()=>go(1);
  swipe(row,go);
  show();
}

// Página de galería: todas las fotos; cada una abre a tamaño completo.
const grid=document.querySelector('[data-gal-grid]');
// Menú móvil: al tocar Painting/Scaffolding dentro de Servicios, cerrar el menú.
document.querySelectorAll('.nav-sub a').forEach(a=>a.addEventListener('click',()=>{document.querySelector('.nav').classList.remove('open');document.querySelector('.menu')?.setAttribute('aria-expanded','false');}));

if(grid)grid.innerHTML=photos.map(p=>`<a href="${p}" target="_blank" rel="noopener"><img src="${p}" alt="${altOf(p)}" loading="lazy" decoding="async"></a>`).join('');
})();
