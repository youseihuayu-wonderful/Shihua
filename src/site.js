function mountNavigation() {
  const header = document.querySelector('.site-header');
  const nav = header.querySelector('nav');
  const links = [...nav.querySelectorAll('[data-section]')];
  const targets = links.map((link) => document.getElementById(link.dataset.section));
  const meter = document.querySelector('.scroll-meter span');
  let scheduled = false;
  let previousActive = '';

  const update = () => {
    scheduled = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    meter.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0})`;
    const marker = header.getBoundingClientRect().bottom + 64;
    let active = 'top';
    targets.forEach((target, index) => {
      if (target.getBoundingClientRect().top <= marker) active = links[index].dataset.section;
    });
    if (max > 0 && scrollY >= max - 2) active = 'contact';
    links.forEach((link) => {
      const current = link.dataset.section === active;
      link.classList.toggle('is-active', current);
      if (current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
      if (current && previousActive !== active && nav.scrollWidth > nav.clientWidth) {
        const left = nav.scrollLeft + link.getBoundingClientRect().left - nav.getBoundingClientRect().left - (nav.clientWidth - link.offsetWidth) / 2;
        nav.scrollTo({ left, behavior: 'auto' });
      }
    });
    previousActive = active;
  };

  addEventListener('scroll', () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(update);
  }, { passive: true });
  const measure = () => {
    document.documentElement.style.setProperty('--header-offset', `${Math.ceil(header.getBoundingClientRect().height)}px`);
    update();
  };
  new ResizeObserver(measure).observe(header);
  measure();

  const arriveAtHash = () => {
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (!target) return;
    const previous = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'auto';
    target.scrollIntoView({ block: 'start', behavior: 'auto' });
    document.documentElement.style.scrollBehavior = previous;
    update();
  };
  if (document.readyState === 'complete') arriveAtHash();
  else addEventListener('load', arriveAtHash, { once: true });
}

function mountMotion() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const stage = document.querySelector('.portrait-stage');
  const resetPortrait = () => {
    stage.style.removeProperty('--portrait-x');
    stage.style.removeProperty('--portrait-y');
  };
  const applyPreference = () => {
    document.documentElement.classList.toggle('has-motion', !reduced.matches);
    if (reduced.matches) resetPortrait();
  };
  reduced.addEventListener('change', applyPreference);
  applyPreference();

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle('is-in-view', entry.isIntersecting);
      if (entry.isIntersecting) entry.target.classList.add('is-visible');
    });
  }, { threshold: .12, rootMargin: '0px 0px -24px' });
  document.querySelectorAll('.reveal, [data-animate]').forEach((node) => observer.observe(node));

  stage.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse' || reduced.matches) return;
    const box = stage.getBoundingClientRect();
    stage.style.setProperty('--portrait-x', `${((event.clientX - box.left) / box.width - .5) * 12}px`);
    stage.style.setProperty('--portrait-y', `${((event.clientY - box.top) / box.height - .5) * 8}px`);
  });
  stage.addEventListener('pointerleave', resetPortrait);
  const updateVisibility = () => document.body.classList.toggle('document-hidden', document.hidden);
  document.addEventListener('visibilitychange', updateVisibility);
  updateVisibility();
}

function mountLanguage() {
  const link = document.querySelector('[data-language-switch]');
  const update = () => { link.hash = location.hash; };
  addEventListener('hashchange', update);
  update();
}

export function mountSite() {
  mountNavigation();
  mountMotion();
  mountLanguage();
}
