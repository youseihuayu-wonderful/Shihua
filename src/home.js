import './styles.css';
import { siteContent, englishContent } from './content.js';
import { createGallery } from './gallery.js';
import { createPptViewer } from './ppt-gallery.js';
import { renderSections } from './sections.js';
import { mountSite } from './site.js';

const english = document.documentElement.lang === 'en';
const content = english ? englishContent : siteContent;
const text = (zh, en) => english ? en : zh;
document.body.classList.toggle('language-en', english);
document.getElementById('page-root').innerHTML = `
  <a class="skip-link" href="#top"></a>
  <div class="scroll-meter" aria-hidden="true"><span></span></div>
  <header class="topbar">
    <a class="brand" href="#top"><span><b class="brand-name"></b><i class="brand-english"></i></span></a>
    <nav aria-label="Main navigation"></nav>
    <a class="contact-link" href="#contact"></a>
  </header>
  <main id="top" tabindex="-1">
    <section class="hero section-shell">
      <div class="hero-copy reveal">
        <div class="language-choice"><span class="language-choice-label">LANGUAGE / 语言</span><a class="lang-switch" data-language-switch><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-3 3-3 15 0 18M12 3c3 3 3 15 0 18"/></svg><span></span></a></div>
        <p class="hero-name"><b></b><span></span></p>
        <p class="eyebrow hero-field"><span class="eyebrow-dot" aria-hidden="true"></span><span data-field></span></p>
        <h1><span data-headline-first></span><br><em data-headline-second></em></h1>
        <p class="hero-lead"></p>
        <div class="hero-actions">
          <a class="button button-primary" href="#projects"><span data-project-action></span><svg class="button-inline-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="5.5"/><path d="m14 14 5 5"/></svg></a>
          <a class="button button-ghost" href="#contact"><span data-contact-action></span><svg class="button-inline-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h14v11h-8l-4 3v-3H5Z"/><path d="M8 10h8"/></svg></a>
        </div>
        <div data-resume></div>
        <p class="hero-interaction-hint"><span class="hero-hint-label"></span><span class="hero-hint-copy"></span></p>
        <dl class="quick-facts"></dl>
      </div>
      <div class="hero-visual reveal" data-delay="120">
        <div class="portrait-stage">
          <div class="portrait-type" aria-hidden="true"><span></span><span></span></div>
          <img class="hero-school-mark" alt="">
          <div class="portrait-grid" aria-hidden="true"></div>
          <img class="portrait-cutout" width="640" height="838" alt="">
          <div class="portrait-caption"><span><b data-degree></b><br><i data-specialization></i></span><strong data-location></strong></div>
        </div>
        <div class="telemetry-card" aria-label="Decorative research signal, not experimental data">
          <div class="telemetry-head"><span>RESEARCH SIGNAL</span><b>ILLUSTRATION</b></div>
          <svg viewBox="0 0 320 104" aria-hidden="true"><path class="grid" d="M0 26H320M0 52H320M0 78H320M64 0V104M128 0V104M192 0V104M256 0V104"/><path class="signal" pathLength="1" d="M0 77 C20 77 25 17 44 21 S67 76 88 59 S112 35 132 48 S157 63 177 53 S202 44 222 50 S244 56 263 51 S288 48 320 51"/></svg>
          <div class="telemetry-foot"><span>SCHEMATIC</span><span>NOT EXPERIMENTAL DATA</span></div>
        </div>
      </div>
    </section>
    <section class="ticker" aria-label="Keywords"><div class="ticker-track"><div class="ticker-group"></div></div></section>
    <div id="sections-root"></div>
  </main>
  <button class="materials-fab" type="button" data-open-materials></button>`;

