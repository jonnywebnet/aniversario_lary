const button = document.querySelector('.wish-button');
const wish = document.querySelector('.hidden-wish');

button.addEventListener('click', () => {
  const isOpen = wish.classList.toggle('show');
  button.querySelector('span').textContent = isOpen ? 'um último desejo' : 'um desejo para você';
  button.setAttribute('aria-expanded', String(isOpen));
});
