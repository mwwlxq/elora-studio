import React, { useState } from 'react';
import { photos } from '../data.js';
import Modal from './Modal.jsx';
import s from '../App.module.css';

const gallery = [photos[3], ...photos.filter(photo => photo !== photos[3])];
export default function Gallery() {
  const [active, setActive] = useState(null);
  return <section id="gallery" className={s.dark}><div className={s.section}><p className={s.kicker}>Фотографии студии</p><h2>Фактуры и оттенки</h2>
    <div className={s.gallery}>{gallery.map(photo => <button key={photo.image} onClick={() => setActive(photo)} aria-label={'Увеличить: ' + photo.caption}>
      <img src={'./images/' + photo.image} alt="" loading="lazy"/><span>{photo.caption}</span></button>)}</div></div>
    {active && <Modal wide title={active.caption} onClose={() => setActive(null)}><img src={'./images/' + active.image} alt={active.caption}/><p>{active.caption}</p></Modal>}
  </section>;
}
