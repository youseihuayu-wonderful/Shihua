import './ppt-gallery.css';

let viewerNumber = 0;

const copy = {
  zh: {
    title: '演示文稿预览',
    collection: 'PRESENTATION / 演示文稿',
    structure: 'PRESENTATION / 结构预览',
    overview: '全部页面',
    close: '关闭演示文稿预览',
    previous: '上一页',
    next: '下一页',
    returnToGrid: '返回全部页面',
    loading: '正在加载页面…',
    unavailable: '图片未能加载',
    imageError: '这一页的图片未能加载。可返回全部页面，或切换查看其他页面。',
    emptyTitle: '等待您的演示材料',
    emptyText: '请提供您有权公开的 PPT、PDF，或按顺序导出的页面图片；收到后即可在这里逐页浏览。',
    materials: '查看材料清单',
    gridHint: '点击页面放大 · 方向键选择 · Home / End 首尾 · Esc 关闭',
    slideHint: '← → 切换 · 左右滑动翻页 · 点击图片返回 · Esc 关闭',
    emptyHint: '材料到位后，这里将显示页面总览与逐页预览。',
    slot: '结构资料位',
    draftCaption: '结构示意 · 非个人 PPT 作品',
    draftNote: (count) => `${count} 个结构资料位，仅用于展示版式与交互，并非您的作品页数。`,
    position: (index, count, draft) => `${draft ? '资料位' : '页面'} ${String(index + 1).padStart(2, '0')} / ${count}`,
    slideAlt: (index, draft) => draft ? `第 ${index + 1} 个结构资料位，演示作品待提供` : `演示文稿第 ${index + 1} 页`,
  },
  en: {
    title: 'Presentation preview',
    collection: 'PRESENTATION / SLIDE OVERVIEW',
    structure: 'PRESENTATION / STRUCTURE PREVIEW',
    overview: 'All slides',
    close: 'Close presentation preview',
    previous: 'Previous slide',
    next: 'Next slide',
    returnToGrid: 'Return to slide overview',
    loading: 'Loading slide…',
    unavailable: 'Image unavailable',
    imageError: 'This slide could not load. Return to the overview or browse another slide.',
    emptyTitle: 'Your presentation materials belong here',
    emptyText: 'Please provide a PPT, PDF, or ordered slide images that you have permission to publish. They will appear here as an overview and individual slides.',
    materials: 'View materials checklist',
    gridHint: 'Click to enlarge · Arrow keys to select · Home / End · Esc to close',
    slideHint: '← → or swipe to browse · Click the image for overview · Esc to close',
    emptyHint: 'The slide overview and full-slide preview will be available when your materials arrive.',
    slot: 'STRUCTURE SLOT',
    draftCaption: 'Layout placeholder · Not personal presentation work',
    draftNote: (count) => `${count} structural slots demonstrate layout and interaction only. This is not the slide count of your own work.`,
    position: (index, count, draft) => `${draft ? 'SLOT' : 'SLIDE'} ${String(index + 1).padStart(2, '0')} / ${count}`,
    slideAlt: (index, draft) => draft ? `Structural slot ${index + 1}; your presentation is still to be provided` : `Presentation slide ${index + 1}`,
  },
};

