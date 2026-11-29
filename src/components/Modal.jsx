import React, { useEffect, useRef } from 'react';
import s from '../App.module.css';

export default function Modal({ title, onClose, children, wide = false }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return <dialog ref={ref} className={wide ? s.viewer : s.modal} aria-label={title}
    onCancel={onClose} onClick={e => {
      if (e.target !== ref.current) return;
      const r = ref.current.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) onClose();
    }}>
    <button className={s.close} aria-label="Закрыть" onClick={onClose}>×</button>
    {children}
  </dialog>;
}
