const button = document.querySelector('.wish-button');
const wish = document.querySelector('.hidden-wish');
const celebration = document.querySelector('.celebration');
const symbols = ['✦', '♡', '✿', '✧', '⌁', '♡', '✦', '❀'];

button.addEventListener('click', () => {
  const isOpen = wish.classList.toggle('show');
  button.querySelector('span').textContent = isOpen ? 'fechar surpresa' : 'abrir uma surpresa';
  button.setAttribute('aria-expanded', String(isOpen));

  celebration.replaceChildren();
  symbols.forEach((symbol, index) => {
    const piece = document.createElement('span');
    const angle = (Math.PI * 2 * index) / symbols.length;
    const distance = 72 + (index % 3) * 22;
    piece.className = 'celebration-piece';
    piece.textContent = symbol;
    piece.style.setProperty('--x', `${Math.cos(angle) * distance}px`);
    piece.style.setProperty('--y', `${Math.sin(angle) * distance - 26}px`);
    piece.style.setProperty('--rotate', `${-35 + index * 19}deg`);
    piece.style.setProperty('--delay', `${index * 24}ms`);
    celebration.appendChild(piece);
  });
});
