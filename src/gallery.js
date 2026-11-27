import './gallery.css';

let galleryNumber = 0;
let bodyScrollLocks = 0;
let savedBodyOverflow = [];

function lockBodyScroll() {
  bodyScrollLocks += 1;
  if (bodyScrollLocks !== 1) return;

  savedBodyOverflow = ['overflow-x', 'overflow-y'].map((property) => ({
    property,
    value: document.body.style.getPropertyValue(property),
    priority: document.body.style.getPropertyPriority(property),
  }));
  document.body.style.setProperty('overflow', 'hidden', 'important');
}

function unlockBodyScroll() {
  bodyScrollLocks -= 1;
  if (bodyScrollLocks !== 0) return;

  for (const { property, value, priority } of savedBodyOverflow) {
    const style = document.body.style;
    if (style.getPropertyValue(property) !== 'hidden'
      || style.getPropertyPriority(property) !== 'important') continue;

    if (value) style.setProperty(property, value, priority);
    else style.removeProperty(property);
  }
  savedBodyOverflow = [];
}

export function createGallery() {
  const english = document.documentElement.lang === 'en';
  const text = (zh, en) => english ? en : zh;
  const id = `gallery-${++galleryNumber}`;
  const dialog = document.createElement('dialog');
  dialog.className = 'gallery-dialog';
  dialog.setAttribute('aria-labelledby', `${id}-title`);
  dialog.innerHTML = `
    <div class="gallery-shell">
      <header class="gallery-header">
        <div class="gallery-heading">
          <p class="gallery-label">${text('图片预览', 'Image preview')}</p>
          <h2 class="gallery-title" id="${id}-title"></h2>
        </div>
        <button class="gallery-close" type="button" aria-label="${text('关闭图片预览', 'Close image preview')}" autofocus>
          <span>${text('关闭', 'Close')}</span><span class="gallery-close-mark" aria-hidden="true">×</span>
        </button>
      </header>
      <figure class="gallery-figure">
        <div class="gallery-stage">
          <p class="gallery-status" role="status" aria-live="polite" aria-atomic="true"></p>
        </div>
        <figcaption class="gallery-caption" id="${id}-caption"></figcaption>
      </figure>
      <footer class="gallery-footer">
        <div class="gallery-position">
          <p class="gallery-count" aria-live="polite" aria-atomic="true"></p>
          <p class="gallery-hint"></p>
        </div>
        <nav class="gallery-navigation" aria-label="${text('切换图片', 'Browse images')}">
          <button class="gallery-control gallery-previous" type="button" aria-label="${text('上一张图片', 'Previous image')}">
            <span aria-hidden="true">←</span><span>${text('上一张', 'Previous')}</span>
          </button>
          <button class="gallery-control gallery-next" type="button" aria-label="${text('下一张图片', 'Next image')}">
            <span>${text('下一张', 'Next')}</span><span aria-hidden="true">→</span>
          </button>
        </nav>
      </footer>
    </div>
  `;
  document.body.append(dialog);

  const titleElement = dialog.querySelector('.gallery-title');
  const closeButton = dialog.querySelector('.gallery-close');
  const stage = dialog.querySelector('.gallery-stage');
  const status = dialog.querySelector('.gallery-status');
  const caption = dialog.querySelector('.gallery-caption');
  const count = dialog.querySelector('.gallery-count');
  const hint = dialog.querySelector('.gallery-hint');
  const navigation = dialog.querySelector('.gallery-navigation');
  const previousButton = dialog.querySelector('.gallery-previous');
  const nextButton = dialog.querySelector('.gallery-next');

  let items = [];
  let index = 0;
  let active = false;
  let returnFocus = null;
  let image = null;
  let imageVersion = 0;
  let touchStart = null;
  let backdropStart = false;

  function releaseImage() {
    imageVersion += 1;
    if (!image) return;
    image.onload = null;
    image.onerror = null;
    image.removeAttribute('src');
    image.remove();
    image = null;
  }

  function renderImage() {
    releaseImage();
    const version = imageVersion;
    const item = items[index];
    const nextImage = document.createElement('img');
    image = nextImage;
    nextImage.className = 'gallery-image';
    nextImage.hidden = true;
    nextImage.alt = item.alt ?? '';
    nextImage.decoding = 'async';
    nextImage.draggable = false;

    caption.textContent = item.caption || item.alt || '';
    caption.hidden = !caption.textContent;
    if (!caption.hidden) nextImage.setAttribute('aria-describedby', `${id}-caption`);

    count.textContent = `${index + 1} / ${items.length}`;
    count.setAttribute('aria-label', text(`第 ${index + 1} 张，共 ${items.length} 张`, `Image ${index + 1} of ${items.length}`));
    status.hidden = false;
    status.classList.remove('gallery-status-error');
    status.textContent = text('正在加载图片…', 'Loading image…');

    const isCurrentImage = () => active && dialog.open && version === imageVersion;
    nextImage.onload = () => {
      if (!isCurrentImage()) return;
      nextImage.hidden = false;
      status.hidden = true;
      status.textContent = '';
    };
    nextImage.onerror = () => {
      if (!isCurrentImage()) return;
      nextImage.hidden = true;
      status.hidden = false;
      status.classList.add('gallery-status-error');
      status.textContent = text('图片加载失败，无法显示此图片。', 'The image could not be loaded.');
    };
    stage.prepend(nextImage);
    nextImage.src = item.src;
  }

  function changeImage(direction) {
    if (!active || !dialog.open || items.length < 2) return;
    index = (index + direction + items.length) % items.length;
    renderImage();
  }

  function finishClose() {
    if (!active) return;
    active = false;
    releaseImage();
    items = [];
    touchStart = null;
    backdropStart = false;
    status.textContent = '';
    status.hidden = true;
    caption.textContent = '';
    count.textContent = '';
    unlockBodyScroll();

    const opener = returnFocus;
    returnFocus = null;
    if (opener?.isConnected && typeof opener.focus === 'function') {
      opener.focus({ preventScroll: true });
    }
  }

  function close() {
    if (dialog.open) dialog.close();
    finishClose();
  }

  function isOutsideDialog(event) {
    const bounds = dialog.getBoundingClientRect();
    return event.clientX < bounds.left || event.clientX > bounds.right
      || event.clientY < bounds.top || event.clientY > bounds.bottom;
  }

  closeButton.addEventListener('click', close);
  previousButton.addEventListener('click', () => changeImage(-1));
  nextButton.addEventListener('click', () => changeImage(1));
  dialog.addEventListener('close', () => {
    // A queued close event can belong to an earlier opening of this dialog.
    if (!dialog.open) finishClose();
  });
  dialog.addEventListener('keydown', (event) => {
    if (!dialog.open || items.length < 2 || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    changeImage(event.key === 'ArrowLeft' ? -1 : 1);
  });
  dialog.addEventListener('pointerdown', (event) => {
    backdropStart = event.target === dialog && isOutsideDialog(event);
  });
  dialog.addEventListener('pointercancel', () => {
    backdropStart = false;
  });
  dialog.addEventListener('click', (event) => {
    const shouldClose = backdropStart && event.target === dialog && isOutsideDialog(event);
    backdropStart = false;
    if (shouldClose) close();
  });

  stage.addEventListener('touchstart', (event) => {
    if (event.touches.length !== 1) {
      touchStart = null;
      return;
    }
    const touch = event.touches[0];
    touchStart = { x: touch.clientX, y: touch.clientY, identifier: touch.identifier };
  }, { passive: true });
  stage.addEventListener('touchcancel', () => {
    touchStart = null;
  }, { passive: true });
  stage.addEventListener('touchend', (event) => {
    const start = touchStart;
    touchStart = null;
    if (!start || event.touches.length) return;
    const touch = Array.from(event.changedTouches).find((item) => item.identifier === start.identifier);
    if (!touch) return;
    const horizontal = touch.clientX - start.x;
    const vertical = touch.clientY - start.y;
    if (Math.abs(horizontal) >= 50 && Math.abs(horizontal) > Math.abs(vertical) * 1.5) {
      changeImage(horizontal < 0 ? 1 : -1);
    }
  }, { passive: true });

  function open({ title, items: nextItems, index: nextIndex = 0, opener } = {}) {
    if (!Array.isArray(nextItems) || nextItems.length === 0
      || nextItems.some((item) => !item || typeof item.src !== 'string' || !item.src.trim())) {
      throw new TypeError('图片预览需要至少一张具有 src 地址的图片。');
    }

    const nextOpener = opener ?? (active ? returnFocus : document.activeElement);
    if (active && !dialog.open) finishClose();
    items = nextItems.slice();
    const requestedIndex = Number.isFinite(nextIndex) ? Math.trunc(nextIndex) : 0;
    index = ((requestedIndex % items.length) + items.length) % items.length;
    returnFocus = nextOpener;
    titleElement.textContent = title || text('图片预览', 'Image preview');
    navigation.hidden = items.length < 2;
    hint.textContent = items.length > 1 ? text('← → 切换 · Esc 关闭', '← → to browse · Esc to close') : text('Esc 关闭', 'Esc to close');
    touchStart = null;
    backdropStart = false;

    if (!dialog.open) {
      active = true;
      lockBodyScroll();
      try {
        dialog.showModal();
      } catch (error) {
        finishClose();
        throw error;
      }
    }
    renderImage();
    closeButton.focus({ preventScroll: true });
  }

  return { open };
}
