(() => {
  const toggle = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.nav-links');
  const closeMenu = () => { navigation.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); };
  toggle.addEventListener('click', () => {
    const open = navigation.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  navigation.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && navigation.classList.contains('open')) { closeMenu(); toggle.focus(); } });
  const dialog = document.querySelector('.media-dialog');
  const video = dialog.querySelector('video');
  let trigger;
  document.querySelectorAll('[data-video]').forEach(button => button.addEventListener('click', () => {
    trigger = button;
    video.src = button.dataset.video;
    dialog.querySelector('.dialog-title').textContent = button.dataset.title;
    dialog.showModal();
    video.play().catch(() => {});
  }));
  dialog.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { video.pause(); video.removeAttribute('src'); video.load(); trigger?.focus(); });
  if ('IntersectionObserver' in window) {
    const sections = document.querySelectorAll('main section[id]');
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        navigation.querySelectorAll('a[href^="#"]').forEach(a => {
          if (a.hash === '#' + entry.target.id) a.setAttribute('aria-current', 'location');
          else a.removeAttribute('aria-current');
        });
      }
    }, { rootMargin: '-15% 0px -65% 0px' });
    sections.forEach(s => observer.observe(s));
  }
})();
