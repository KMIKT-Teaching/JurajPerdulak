document.documentElement.classList.add('js');

const menuButton = document.querySelector('.menu');
const menu = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const expanded = menu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(expanded));
});

// Video na domovskej stránke sa prehráva stále dookola
const video = document.querySelector('.hero video');
if (video) {
  video.muted = true;
  video.play().catch(() => {});
}

const search = document.querySelector('#player-search');
if (search) {
  const players = [...document.querySelectorAll('.roster li')];
  const status = document.querySelector('#search-status');
  const normalize = value => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();
  search.addEventListener('input', () => {
    const query = normalize(search.value);
    let count = 0;
    for (const player of players) {
      player.hidden = !normalize(player.textContent).includes(query);
      if (!player.hidden) count++;
    }
    status.textContent = count ? 'Zobrazených hráčov: ' + count : 'Žiadny hráč nezodpovedá vyhľadávaniu.';
  });
}

const form = document.querySelector('#contact-form');
if (form) {
  const result = document.querySelector('#form-result');
  const output = document.querySelector('#form-output');
  const clearButton = document.querySelector('#clear-message');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const fields = new FormData(form);
    output.textContent = 'Meno: ' + fields.get('name') + '\nE-mail: ' + fields.get('email') + '\n\n' + fields.get('message');
    result.hidden = false;
    output.focus();
    form.reset();
  });
  clearButton.addEventListener('click', () => {
    result.hidden = true;
    output.textContent = '';
    form.elements.name.focus();
  });
}

// Efekt: karty sa plynulo zobrazia, keď sa k nim používateľ doscrolluje
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -60px' });

  for (const card of document.querySelectorAll('.card')) {
    card.classList.add('reveal');
    observer.observe(card);
  }
}
