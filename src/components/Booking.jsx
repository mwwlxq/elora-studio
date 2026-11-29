import React, { useState } from 'react';
import { services } from '../data.js';
import Modal from './Modal.jsx';
import s from '../App.module.css';

export default function Booking({ initial, onClose }) {
  const [procedure, setProcedure] = useState(initial);
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const selected = services.flatMap(item => item.procedures).find(p => p.name === procedure);
  function submit(event) {
    event.preventDefault();
    if (!name.trim()) {
      setError('Введите имя.');
      event.currentTarget.elements.name.focus();
    } else if (!selected) {
      setError('Выберите процедуру.');
      event.currentTarget.elements.procedure.focus();
    } else setDone(true);
  }
  return <Modal title="Демонстрационная запись" onClose={onClose}>
    <p className={s.kicker}>Демо-запись</p>
    {done ? <div role="status"><h2>Готово, {name.trim()}!</h2>
      <p>{selected.name} · {selected.price}</p><p>Вы прошли пример записи. Визит в салон не бронируется.</p>
      <button className={s.primary} autoFocus onClick={onClose}>Вернуться в студию</button></div> :
      <form onSubmit={submit} noValidate>
        <h2>Выбрать уход</h2>
        <label>Ваше имя<input name="name" required maxLength={80} placeholder="Можно вымышленное" value={name}
          aria-describedby="booking-error" onChange={e => {setName(e.target.value); setError('');}} /></label>
        <label>Процедура<select name="procedure" required value={procedure} aria-describedby="booking-error"
          onChange={e => {setProcedure(e.target.value); setError('');}}>
          <option value="">Выберите процедуру</option>{services.map(group => <optgroup key={group.title} label={group.title}>
            {group.procedures.map(p => <option key={p.name} value={p.name}>{p.name} · {p.price}</option>)}</optgroup>)}</select></label>
        <p id="booking-error" role="alert">{error}</p>
        <button className={s.primary}>Завершить демо-запись</button>
      </form>}
  </Modal>;
}
