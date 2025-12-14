document.addEventListener('DOMContentLoaded', () => {
  const splash = document.getElementById('splash');
  const site = document.getElementById('site');
  const bg = document.getElementById('bgVideo');
  const playerGif = document.getElementById('playerGif');
  const bgMusic = document.getElementById('bgMusic');
  const playerContainer = document.querySelector('.player-container');

  let entered = false;

  function enterSite() {
    if (entered) return;
    entered = true;

    splash.setAttribute('aria-hidden', 'true');
    splash.style.opacity = '0';
    splash.style.visibility = 'hidden';

    site.classList.add('entered');
    site.removeAttribute('aria-hidden');

    if (bg) {
      bg.muted = true;
      const p = bg.play();
      if (p && p.catch) p.catch(() => {});
    }

    if (playerGif) {
      playerGif.style.opacity = '1';
    }

    if (bgMusic) {
      try { bgMusic.volume = 1; } catch (e) {}
      try { bgMusic.loop = true; } catch (e) {}
      const m = bgMusic.play();
      if (m && m.catch) m.catch(() => {});
    }
  }

  splash.addEventListener('click', enterSite);
  splash.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      enterSite();
    }
  });

  if (playerContainer) {
    playerContainer.addEventListener('contextmenu', (e) => e.preventDefault());
    playerContainer.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
    }, { passive: false });
  }

  splash.addEventListener('focus', () => splash.classList.add('focused'));
  splash.addEventListener('blur', () => splash.classList.remove('focused'));

});