const setText = (selector, value) => { document.querySelector(selector).textContent = value; };
const name = content.profile.name || text('你的姓名', 'YOUR NAME');
setText('.skip-link', text('跳到正文', 'Skip to content'));
setText('.brand-name', name);
setText('.brand-english', content.profile.englishName || 'YOUR NAME');
setText('.hero-name b', name);
setText('.hero-name > span', content.profile.englishName || 'YOUR NAME');
setText('.contact-link', text('联系我', 'Contact me'));
if (name === content.profile.englishName) {
  document.querySelector('.brand-english').remove();
  document.querySelector('.hero-name > span').remove();
}
setText('[data-field]', content.profile.field);
setText('[data-headline-first]', content.profile.headline[0]);
setText('[data-headline-second]', content.profile.headline[1]);
setText('.hero-lead', content.profile.introduction);
setText('[data-project-action]', text('查看项目', 'View projects'));
setText('[data-contact-action]', text('联系我', 'Contact me'));
setText('[data-degree]', content.profile.degree);
setText('[data-specialization]', `↳ ${content.profile.degreeEnglish}`);
setText('[data-location]', content.profile.location);
setText('.hero-hint-label', text('提示', 'TIP'));
setText('.hero-hint-copy', text('点击探索页面可交互内容，查看更多细节', 'Click interactive content to explore more details'));
setText('.materials-fab', text('资料清单 · 素材待补充 ↗', 'Materials checklist · Assets pending ↗'));
document.querySelector('.materials-fab').hidden = !content.draft;

const navigation = [
  ['top', '首页', 'Home'], ['projects', '项目', 'Projects'], ['experience', '工作实习', 'Experience'],
  ['education', '教育', 'Education'], ['awards', '研究成果', 'Research'], ['skills', '综合能力', 'Beyond engineering'], ['contact', '联系', 'Contact'],
];
const nav = document.querySelector('.topbar nav');
nav.setAttribute('aria-label', text('页面导航', 'Page navigation'));
navigation.forEach(([id, zh, en], index) => {
  const link = document.createElement('a');
  link.href = `#${id}`;
  link.textContent = text(zh, en);
  link.dataset.section = id;
  link.style.setProperty('--nav-order', index);
  nav.append(link);
});
const languageLink = document.querySelector('[data-language-switch]');
languageLink.href = english ? './index.html' : './en.html';
languageLink.hreflang = english ? 'zh-CN' : 'en';
languageLink.querySelector('span').textContent = text('English / 英文', '中文 / Chinese');
languageLink.setAttribute('aria-label', text('切换为英文', 'Switch to Chinese'));

const portrait = document.querySelector('.portrait-cutout');
portrait.src = content.profile.portrait;
portrait.alt = content.profile.portraitAlt || text('个人肖像', 'Personal portrait');
const logo = document.querySelector('.hero-school-mark');
logo.src = content.profile.schoolLogo;
logo.alt = text('院校或机构标识，资料待补充', 'Institution logo, materials pending');
const nameWords = (content.profile.englishName || 'YOUR NAME').toUpperCase().split(/\s+/);
document.querySelectorAll('.portrait-type span').forEach((node, index) => { node.textContent = index === 0 ? nameWords[0] : nameWords.slice(1).join(' '); });
content.profile.facts.forEach((fact) => {
  const group = document.createElement('div');
  const value = document.createElement('dt');
  const label = document.createElement('dd');
  value.textContent = fact.value;
  label.textContent = fact.label;
  group.append(value, label);
  document.querySelector('.quick-facts').append(group);
});
const resume = document.createElement(content.profile.resume ? 'a' : 'button');
resume.className = 'resume-download';
if (content.profile.resume) { resume.href = content.profile.resume; resume.download = ''; }
else { resume.type = 'button'; resume.dataset.openMaterials = ''; }
const resumeLabel = document.createElement('span');
resumeLabel.textContent = text('简历 / RESUME', 'RESUME');
const resumeAction = document.createElement('b');
resumeAction.textContent = content.profile.resume ? text('下载 PDF', 'Download PDF') : text('PDF 待提供', 'PDF pending');
resume.append(resumeLabel, resumeAction);
document.querySelector('[data-resume]').append(resume);
const keywordGroup = document.querySelector('.ticker-group');
content.keywords.forEach((keyword) => {
  keywordGroup.append(document.createTextNode(keyword));
  const dot = document.createElement('span');
  dot.textContent = '•';
  keywordGroup.append(dot);
});

const gallery = createGallery();
const ppt = createPptViewer({ language: content.language });
renderSections({ content, gallery, ppt });
mountSite({ content });
