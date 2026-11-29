export function initNavigation() {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-navigation');
  const mobile = matchMedia('(max-width:850px)');
  function setOpen(open, restore=false) {
    nav.classList.toggle('is-open',open);
    toggle.setAttribute('aria-expanded',String(open));
    toggle.querySelector('span').textContent=open?'−':'+';
    if(restore && mobile.matches) toggle.focus();
  }
  toggle.addEventListener('click',()=>setOpen(!nav.classList.contains('is-open')));
  nav.addEventListener('click',e=>{if(e.target.closest('a')){setOpen(false); if(!mobile.matches && e.target.closest('.nav-dropdown')) e.target.blur();}});
  document.addEventListener('click',e=>{if(!e.target.closest('.header'))setOpen(false);});
  document.addEventListener('keydown',e=>{if(e.key==='Escape' && nav.classList.contains('is-open'))setOpen(false,true);});
  mobile.addEventListener('change',()=>setOpen(false));
  document.querySelectorAll('[data-book]').forEach(b=>b.addEventListener('click',()=>setOpen(false)));
}
