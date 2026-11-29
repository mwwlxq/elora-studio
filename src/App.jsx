import React, { useState } from 'react';
import Header from './components/Header.jsx';
import Catalog from './components/Catalog.jsx';
import Gallery from './components/Gallery.jsx';
import Booking from './components/Booking.jsx';
import CaseStudy from './components/CaseStudy.jsx';
import s from './App.module.css';

export default function App() {
  const [booking, setBooking] = useState(null);
  if (location.pathname.endsWith('/project.html')) return <CaseStudy/>;
  return <><a className={s.skip} href="#home">К содержанию</a><Header book={setBooking}/>
    <main id="home"><section className={s.hero}>
      <div className={s.heroText}><p className={s.kicker}>Студия красоты · Москва</p>
        <h1>Волосы,<br/>кожа и <em>цвет.</em></h1>
        <p>Стрижки, уход за лицом и маникюр в камерной студии ÉLORA.</p>
        <div className={s.actions}><button className={s.primary} onClick={() => setBooking('')}>Записаться</button><a className={s.link} href="#services">Услуги и цены</a></div>
      </div><figure className={s.portrait}><img src="./images/hero-portrait.webp" alt="Портрет с естественным макияжем" fetchpriority="high"/></figure>
    </section>
    <section id="about" className={s.about}><div className={s.section}><img src="./images/about-interior.webp" loading="lazy" alt="Светлая студия с арочными зеркалами"/>
      <div><p className={s.kicker}>О студии</p><h2>Перед зеркалом</h2><p>В ÉLORA уход начинается с разговора. Обсуждаем привычную укладку, форму ногтей или ощущения кожи и вместе выбираем процедуру.</p></div>
    </div></section><Catalog book={setBooking}/><Gallery/></main>
    <footer id="contacts" className={s.section}><p className={s.kicker}>Контакты · пример для портфолио</p>
      <div className={s.footer}><div><h2>ÉLORA в Москве</h2><address>Перламутровый переулок, 7<br/>+7 (000) 000-00-00</address></div><a className={s.link} href="./project.html">О проекте</a></div>
    </footer>{booking !== null && <Booking initial={booking} onClose={() => setBooking(null)}/>}</>;
}
