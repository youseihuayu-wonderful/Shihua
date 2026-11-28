function checklist(language) {
  const en = language === 'en';
  const text = (zh, english) => en ? english : zh;
  return [
    { title: text('姓名与个人简介', 'Name and introduction'), items: [text('英文姓名、照片与简历已接入', 'Your English name, photograph and resume are connected'), text('中文姓名可选，目前使用你确认的英文显示名', 'A Chinese name is optional; the site uses your confirmed English display name')] },
    { title: text('教育补充资料', 'Additional education materials'), items: [text('两段教育、学位及简历中的时间已填写', 'Both degrees and their resume dates are filled in'), text('GPA、课程清单和成绩单可选；提供前请遮挡隐私', 'GPA, course list and transcript are optional; redact private information first')] },
    { title: text('项目与工作影像', 'Project and work visuals'), items: [text('项目与四段工作／实习文字已根据简历填写', 'Project descriptions and four work / internship roles are filled from your resume'), text('待补截图、演示视频及可公开的项目或贡献链接', 'Screenshots, demo videos and public project or contribution links are still needed')] },
    { title: text('研究、荣誉与证书', 'Research, awards and certificates'), items: [text('两篇研究预印本的题目、作者与 arXiv 链接已接入', 'Both research preprint titles, authors and arXiv links are connected'), text('Dean’s List 与 Graduate Scholarship 已填写；年份与证书图片可选补充', 'Dean’s List and Graduate Scholarship are filled in; dates and certificate images can be added optionally')] },
    { title: text('PPT 与演示作品', 'Presentations'), items: [text('待补 PPT、PDF 或按顺序导出的演示页面', 'PPT, PDF or ordered presentation images are still needed'), text('简历 PDF 不会冒充项目演示作品', 'The resume PDF is not presented as project presentation work')] },
    { title: text('高尔夫、兴趣与联系', 'Golf, interests and contact'), items: [text('邮箱、电话、LinkedIn、GitHub 与 Boston, MA 已接入', 'Email, phone, LinkedIn, GitHub and Boston, MA are connected'), text('GOLF 已接入用户提供的视频和球场照片；更多高尔夫照片和音乐作品按你愿意公开的内容补充', 'GOLF includes your supplied video and course photo; add more golf photos and music only if you want to share them publicly')] },
  ];
}

