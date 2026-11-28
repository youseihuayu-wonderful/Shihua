import './styles.css';
import { siteContent, englishContent } from './content.js';
import { renderSections } from './sections.js';
import { mountSite } from './site.js';

const english = document.documentElement.lang === 'en';
const content = english ? englishContent : siteContent;
const text = (zh, en) => english ? en : zh;
document.body.classList.toggle('language-en', english);

document.getElementById('page-root').innerHTML = `
  <a class="skip-link" href="#top"></a>
  <div class="scroll-meter" aria-hidden="true"><span></span></div>
  <header class="site-header">
    <div class="topbar section-shell">
      <a class="brand" href="#top">SY<span aria-hidden="true">.</span></a>
      <nav></nav>
      <a class="lang-switch" data-language-switch><span></span></a>
    </div>
  </header>
  <main id="top" tabindex="-1">
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-layout section-shell">
        <div class="hero-copy reveal">
          <p class="hero-name"></p>
          <h1 id="hero-title"><span data-headline-first></span><br><em data-headline-second></em></h1>
          <p class="hero-lead"></p>
          <div class="hero-actions">
            <a class="button button-primary" href="#projects"><span data-project-action></span><span aria-hidden="true">↗</span></a>
            <a class="button resume-download" download><span data-resume-label></span><span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <div class="hero-visual reveal" data-animate>
          <div class="portrait-stage">
            <div class="portrait-grid" aria-hidden="true"></div>
            <svg class="portrait-orbit" viewBox="0 0 480 600" aria-hidden="true">
              <circle cx="365" cy="238" r="180"></circle>
              <circle cx="365" cy="238" r="222"></circle>
              <path d="M-30 493 488 135M42 620 530 306"></path>
            </svg>
            <img class="hero-school-mark" width="2026" height="750" alt="">
            <img class="portrait-cutout" width="640" height="838" alt="">
          </div>
        </div>
      </div>
    </section>
    <div id="sections-root"></div>
  </main>`;

const setText = (selector, value) => {
  document.querySelector(selector).textContent = value;
};

setText('.skip-link', text('跳到正文', 'Skip to content'));
document.querySelector('.brand').setAttribute('aria-label', text('回到首页', 'Back to home'));
setText('.hero-name', content.profile.name);
setText('[data-headline-first]', content.profile.headline[0]);
setText('[data-headline-second]', content.profile.headline[1]);
setText('.hero-lead', content.profile.introduction);
setText('[data-project-action]', text('精选项目', 'Selected work'));
setText('[data-resume-label]', text('简历 PDF', 'Resume PDF'));
document.querySelector('.resume-download').href = content.profile.resume;

const navigation = [
  ['projects', '项目', 'Work'],
  ['experience', '经历', 'Experience'],
  ['research', '研究', 'Research'],
  ['education', '教育与荣誉', 'Education'],
  ['skills', '工具栈', 'Toolbox'],
  ['contact', '联系', 'Contact'],
];
const nav = document.querySelector('.topbar nav');
nav.setAttribute('aria-label', text('页面导航', 'Page navigation'));
navigation.forEach(([id, zh, en]) => {
  const link = document.createElement('a');
  link.href = `#${id}`;
  link.textContent = text(zh, en);
  link.dataset.section = id;
  nav.append(link);
});

const languageLink = document.querySelector('[data-language-switch]');
languageLink.href = english ? './index.html' : './en.html';
languageLink.hreflang = english ? 'zh-CN' : 'en';
languageLink.lang = english ? 'zh-CN' : 'en';
languageLink.textContent = text('EN', '中文');
languageLink.setAttribute('aria-label', text('切换为英文', 'Switch to Chinese'));

const portrait = document.querySelector('.portrait-cutout');
portrait.src = content.profile.portrait;
portrait.alt = content.profile.portraitAlt;
const logo = document.querySelector('.hero-school-mark');
logo.src = content.profile.schoolLogo;
logo.alt = content.profile.schoolLogoAlt;

renderSections({ content });
mountSite();
