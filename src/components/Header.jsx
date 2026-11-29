import React, { useEffect, useRef, useState } from 'react';
import s from '../App.module.css';

export default function Header({book}) {
  const [open, setOpen] = useState(false);
  const header = useRef(null);
  const toggle = useRef(null);
  useEffect(() => {
    if (!open) return;
    function key(e) { if (e.key === 'Escape') { setOpen(false); toggle.current.focus(); } }
    function outside(e) { if (!header.current.contains(e.target)) setOpen(false); }
    document.addEventListener('keydown', key);
    document.addEventListener('pointerdown', outside);
    return () => {document.removeEventListener('keydown', key); document.removeEventListener('pointerdown', outside);};
  }, [open]);
  return <header className={s.header} ref={header}><div><a className={s.logo} href="./" aria-label="Élora, главная">ÉLORA</a>
    <nav id="menu" className={open ? s.open : ''} onClick={() => setOpen(false)}>
      <a href="./#about">О студии</a><a href="./#services">Услуги и цены</a><a href="./#gallery">Галерея</a><a href="./#contacts">Контакты</a><a href="./project.html">О проекте</a>
    </nav><button ref={toggle} className={s.menu} aria-controls="menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Закрыть' : 'Меню'}</button>
    {book && <button className={s.headerBook} onClick={() => { setOpen(false); book(''); }}>Записаться</button>}</div></header>;
}
