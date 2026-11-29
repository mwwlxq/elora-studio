import { setPanel } from './accordion.js';
export function initServicesPreview() {
  const items = [...document.querySelectorAll('.service-item')];
  const panels = items.map(el => el.nextElementSibling);
  const preview = document.querySelector('#service-preview');
  const image = document.querySelector('#service-image');
  const title = document.querySelector('#service-title');
  const description = document.querySelector('#service-description');
  const price = document.querySelector('#service-price');
  const book = document.querySelector('#service-book');
  const mobile = matchMedia('(max-width:850px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const hover = matchMedia('(hover:hover) and (pointer:fine)');
  let selected = items[0], opened = null, changeAnimation;
  // Preload the four small service photographs, keeping transitions immediate.
  items.forEach(item => { const pre = new Image(); pre.src = item.dataset.image; });
  function select(item, animate = true) {
    const changed = selected !== item;
    selected = item;
    if (!mobile.matches) items.forEach(el => {
      el.classList.toggle('is-active', el === item);
      if (el === item) el.setAttribute('aria-current','true');
      else el.removeAttribute('aria-current');
    });
    image.src = item.dataset.image;
    image.alt = title.textContent = item.dataset.title;
    description.textContent = item.dataset.copy;
    price.textContent = item.dataset.price;
    book.dataset.service = item.dataset.title;
    changeAnimation?.cancel();
    if (changed && animate && !mobile.matches && !reduced.matches) {
      changeAnimation = preview.animate([{opacity:.68},{opacity:1}],{duration:200,easing:'ease-out'});
    }
  }
  function openMobile(item, animate = true) {
    const old = opened;
    opened = item;
    // Close previous panels before measuring the new position.
    items.forEach((el,i) => {
      const show = el === item;
      el.classList.toggle('is-active', show);
      el.setAttribute('aria-expanded',String(show));
      el.querySelector('.service-arrow').textContent = show ? '−' : '+';
      if (el !== old && !show && panels[i].hidden) return;
      setPanel(panels[i],show,animate && (show || !item));
    });
  }
  function syncMode() {
    opened = null;
    items.forEach((el,i) => {
      setPanel(panels[i],false,false);
      if (mobile.matches) {
        el.removeAttribute('aria-current');
        el.setAttribute('aria-expanded','false');
        el.setAttribute('aria-controls',panels[i].id);
        el.setAttribute('href',`#${panels[i].id}`);
        el.classList.remove('is-active');
        el.querySelector('.service-arrow').textContent = '+';
      } else {
        el.removeAttribute('aria-expanded'); el.removeAttribute('aria-controls');
        el.setAttribute('href','#service-preview'); el.querySelector('.service-arrow').textContent = '↗';
      }
    });
    if (!mobile.matches) select(selected,false);
  }
  items.forEach(item => {
    item.addEventListener('pointerenter', () => { if (!mobile.matches && hover.matches) select(item); });
    item.addEventListener('focus', () => { if (!mobile.matches) select(item); });
    item.addEventListener('click', e => {
      e.preventDefault();
      if (!mobile.matches) { select(item); return; }
      const next = opened === item ? null : item;
      if (next) select(item,false);
      openMobile(next);
      if (next) {
        const head = document.querySelector('.header').getBoundingClientRect().bottom;
        const top = item.getBoundingClientRect().top;
        if (top < head || top > innerHeight - 150) item.scrollIntoView({block:'start',behavior:'instant'});
      }
    });
  });
  document.querySelectorAll('[data-nav-service]').forEach(link => link.addEventListener('click',()=> {
    const item = items[Number(link.dataset.navService)];
    if (!item) return;
    select(item,false);
    if(mobile.matches) openMobile(item,false);
  }));
  mobile.addEventListener('change',syncMode);
  syncMode();
}
export function initGallery() {
  const filters = [...document.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('.gallery-card')];
  const grid = document.querySelector('.gallery-grid');
  const dialog = document.querySelector('#lightbox');
  function filter(value) {
    filters.forEach(b => { const active = b.dataset.filter === value; b.classList.toggle('is-active',active); b.setAttribute('aria-pressed',String(active)); });
    grid.classList.toggle('gallery-editorial',value==='all');
    cards.forEach(card=>card.hidden=value!=='all' && card.dataset.category!==value);
  }
  filters.forEach(b=>b.addEventListener('click',()=>filter(b.dataset.filter)));
  document.querySelectorAll('[data-nav-filter]').forEach(a=>a.addEventListener('click',()=>filter(a.dataset.navFilter)));
  cards.forEach(card=>card.addEventListener('click',()=>{
    const image=dialog.querySelector('img');
    image.src=card.querySelector('img').currentSrc || card.querySelector('img').src;
    image.alt=card.dataset.caption;
    dialog.querySelector('p').textContent=card.dataset.caption;
    dialog.showModal();
  }));
  dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
}
