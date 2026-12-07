(() => {
  const gift = document.getElementById('gift');
  const openButton = document.getElementById('openGift');
  const intro = document.getElementById('intro');
  const celebration = document.getElementById('celebration');
  const music = document.getElementById('birthdayMusic');
  const musicToggle = document.getElementById('musicToggle');
  const crown = document.getElementById('heartCrown');

  // Place small hearts inside a mathematical heart shape.
  const heartEquation = (x, y) => {
    const a = x*x + y*y - 1;
    return a*a*a - x*x*y*y*y;
  };

  const flowerColors = ['#e94f91','#f58ab4','#c92f75','#ffb1c9','#f5c1d2','#e9a7c2'];
  for (let i = 0; i < 125; i++) {
    let x, y, tries = 0;
    do {
      x = Math.random() * 2.25 - 1.125;
      y = Math.random() * 2.15 - 1.075;
      tries++;
    } while (heartEquation(x, y) > 0 && tries < 100);

    if (heartEquation(x, y) <= 0) {
      const bloom = document.createElement('span');
      bloom.className = 'bloom-heart';
      bloom.textContent = Math.random() > .18 ? '♥' : '✿';
      bloom.style.left = `${50 + x * 42}%`;
      bloom.style.top = `${48 - y * 42}%`;
      bloom.style.color = flowerColors[Math.floor(Math.random() * flowerColors.length)];
      bloom.style.fontSize = `${10 + Math.random() * 12}px`;
      bloom.style.animationDelay = `${2.4 + i * .018}s`;
      crown.appendChild(bloom);
    }
  }

  function createFloatingHearts() {
    for (let i = 0; i < 18; i++) {
      const heart = document.createElement('span');
      heart.className = 'float-heart';
      heart.textContent = Math.random() > .25 ? '♥' : '✦';
      heart.style.left = `${Math.random() * 100}%`;
      heart.style.fontSize = `${10 + Math.random() * 18}px`;
      heart.style.animationDuration = `${7 + Math.random() * 9}s`;
      heart.style.animationDelay = `${Math.random() * 8}s`;
      document.body.appendChild(heart);
    }
  }
  createFloatingHearts();

  async function openSurprise() {
    if (!celebration.classList.contains('hidden')) return;
    gift.classList.add('open');
    openButton.disabled = true;
    openButton.textContent = 'Your surprise is opening…';
    // Start music directly from the click gesture; browsers may block autoplay otherwise.
    try {
      await music.play();
      musicToggle.classList.remove('hidden');
      musicToggle.innerHTML = '♫ <span>Music On</span>';
      musicToggle.setAttribute('aria-label', 'Pause music');
    } catch (error) {
      musicToggle.classList.remove('hidden');
      musicToggle.innerHTML = '♫ <span>Play Music</span>';
      musicToggle.setAttribute('aria-label', 'Play music');
    }
    setTimeout(() => {
      intro.classList.add('hidden');
      celebration.classList.remove('hidden');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 950);
  }

  openButton.addEventListener('click', openSurprise);
  gift.addEventListener('click', openSurprise);
  gift.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openSurprise();
    }
  });

  musicToggle.addEventListener('click', async () => {
    if (music.paused) {
      try { await music.play(); } catch (error) { /* user can try again */ }
    } else {
      music.pause();
    }
    const playing = !music.paused;
    musicToggle.innerHTML = playing ? '♫ <span>Music On</span>' : '♫ <span>Music Off</span>';
    musicToggle.setAttribute('aria-label', playing ? 'Pause music' : 'Play music');
  });
})();
