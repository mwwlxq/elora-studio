import React from 'react';
import Header from './Header.jsx';
import s from '../App.module.css';

export default function CaseStudy() {
  return <><Header/><main className={s.section}><p className={s.kicker}>Кейс · Мария Сироткина</p>
    <h1>Студия <em>ÉLORA</em></h1><p className={s.lead}>Дизайн и фронтенд демонстрационного сайта студии красоты.</p>
    <img className={s.casePhoto} src="./images/about-interior.webp" alt="Интерьер в природной палитре концепта"/>
    <section className={s.caseRow}><h2>Задача</h2><p>Посетитель хочет увидеть работы, узнать точную цену и выбрать процедуру с телефона. Заказчику важно увидеть, как сайт ведёт посетителя от первого экрана до записи.</p></section>
    <section className={s.caseRow}><h2>Моя роль</h2><p>Я разработала структуру сайта, визуальную систему и интерфейс на React. Для первого экрана выбрала крупный портрет, а для каталога — компактный список с примерами работ и ценами.</p></section>
    <section className={s.caseRow}><h2>Выбор процедуры</h2><div><p>В каталоге четыре направления и двенадцать процедур. Нажатие на строку с ценой переносит выбор в форму. После проверки имени и процедуры появляется подтверждение с итоговой стоимостью.</p><a className={s.link} href="./#services">Попробовать каталог</a></div></section>
    <section className={s.caseRow}><h2>Реализация</h2><p>React-компоненты отвечают за каталог, форму и просмотр фото. Цены берутся из одного массива. Нативные диалоги поддерживают клавиатуру, а настройки уменьшения движения отключают анимацию.</p></section>
  </main></>;
}