function createMaterials(content) {
  const text = (zh, en) => content.language === 'en' ? en : zh;
  const dialog = document.createElement('dialog');
  dialog.className = 'materials-dialog';
  dialog.setAttribute('aria-labelledby', 'materials-title');
  dialog.innerHTML = `<div class="materials-inner"><header class="materials-header"><div><p class="eyebrow">YOUR MATERIALS / PERSONAL PORTFOLIO</p><h2 id="materials-title"></h2></div><button class="materials-close" type="button" aria-label="${text('关闭资料清单', 'Close checklist')}">×</button></header><p class="materials-intro"></p><div class="materials-grid"></div><p class="materials-privacy"></p><div class="materials-actions"><button class="button button-primary" type="button" data-download-materials></button><button class="button" type="button" data-pause-motion aria-pressed="false"></button></div><p class="materials-status" role="status"></p></div>`;
  dialog.querySelector('h2').textContent = text('主要履历已填写，继续补齐展示素材。', 'Resume details are in. Add your visual materials.');
  dialog.querySelector('.materials-intro').textContent = text('已根据 Shihua_Yu_Resume.pdf 填写主要履历。下列清单区分已收到的信息与待补素材；你可以通过当前聊天分批提供。', 'The main profile is filled from Shihua_Yu_Resume.pdf. This checklist distinguishes received information from missing materials; you can send the rest in this chat.');
  dialog.querySelector('.materials-privacy').textContent = text('无需密码、账号凭证、身份证件或私人住址。此页面没有上传服务器；只公开你明确同意使用的资料。', 'No passwords, account credentials, identity documents or private street address are needed. This page has no upload server.');
  const entries = checklist(content.language);
  entries.forEach((entry, index) => {
    const section = document.createElement('section');
    const heading = document.createElement('h3');
    const number = document.createElement('span');
    number.textContent = String(index + 1).padStart(2, '0');
    heading.append(number, document.createTextNode(entry.title));
    const list = document.createElement('ul');
    entry.items.forEach((item) => { const row = document.createElement('li'); row.textContent = item; list.append(row); });
    section.append(heading, list);
    dialog.querySelector('.materials-grid').append(section);
  });
  document.body.append(dialog);
  let opener = null;
  let overflow = '';
  dialog.querySelector('.materials-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => { document.body.style.overflow = overflow; opener?.focus({ preventScroll:true }); opener = null; });
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
  const download = dialog.querySelector('[data-download-materials]');
  download.textContent = text('保存资料清单 ↓', 'Save checklist ↓');
  download.addEventListener('click', () => {
    const brief = entries.map((entry, index) => `${index + 1}. ${entry.title}\n${entry.items.map((item) => `- ${item}`).join('\n')}`).join('\n\n');
    const url = URL.createObjectURL(new Blob([brief], { type:'text/plain;charset=utf-8' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = content.language === 'en' ? 'portfolio-materials.txt' : '个人网站资料清单.txt';
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    dialog.querySelector('.materials-status').textContent = text('清单已生成，请查看浏览器下载。', 'Checklist generated. Check your browser downloads.');
  });
  const pause = dialog.querySelector('[data-pause-motion]');
  const updatePauseLabel = () => {
    const paused = document.body.dataset.motion === 'paused';
    pause.textContent = paused ? text('继续页面动效', 'Resume motion') : text('暂停页面动效', 'Pause motion');
    pause.setAttribute('aria-pressed', String(paused));
  };
  pause.addEventListener('click', () => {
    document.body.dataset.motion = document.body.dataset.motion === 'paused' ? 'running' : 'paused';
    document.dispatchEvent(new Event('portfolio-motion-change'));
    updatePauseLabel();
  });
  return { open(trigger) {
    if (dialog.open) return;
    opener = trigger;
    overflow = document.body.style.overflow;
    updatePauseLabel();
    document.body.style.overflow = 'hidden';
    dialog.showModal();
    dialog.querySelector('.materials-close').focus({ preventScroll:true });
  } };
}

function mountNavigation() {
  const header = document.querySelector('.topbar');
  const nav = header.querySelector('nav');
  const links = [...nav.querySelectorAll('a')];
  const targets = links.map((link) => document.getElementById(link.dataset.section));
  const meter = document.querySelector('.scroll-meter span');
  let scheduled = false;
  let previousActive = '';
  const update = () => {
    scheduled = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    meter.style.transform = `scaleX(${max > 0 ? Math.max(0,Math.min(1,scrollY / max)) : 0})`;
    const marker = header.getBoundingClientRect().bottom + 66;
    let active = 'top';
    targets.forEach((target, index) => { if (target?.getBoundingClientRect().top <= marker) active = links[index].dataset.section; });
    if (max > 0 && scrollY >= max - 2) active = 'contact';
    links.forEach((link) => {
      const current = link.dataset.section === active;
      link.classList.toggle('is-active', current);
      if (current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
      if (current && previousActive !== active && nav.scrollWidth > nav.clientWidth) {
        nav.scrollTo({ left:Math.max(0,link.offsetLeft - nav.offsetLeft - nav.clientWidth / 2 + link.offsetWidth / 2), behavior:'auto' });
      }
    });
    previousActive = active;
  };
  addEventListener('scroll', () => { if (!scheduled) { scheduled = true; requestAnimationFrame(update); } }, { passive:true });
  const measure = () => { document.documentElement.style.setProperty('--header-offset', `${Math.ceil(header.getBoundingClientRect().height)}px`); update(); };
  new ResizeObserver(measure).observe(header);
  measure();
  const arriveAtHash = () => {
    if (!location.hash) return;
    const target = document.getElementById(location.hash.slice(1));
    if (!target) return;
    const previous = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'auto';
    target.scrollIntoView({ block:'start', behavior:'auto' });
    document.documentElement.style.scrollBehavior = previous;
    update();
  };
  if (document.readyState === 'complete') arriveAtHash();
  else addEventListener('load', arriveAtHash, { once:true });
}

function mountTicker() {
  const ticker = document.querySelector('.ticker');
  const track = ticker.querySelector('.ticker-track');
  const group = track.querySelector('.ticker-group');
  let frame = null;
  const build = () => {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      frame = null;
      track.querySelectorAll('[data-clone]').forEach((node) => node.remove());
      const width = Math.ceil(group.getBoundingClientRect().width);
      if (!width) return;
      for (let index = 0; index < Math.ceil(ticker.clientWidth / width) + 2; index += 1) {
        const clone = group.cloneNode(true);
        clone.dataset.clone = '';
        clone.setAttribute('aria-hidden','true');
        track.append(clone);
      }
      track.style.setProperty('--ticker-shift', `${-width}px`);
    });
  };
  new ResizeObserver(build).observe(ticker);
  document.fonts.ready.then(build);
  build();
}

function mountMotion() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const stage = document.querySelector('.portrait-stage');
  const allowed = () => !reduced.matches && document.body.dataset.motion !== 'paused';
  stage.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse' || !allowed()) return;
    const box = stage.getBoundingClientRect();
    stage.style.setProperty('--portrait-x', `${((event.clientX - box.left) / box.width - .5) * 24}px`);
    stage.style.setProperty('--portrait-y', `${((event.clientY - box.top) / box.height - .5) * 18}px`);
  });
  const reset = () => { stage.style.removeProperty('--portrait-x'); stage.style.removeProperty('--portrait-y'); };
  stage.addEventListener('pointerleave', reset);
  const applyPreference = () => { document.documentElement.classList.toggle('has-motion',!reduced.matches); if (!allowed()) reset(); };
  reduced.addEventListener('change',applyPreference);
  document.addEventListener('portfolio-motion-change',applyPreference);
  applyPreference();
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      reveal.unobserve(entry.target);
    });
  }, { threshold:.1, rootMargin:'0px 0px -40px' });
  document.querySelectorAll('.reveal').forEach((node) => {
    if (node.dataset.delay) node.style.setProperty('--delay',`${node.dataset.delay}ms`);
    reveal.observe(node);
  });
  if (matchMedia('(pointer:coarse)').matches && !reduced.matches) {
    new IntersectionObserver((entries) => entries.forEach((entry) => { entry.target.classList.toggle('is-mobile-pulsed',entry.isIntersecting); }), { threshold:.42 }).observe(stage);
  }
  mountBackgroundVideos(reduced);
}