export function createPptViewer({ language = 'zh' } = {}) {
  const labels = copy[language] || copy.zh;
  const id = `ppt-viewer-${++viewerNumber}`;
  const dialog = document.createElement('dialog');
  dialog.id = id;
  dialog.className = 'ppt-dialog';
  dialog.dataset.view = 'grid';
  dialog.setAttribute('aria-labelledby', `${id}-title`);
  dialog.setAttribute('aria-describedby', `${id}-hint`);
  dialog.innerHTML = `
    <div class="ppt-dialog-shell">
      <header class="ppt-dialog-header">
        <div class="ppt-dialog-heading">
          <p class="ppt-dialog-label"></p>
          <h2 class="ppt-dialog-title" id="${id}-title"></h2>
        </div>
        <div class="ppt-dialog-actions">
          <button class="ppt-dialog-back" type="button"></button>
          <button class="ppt-dialog-close" type="button"><span aria-hidden="true">×</span></button>
        </div>
      </header>
      <p class="ppt-draft-note" hidden></p>
      <div class="ppt-dialog-canvas">
        <div class="ppt-slide-grid" role="group"></div>
        <figure class="ppt-dialog-stage" aria-hidden="true" inert>
          <button class="ppt-stage-image" type="button" hidden></button>
          <p class="ppt-stage-status" role="status" aria-live="polite" hidden></p>
          <button class="ppt-stage-nav ppt-stage-previous" type="button"><span aria-hidden="true">‹</span></button>
          <button class="ppt-stage-nav ppt-stage-next" type="button"><span aria-hidden="true">›</span></button>
          <figcaption class="ppt-stage-caption" aria-live="polite" aria-atomic="true">
            <span class="ppt-stage-number"></span>
            <span class="ppt-stage-description"></span>
          </figcaption>
        </figure>
        <div class="ppt-empty" hidden>
          <span class="ppt-empty-mark" aria-hidden="true">＋</span>
          <h3 class="ppt-empty-title"></h3>
          <p class="ppt-empty-description"></p>
          <button class="ppt-materials-button" type="button" data-open-materials></button>
        </div>
      </div>
      <p class="ppt-dialog-hint" id="${id}-hint"></p>
    </div>
  `;
  document.body.append(dialog);

  const titleElement = dialog.querySelector('.ppt-dialog-title');
  const labelElement = dialog.querySelector('.ppt-dialog-label');
  const backButton = dialog.querySelector('.ppt-dialog-back');
  const closeButton = dialog.querySelector('.ppt-dialog-close');
  const draftNote = dialog.querySelector('.ppt-draft-note');
  const grid = dialog.querySelector('.ppt-slide-grid');
  const stage = dialog.querySelector('.ppt-dialog-stage');
  const imageButton = dialog.querySelector('.ppt-stage-image');
  const status = dialog.querySelector('.ppt-stage-status');
  const previousButton = dialog.querySelector('.ppt-stage-previous');
  const nextButton = dialog.querySelector('.ppt-stage-next');
  const number = dialog.querySelector('.ppt-stage-number');
  const description = dialog.querySelector('.ppt-stage-description');
  const empty = dialog.querySelector('.ppt-empty');
  const materialsButton = dialog.querySelector('.ppt-materials-button');
  const hint = dialog.querySelector('.ppt-dialog-hint');

  backButton.textContent = labels.overview;
  backButton.setAttribute('aria-label', labels.returnToGrid);
  closeButton.setAttribute('aria-label', labels.close);
  previousButton.setAttribute('aria-label', labels.previous);
  nextButton.setAttribute('aria-label', labels.next);
  grid.setAttribute('aria-label', labels.overview);
  dialog.querySelector('.ppt-empty-title').textContent = labels.emptyTitle;
  dialog.querySelector('.ppt-empty-description').textContent = labels.emptyText;
  materialsButton.textContent = labels.materials;

  let slides = [];
  let thumbnails = [];
  let activeIndex = 0;
  let draft = false;
  let active = false;
  let returnFocus = null;
  let generation = 0;
  let imageVersion = 0;
  let currentImage = null;
  let pointer = null;
  let backdropStart = false;
  let suppressClickUntil = 0;

  function releaseImage({ keepVisible = false } = {}) {
    imageVersion += 1;
    if (currentImage) {
      currentImage.onload = null;
      currentImage.onerror = null;
      if (!keepVisible) {
        currentImage.removeAttribute('src');
        currentImage = null;
      }
    }
    if (!keepVisible) {
      imageButton.replaceChildren();
      imageButton.hidden = true;
      status.hidden = true;
      status.textContent = '';
    }
    stage.removeAttribute('aria-busy');
  }

  function clearGrid() {
    for (const image of grid.querySelectorAll('img')) {
      image.onload = null;
      image.onerror = null;
      image.removeAttribute('src');
    }
    grid.replaceChildren();
    thumbnails = [];
  }

  function focusThumbnail(index) {
    const target = thumbnails[index];
    if (!target) return;
    thumbnails.forEach((button, position) => { button.tabIndex = position === index ? 0 : -1; });
    target.focus({ preventScroll: true });
    const bounds = grid.getBoundingClientRect();
    const slideBounds = target.getBoundingClientRect();
    if (slideBounds.top < bounds.top + 3) grid.scrollTop -= bounds.top + 3 - slideBounds.top;
    else if (slideBounds.bottom > bounds.bottom - 3) grid.scrollTop += slideBounds.bottom - bounds.bottom + 3;
  }

  function setView(view, { focus = false } = {}) {
    const focused = view === 'slide';
    if (focused) {
      stage.inert = false;
      stage.setAttribute('aria-hidden', 'false');
      backButton.disabled = false;
      backButton.removeAttribute('aria-hidden');
      backButton.tabIndex = 0;
      previousButton.tabIndex = slides.length > 1 ? 0 : -1;
      nextButton.tabIndex = slides.length > 1 ? 0 : -1;
      imageButton.tabIndex = 0;
      if (focus) backButton.focus({ preventScroll: true });
      grid.inert = true;
      grid.setAttribute('aria-hidden', 'true');
      thumbnails.forEach((button) => { button.tabIndex = -1; });
    } else {
      grid.inert = false;
      grid.setAttribute('aria-hidden', String(slides.length === 0));
      thumbnails.forEach((button, index) => { button.tabIndex = index === activeIndex ? 0 : -1; });
      dialog.dataset.view = 'grid';
      if (focus) focusThumbnail(activeIndex);
      stage.inert = true;
      stage.setAttribute('aria-hidden', 'true');
      imageButton.tabIndex = -1;
      previousButton.tabIndex = -1;
      nextButton.tabIndex = -1;
      backButton.tabIndex = -1;
      backButton.disabled = true;
      backButton.setAttribute('aria-hidden', 'true');
      releaseImage({ keepVisible: dialog.open });
    }
    dialog.dataset.view = view;
    hint.textContent = !slides.length ? labels.emptyHint : focused ? labels.slideHint : labels.gridHint;
  }

  function buildGrid() {
    const version = generation;
    const fragment = document.createDocumentFragment();
    thumbnails = slides.map((slide, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'ppt-slide';
      button.dataset.imageState = 'loading';
      button.tabIndex = index === 0 ? 0 : -1;
      const slideAlt = draft ? labels.slideAlt(index, true) : slide.alt || labels.slideAlt(index, false);
      button.setAttribute('aria-label', `${labels.position(index, slides.length, draft)}. ${slideAlt}`);
      const image = document.createElement('img');
      image.className = 'ppt-slide-image';
      image.alt = '';
      image.loading = 'lazy';
      image.decoding = 'async';
      image.draggable = false;
      image.hidden = true;
      const imageStatus = document.createElement('span');
      imageStatus.className = 'ppt-slide-status';
      imageStatus.textContent = labels.loading;
      imageStatus.setAttribute('aria-hidden', 'true');
      const badge = document.createElement('span');
      badge.className = 'ppt-slide-number';
      badge.textContent = String(index + 1).padStart(2, '0');
      badge.setAttribute('aria-hidden', 'true');
      button.append(image, imageStatus, badge);
      if (draft) {
        const slot = document.createElement('span');
        slot.className = 'ppt-slide-draft';
        slot.textContent = labels.slot;
        slot.setAttribute('aria-hidden', 'true');
        button.append(slot);
      }
      const settle = (loaded) => {
        if (version !== generation) return;
        const success = loaded && image.naturalWidth > 0 && image.naturalHeight > 0;
        image.hidden = !success;
        imageStatus.hidden = success;
        imageStatus.textContent = success ? '' : labels.unavailable;
        button.dataset.imageState = success ? 'loaded' : 'error';
        if (!success) button.setAttribute('aria-label', `${labels.position(index, slides.length, draft)}. ${labels.unavailable}. ${slideAlt}`);
      };
      image.onload = () => settle(true);
      image.onerror = () => settle(false);
      if (slide.src) image.src = slide.src;
      else settle(false);
      button.addEventListener('click', () => showSlide(index, 0, true));
      fragment.append(button);
      return button;
    });
    grid.append(fragment);
  }

  function showSlide(index, direction = 0, focus = false) {
    if (!dialog.open || !slides.length) return;
    activeIndex = ((index % slides.length) + slides.length) % slides.length;
    if (document.activeElement === imageButton) backButton.focus({ preventScroll: true });
    releaseImage();
    const version = imageVersion;
    const slide = slides[activeIndex];
    const slideAlt = draft ? labels.slideAlt(activeIndex, true) : slide.alt || labels.slideAlt(activeIndex, false);
    stage.dataset.direction = direction > 0 ? 'next' : direction < 0 ? 'previous' : 'initial';
    number.textContent = labels.position(activeIndex, slides.length, draft);
    description.textContent = draft ? labels.draftCaption : slide.caption;
    description.hidden = !description.textContent;
    imageButton.setAttribute('aria-label', `${labels.returnToGrid}. ${slideAlt}`);
    status.textContent = labels.loading;
    status.dataset.state = 'loading';
    status.hidden = false;
    stage.setAttribute('aria-busy', 'true');
    thumbnails.forEach((button, position) => {
      if (position === activeIndex) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
    setView('slide', { focus });
    const image = document.createElement('img');
    currentImage = image;
    image.alt = slideAlt;
    image.decoding = 'async';
    image.draggable = false;
    const settle = (loaded) => {
      if (version !== imageVersion || currentImage !== image || !dialog.open) return;
      const success = loaded && image.naturalWidth > 0 && image.naturalHeight > 0;
      stage.removeAttribute('aria-busy');
      imageButton.hidden = !success;
      status.hidden = success;
      status.dataset.state = success ? 'loaded' : 'error';
      status.textContent = success ? '' : labels.imageError;
      if (!success) image.remove();
    };
    image.onload = () => settle(true);
    image.onerror = () => settle(false);
    imageButton.append(image);
    if (slide.src) image.src = slide.src;
    else settle(false);
  }

  function adjacentSlide(direction) {
    showSlide(activeIndex + direction, direction);
  }

  function finishClose() {
    if (!active || dialog.open) return;
    active = false;
    generation += 1;
    pointer = null;
    backdropStart = false;
    suppressClickUntil = 0;
    setView('grid');
    clearGrid();
    slides = [];
    const opener = returnFocus;
    returnFocus = null;
    const otherModal = [...document.querySelectorAll('dialog[open]')].find((element) => element.matches(':modal'));
    if (opener?.isConnected && typeof opener.focus === 'function' && (!otherModal || otherModal.contains(opener))) {
      opener.focus({ preventScroll: true });
    }
  }

  function close() {
    if (dialog.open) dialog.close();
    finishClose();
  }

  function outsideDialog(event) {
    const bounds = dialog.getBoundingClientRect();
    return event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom;
  }

  backButton.addEventListener('click', () => setView('grid', { focus: true }));
  imageButton.addEventListener('click', () => setView('grid', { focus: true }));
  imageButton.addEventListener('dragstart', (event) => event.preventDefault());
  closeButton.addEventListener('click', close);
  previousButton.addEventListener('click', () => adjacentSlide(-1));
  nextButton.addEventListener('click', () => adjacentSlide(1));
  dialog.addEventListener('close', finishClose);
  dialog.addEventListener('keydown', (event) => {
    if (dialog.dataset.view !== 'slide' || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    adjacentSlide(event.key === 'ArrowLeft' ? -1 : 1);
  });
  grid.addEventListener('keydown', (event) => {
    const index = thumbnails.indexOf(document.activeElement);
    if (index < 0 || event.altKey || event.metaKey) return;
    const columns = Number.parseInt(getComputedStyle(grid).getPropertyValue('--ppt-grid-columns'), 10) || 4;
    let next = index;
    switch (event.key) {
      case 'ArrowRight': next = (index + 1) % thumbnails.length; break;
      case 'ArrowLeft': next = (index - 1 + thumbnails.length) % thumbnails.length; break;
      case 'ArrowDown': next = index + columns < thumbnails.length ? index + columns : index % columns; break;
      case 'ArrowUp': next = index >= columns ? index - columns : index + Math.floor((thumbnails.length - 1 - index) / columns) * columns; break;
      case 'Home': next = 0; break;
      case 'End': next = thumbnails.length - 1; break;
      default: return;
    }
    event.preventDefault();
    focusThumbnail(next);
  });

  stage.addEventListener('pointerdown', (event) => {
    if (dialog.dataset.view !== 'slide' || !event.isPrimary || event.button !== 0 || event.target.closest('.ppt-stage-nav')) return;
    suppressClickUntil = 0;
    pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, axis: null, moved: false };
  });
  stage.addEventListener('pointermove', (event) => {
    if (!pointer || pointer.id !== event.pointerId) return;
    const dx = Math.abs(event.clientX - pointer.x);
    const dy = Math.abs(event.clientY - pointer.y);
    if (Math.max(dx, dy) > 10) pointer.moved = true;
    if (pointer.axis || !pointer.moved) return;
    if (dy > dx * 1.1) pointer.axis = 'vertical';
    else if (dx > dy * 1.25) {
      pointer.axis = 'horizontal';
      stage.setPointerCapture(event.pointerId);
    }
  }, { passive: true });
  stage.addEventListener('pointerup', (event) => {
    if (!pointer || pointer.id !== event.pointerId) return;
    const gesture = pointer;
    pointer = null;
    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    if (gesture.moved || Math.max(Math.abs(dx), Math.abs(dy)) > 10) suppressClickUntil = performance.now() + 500;
    if (stage.hasPointerCapture(event.pointerId)) stage.releasePointerCapture(event.pointerId);
    if (gesture.axis !== 'vertical' && Math.abs(dx) >= 44 && Math.abs(dx) > Math.abs(dy) * 1.25) adjacentSlide(dx < 0 ? 1 : -1);
  });
  stage.addEventListener('pointercancel', () => {
    if (pointer?.moved) suppressClickUntil = performance.now() + 500;
    pointer = null;
  });
  stage.addEventListener('lostpointercapture', (event) => {
    if (event.target === stage && pointer?.id === event.pointerId) pointer = null;
  });
  stage.addEventListener('click', (event) => {
    if (event.detail > 0 && performance.now() < suppressClickUntil) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, true);
  dialog.addEventListener('pointerdown', (event) => {
    backdropStart = event.target === dialog && outsideDialog(event);
  });
  dialog.addEventListener('pointercancel', () => { backdropStart = false; });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog && backdropStart && outsideDialog(event)) close();
    backdropStart = false;
  });

  function open({ title, slides: nextSlides, opener, draft: isDraft = false } = {}) {
    const nextOpener = opener ?? (dialog.open ? returnFocus : document.activeElement);
    if (active && !dialog.open) finishClose();
    generation += 1;
    releaseImage();
    clearGrid();
    slides = Array.isArray(nextSlides) ? nextSlides.map((slide) => ({
      src: typeof slide?.src === 'string' ? slide.src.trim() : '',
      alt: typeof slide?.alt === 'string' ? slide.alt : '',
      caption: typeof slide?.caption === 'string' ? slide.caption : '',
    })) : [];
    activeIndex = 0;
    draft = Boolean(isDraft);
    returnFocus = nextOpener;
    pointer = null;
    backdropStart = false;
    suppressClickUntil = 0;
    titleElement.textContent = title || labels.title;
    labelElement.textContent = draft ? labels.structure : labels.collection;
    draftNote.hidden = !draft || !slides.length;
    draftNote.textContent = draft && slides.length ? labels.draftNote(slides.length) : '';
    empty.hidden = slides.length > 0;
    grid.hidden = slides.length === 0;
    previousButton.hidden = slides.length < 2;
    nextButton.hidden = slides.length < 2;
    grid.scrollTop = 0;
    buildGrid();
    if (dialog.open) closeButton.focus({ preventScroll: true });
    setView('grid');
    if (!dialog.open) {
      active = true;
      try {
        dialog.showModal();
      } catch (error) {
        finishClose();
        throw error;
      }
    }
    if (slides.length) focusThumbnail(0);
    else materialsButton.focus({ preventScroll: true });
  }

  setView('grid');
  return { open, id };
}
