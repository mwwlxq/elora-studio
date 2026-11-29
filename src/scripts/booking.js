export function initBooking() {
  const dialog = document.querySelector('#booking');
  const form = document.querySelector('#booking-form');
  const result = document.querySelector('#booking-result');
  document.querySelectorAll('[data-book]').forEach(button => button.addEventListener('click', () => {
    form.reset(); result.textContent = '';
    form.elements.service.value = button.dataset.procedure || button.dataset.service || '';
    dialog.showModal();
  }));
  dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
  form.addEventListener('submit',e=>{
    e.preventDefault();
    result.textContent='Демонстрация завершена. Реальная заявка не отправлена.';
    form.reset();
  });
}