function mountBackgroundVideos(reduced) {
  const records = [...document.querySelectorAll('video[data-background-video]')].map((video) => ({
    video, visible:false, attempt:0,
    status:video.parentElement.querySelector('[data-video-status]'),
  }));
  const allowed = (record) => record.visible && !reduced.matches && document.body.dataset.motion !== 'paused' && !document.hidden;
  const update = (record) => {
    record.attempt += 1;
    if (!allowed(record)) { record.video.pause(); return; }
    if (!record.video.getAttribute('src')) {
      record.video.src = record.video.dataset.src;
      record.video.load();
    }
    const attempt = record.attempt;
    record.video.play().catch((error) => {
      if (attempt !== record.attempt || !allowed(record) || !record.status) return;
      record.status.textContent = error.name === 'NotAllowedError' ? 'Autoplay unavailable · 静态画面' : 'Video unavailable · 静态画面';
    });
  };
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    const record = records.find((item) => item.video === entry.target);
    record.visible = entry.isIntersecting;
    update(record);
  }), { threshold:.01 });
  records.forEach((record) => {
    record.video.muted = true;
    record.video.playsInline = true;
    record.video.addEventListener('playing', () => {
      if (!allowed(record)) { record.video.pause(); return; }
      record.video.closest('.school-primary')?.classList.add('is-education-video-ready');
      if (record.status) record.status.textContent = 'AMBIENT MOTION / 动态背景示意';
    });
    record.video.addEventListener('error', () => { if (record.status) record.status.textContent = 'Video unavailable · 静态画面'; });
    observer.observe(record.video);
  });
  const updateAll = () => records.forEach(update);
  reduced.addEventListener('change',updateAll);
  document.addEventListener('visibilitychange',updateAll);
  document.addEventListener('portfolio-motion-change',updateAll);
}

function mountLanguage(content) {
  const link = document.querySelector('[data-language-switch]');
  try {
    if (sessionStorage.getItem('portfolio-arrival') === location.pathname) {
      document.documentElement.classList.add('language-arriving');
      sessionStorage.removeItem('portfolio-arrival');
      setTimeout(() => document.documentElement.classList.remove('language-arriving'),1250);
    }
  } catch { /* Navigation still works when optional transition storage is unavailable. */ }
  link.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    const destination = new URL(link.href);
    destination.hash = location.hash;
    const navigate = () => {
      try { sessionStorage.setItem('portfolio-arrival',destination.pathname); } catch { /* Cosmetic state is optional. */ }
      location.assign(destination.href);
    };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { navigate(); return; }
    if (document.body.classList.contains('is-switching-language')) return;
    document.body.classList.add('is-switching-language');
    const overlay = document.createElement('div');
    overlay.className = 'language-overlay';
    overlay.textContent = content.language === 'en' ? '中文' : 'English';
    overlay.setAttribute('aria-hidden','true');
    document.body.append(overlay);
    setTimeout(navigate,950);
  });
}

export function mountSite({ content }) {
  let materials = null;
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-open-materials]');
    if (!trigger) return;
    materials ||= createMaterials(content);
    materials.open(trigger);
  });
  mountNavigation();
  mountTicker();
  mountMotion();
  mountLanguage(content);
}
