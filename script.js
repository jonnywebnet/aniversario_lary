const button = document.querySelector('.wish-button');
const surprise = document.querySelector('.surprise-content');
const fallingLayer = document.querySelector('.falling-kitties');

function createFallingKitties() {
  fallingLayer.replaceChildren();
  const total = window.innerWidth < 560 ? 10 : 15;

  for (let index = 0; index < total; index += 1) {
    const kitty = document.createElement('span');
    kitty.className = 'falling-kitty';
    kitty.innerHTML = '<span class="mini-ear left"></span><span class="mini-ear right"></span><span class="mini-bow"></span>';
    kitty.style.setProperty('--left', `${Math.random() * 96}%`);
    kitty.style.setProperty('--size', `${28 + Math.random() * 21}px`);
    kitty.style.setProperty('--duration', `${4.8 + Math.random() * 3.5}s`);
    kitty.style.setProperty('--delay', `${Math.random() * -6}s`);
    kitty.style.setProperty('--sway', `${-25 + Math.random() * 50}px`);
    fallingLayer.appendChild(kitty);
  }
}

button.addEventListener('click', () => {
  const isOpen = button.getAttribute('aria-expanded') !== 'true';
  button.setAttribute('aria-expanded', String(isOpen));
  button.querySelector('span').textContent = isOpen ? 'fechar surpresa' : 'abrir uma surpresa';

  if (isOpen) {
    createFallingKitties();
    fallingLayer.classList.add('is-active');
    surprise.hidden = false;
    requestAnimationFrame(() => surprise.classList.add('is-visible'));
  } else {
    fallingLayer.classList.remove('is-active');
    surprise.classList.remove('is-visible');
    window.setTimeout(() => {
      surprise.hidden = true;
      fallingLayer.replaceChildren();
    }, 350);
  }
});
