const cards = document.querySelectorAll('.card');
const tray = document.querySelector('#quickTray');
const trayToggle = document.querySelector('.tray-toggle');
const trayClose = document.querySelector('.tray-close');
const trayLinks = document.querySelectorAll('.tray-nav a');
const cursorTrail = document.querySelector('.cursor-trail');

cards.forEach((card) => {
  card.addEventListener('mousemove', (event) => {
    const bounds = card.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;

    card.style.setProperty('--glow-x', `${x}px`);
    card.style.setProperty('--glow-y', `${y}px`);
  });

  card.addEventListener('mouseleave', () => {
    card.style.setProperty('--glow-x', '50%');
    card.style.setProperty('--glow-y', '50%');
  });
});

const closeTray = () => {
  tray.classList.remove('is-open');
  document.body.classList.remove('tray-open');
  trayToggle.setAttribute('aria-expanded', 'false');
};

const openTray = () => {
  tray.classList.add('is-open');
  document.body.classList.add('tray-open');
  trayToggle.setAttribute('aria-expanded', 'true');
};

trayToggle.addEventListener('click', () => {
  const isOpen = tray.classList.contains('is-open');

  if (isOpen) {
    closeTray();
    return;
  }

  openTray();
});

trayClose.addEventListener('click', closeTray);

trayLinks.forEach((link) => {
  link.addEventListener('click', closeTray);
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeTray();
  }
});

window.addEventListener('mousemove', (event) => {
  if (!cursorTrail) {
    return;
  }

  cursorTrail.style.opacity = '1';
  cursorTrail.style.transform = `translate(${event.clientX - 9}px, ${event.clientY - 9}px)`;
});

window.addEventListener('mouseleave', () => {
  if (!cursorTrail) {
    return;
  }

  cursorTrail.style.opacity = '0';
});
