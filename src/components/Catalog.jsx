import React, { useState } from 'react';
import { services } from '../data.js';
import s from '../App.module.css';

function Examples({ item }) {
  const [index, setIndex] = useState(0);
  const examples = item.examples ?? [{image: item.image, caption: item.title}];
  const image = examples[index];
  return <figure className={s.example}><img loading="lazy" src={'./images/' + image.image} alt={image.caption}/>
    {examples.length > 1 && <figcaption><span aria-live="polite">{image.caption}</span>
      <button onClick={() => setIndex((index + 1) % examples.length)}>Другой пример</button></figcaption>}</figure>;
}
export default function Catalog({ book }) {
  const [open, setOpen] = useState(0);
  return <section id="services" className={s.section}><div id="prices" className={s.intro}><p className={s.kicker}>Меню студии</p><h2>Услуги и цены</h2></div>
    {services.map((item, i) => <article key={item.title} id={'service-' + i} className={s.service}>
      <h3><button aria-expanded={open === i} aria-controls={'panel-' + i} onClick={() => setOpen(open === i ? null : i)}>
        <span>{item.title}</span><small>{item.price}</small><b aria-hidden="true">{open === i ? '−' : '+'}</b></button></h3>
      <div hidden={open !== i} id={'panel-' + i}>{open === i && <div className={s.panel}><Examples key={item.title} item={item}/>
        <div><p>{item.description}</p><ul>{item.procedures.map(p => <li key={p.name}><button onClick={() => book(p.name)} aria-label={'Записаться: ' + p.name + ', ' + p.price}>
          <span>{p.name}</span><strong>{p.price}</strong></button></li>)}</ul></div></div>}</div></article>)}
  </section>;
}
