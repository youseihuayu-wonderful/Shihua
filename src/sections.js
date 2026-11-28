import './sections.css';

const SVG_NS = 'http://www.w3.org/2000/svg';

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function button(className, label) {
  const node = element('button', className, label);
  node.type = 'button';
  return node;
}

function webHref(value, contact = false) {
  if (typeof value !== 'string' || /[\r\n]/.test(value)) return null;
  try {
    const url = new URL(value);
    if (['http:', 'https:'].includes(url.protocol) && url.hostname) return url.href;
    if (contact && url.protocol === 'mailto:' && /^[^\s@?]+@[^\s@?]+\.[^\s@?]+(?:\?.*)?$/.test(value.slice(7))) return url.href;
    if (contact && url.protocol === 'tel:' && /^\+?[\d(). -]+$/.test(value.slice(4)) && /\d/.test(value.slice(4))) return url.href;
  } catch {
    return null;
  }
  return null;
}

function action(label, href, className, contact = false) {
  const safeHref = webHref(href, contact);
  const node = safeHref ? element('a', className, label) : button(className, label);
  if (safeHref) {
    node.href = safeHref;
    if (/^https?:/.test(safeHref)) {
      node.target = '_blank';
      node.rel = 'noopener noreferrer';
    }
  } else {
    node.dataset.openMaterials = '';
  }
  return node;
}

function icon(kind = 'projects') {
  const paths = {
    projects: 'M4 17.5 9.2 12l3 2.6L20 6.5M15.5 6.5H20V11',
    experience: 'M5 19V8.5l7-4 7 4V19M3 19h18M8 12h8M8 15h8M10 8h4',
    education: 'M4 5.5c3.5-1.4 6.1-.8 8 1.1 1.9-1.9 4.5-2.5 8-1.1v13c-3.2-1.2-5.8-.7-8 1.1-2.2-1.8-4.8-2.3-8-1.1ZM12 6.6v13',
    awards: 'M8 5h8v5a4 4 0 0 1-8 0ZM8 7H4v2a4 4 0 0 0 4 4M16 7h4v2a4 4 0 0 1-4 4M12 14v5M8 20h8',
    skills: 'M4 5h16v12H4ZM8 21l4-4 4 4M8 9h8M8 13h5',
    contact: 'M4 5h16v14H4ZM4 6l8 7 8-7',
    connect: 'M7 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM21 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM21 19a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM6.8 11l10.4-5M6.8 13l10.4 5',
    phone: 'M7 3.8 10 3l1.8 4.3-2.2 1.5c1.1 2.5 3.1 4.5 5.6 5.6l1.5-2.2 4.3 1.8-.8 3c-.3 1.2-1.5 2-2.7 1.8C10.7 17.4 6.6 13.3 5.2 6.5 5 5.3 5.8 4.1 7 3.8Z',
    code: 'M8 7 3 12l5 5M16 7l5 5-5 5M14 4l-4 16',
    location: 'M12 20s6-5.2 6-10.4a6 6 0 1 0-12 0C6 14.8 12 20 12 20ZM14 9.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  };
  const wrap = element('span', 'section-icon');
  wrap.setAttribute('aria-hidden', 'true');
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', paths[kind] || paths.projects);
  svg.append(path);
  wrap.append(svg);
  return wrap;
}

function eyebrow(label, kind) {
  const node = element('p', 'eyebrow section-eyebrow');
  node.append(icon(kind), document.createTextNode(label));
  return node;
}

function heading(title, label, kind, summary, light = false) {
  const node = element('div', `section-heading reveal${light ? ' light' : ''}`);
  const h2 = element('h2');
  const split = Math.max(0, title.length - 2);
  h2.append(document.createTextNode(title.slice(0, split)), element('span', 'accent-char', title.slice(split, split + 1)), document.createTextNode(title.slice(split + 1)));
  node.append(eyebrow(label, kind), h2);
  if (summary) node.append(typeof summary === 'string' ? element('p', '', summary) : summary);
  return node;
}

function image(item, english, draft) {
  const node = element('img');
  node.src = item.src;
  node.alt = english && draft && item.src.includes('-slot.svg') ? 'Clearly labelled material slot; not a personal achievement' : item.alt || item.caption || '';
  node.loading = 'lazy';
  node.decoding = 'async';
  return node;
}

export function renderSections({ content, gallery, ppt }) {
  const root = document.getElementById('sections-root');
  if (!root) throw new Error('Missing #sections-root');
  const en = content.language === 'en';
  const text = (zh, english) => en ? english : zh;
  const draft = Boolean(content.draft);
  const slotLabel = (item, fallback) => en && draft && item.src?.includes('-slot.svg') ? fallback : item.caption || item.alt || fallback;
  const galleryItems = (items) => items.map((item, index) => ({
    src: item.src,
    alt: en && draft && item.src?.includes('-slot.svg') ? `Material slot ${index + 1}; not personal evidence` : item.alt || '',
    caption: slotLabel(item, `Material slot ${String(index + 1).padStart(2, '0')}`),
  }));
  const galleryButton = (className, title, items, index = 0) => {
    const node = button(className);
    node.setAttribute('aria-label', text(`查看 ${title}`, `View ${title}`));
    node.addEventListener('click', () => gallery.open({ title, items: galleryItems(items), index, opener: node }));
    return node;
  };
  const section = (id, className) => {
    const node = element('section', className);
    node.id = id;
    return node;
  };
  const tags = (values) => {
    const node = element('div', 'tag-row');
    values?.forEach((value) => node.append(element('span', '', value)));
    return node;
  };
  const meta = (project, number) => {
    const node = element('div', 'project-meta');
    node.append(element('span', 'project-type-label', project.type));
    if (project.status) node.append(element('span', 'status-chip', project.status));
    if (number || project.period) node.append(element('span', '', number || project.period));
    return node;
  };
  const ambient = (className, source, poster) => {
    const video = element('video', className);
    video.dataset.backgroundVideo = '';
    if (source) video.dataset.src = source;
    if (poster) video.poster = poster;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = 'none';
    video.tabIndex = -1;
    video.setAttribute('aria-hidden', 'true');
    return video;
  };
  const videoNote = (description = text('合成氛围影像 / 资料位，非个人实拍', 'Synthetic ambient / placeholder, not personal footage')) => {
    const note = element('p', 'ambient-note');
    const status = element('span', 'ambient-status', text('静态预览', 'Poster preview'));
    status.dataset.videoStatus = '';
    status.setAttribute('role', 'status');
    note.append(status);
    if (draft) note.append(document.createTextNode(` · ${description}`));
    return note;
  };

  const projects = section('projects', 'section-shell content-section');
  projects.append(heading(text('工程项目', 'Selected projects'), 'SELECTED WORK / 01', 'projects', text('这些项目记录了从想法出发，完成搭建、调试与验证的过程。', 'From an initial idea through development, testing and verification.')));
  const [first, second, third] = content.projects;
  const featured = element('article', 'project project-featured reveal');
  const firstCopy = element('div', 'project-copy');
  firstCopy.append(meta(first), element('h3', '', first.title), element('p', '', first.summary));
  if (first.advisor) {
    const advisor = element('p', 'project-advisor');
    advisor.append(element('span', 'advisor-label', text('指导教师 | ', 'Advisor | ')), action(first.advisor.name || first.advisor.label, first.advisor.href, 'advisor-link'));
    firstCopy.append(advisor);
  }
  const detail = element('div', 'project-detail-grid');
  const points = element('ul', 'project-points');
  first.points?.forEach((point) => points.append(element('li', '', point)));
  detail.append(points);
  if (first.photo) {
    const photo = galleryButton('project-drone-photo', first.title, [first.photo]);
    photo.append(image(first.photo, en, draft), element('span', '', draft ? text('实拍资料位 / 01', 'PHOTO SLOT / 01') : text('实拍 / 01', 'PHOTO / 01')));
    detail.append(photo);
  }
  firstCopy.append(detail, tags(first.tags));
  const map = element('div', 'system-map');
  map.setAttribute('aria-label', text('项目系统链路图', 'Project system diagram'));
  first.pipeline?.forEach((item, index) => {
    if (index) {
      const connector = element('div', 'map-link');
      connector.setAttribute('aria-hidden', 'true');
      connector.append(element('span'));
      map.append(connector);
    }
    const node = element('div', 'map-node');
    node.append(element('small', '', item.label), element('strong', '', item.name), element('i', '', item.detail));
    map.append(node);
  });
  featured.append(element('div', 'project-index', first.number), firstCopy, map);
  const projectGrid = element('div', 'project-grid');
  const mediaProject = element('article', 'project project-media reveal');
  const frame = element('div', 'media-frame');
  if (second.video) {
    const video = element('video');
    video.controls = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.src = second.video;
    if (second.poster) video.poster = second.poster;
    frame.append(video, element('span', 'media-label', text('项目演示 / VIDEO', 'PROJECT VIDEO / DEMO')));
  } else {
    const photo = { src: second.poster, alt: text('项目影像资料位，视频与照片待提供', 'Project media slot; your video or photo is pending') };
    const photoButton = galleryButton('media-photo-slot', text('项目影像资料位', 'Project media slot'), [photo]);
    photoButton.append(image(photo, en, draft), element('span', 'media-label', text('照片资料位 · 点击查看', 'PHOTO SLOT · OPEN IMAGE')));
    frame.append(photoButton);
  }
  const secondCopy = element('div', 'project-copy compact');
  const strokes = element('span', 'balance-stroke-fill');
  strokes.setAttribute('aria-hidden', 'true');
  secondCopy.append(meta(second, second.number), element('h3', '', second.title), element('p', '', second.summary), tags(second.tags), strokes);
  mediaProject.append(frame, secondCopy);
  const codeProject = element('article', 'project project-code reveal');
  codeProject.dataset.delay = '100';
  const loop = element('div', 'loop-visual');
  const loopLabel = element('div', 'loop-label');
  loopLabel.append(element('span', '', 'ILLUSTRATIVE RESPONSE'), element('b', '', third.reference || text('示意', 'ILLUSTRATION')));
  const plot = document.createElementNS(SVG_NS, 'svg');
  plot.setAttribute('viewBox', '0 0 520 220');
  plot.setAttribute('role', 'img');
  plot.setAttribute('aria-label', text('装饰响应曲线示意，非实测数据', 'Illustrative response curve, not experimental data'));
  [['loop-grid', 'M0 44H520M0 88H520M0 132H520M0 176H520M104 0V220M208 0V220M312 0V220M416 0V220'], ['loop-target', 'M0 156H84V62H520'], ['loop-response', 'M0 156H84C100 156 100 32 129 38S157 84 183 67S215 53 244 61S280 65 313 62S360 61 520 62']].forEach(([className, d]) => {
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('class', className);
    path.setAttribute('d', d);
    plot.append(path);
  });
  const legend = element('div', 'loop-legend');
  [text('目标 · 示意', 'Target · illustration'), text('响应 · 示意', 'Response · illustration')].forEach((label, index) => {
    const item = element('span');
    item.append(element('i', index ? 'response-dot' : 'target-dot'), document.createTextNode(label));
    legend.append(item);
  });
  loop.append(loopLabel, plot, legend);
  const thirdCopy = element('div', 'project-copy compact');
  const evidence = element('div', 'motor-evidence');
  evidence.style.setProperty('--evidence-count', String(third.evidence.length));
  evidence.setAttribute('role', 'group');
  evidence.setAttribute('aria-label', text('机械臂仿真截图', 'Robotic-arm simulation screenshots'));
  evidence.append(element('span', 'motor-evidence-label', text('仿真截图', 'FIGURES')));
  third.evidence?.forEach((item, index) => {
    const thumb = galleryButton('motor-evidence-thumb', third.title, third.evidence, index);
    thumb.setAttribute('aria-label', text('查看截图：', 'View screenshot: ') + item.caption);
    thumb.append(image(item, en, draft), element('span', '', String(index + 1).padStart(2, '0')));
    evidence.append(thumb);
  });
  thirdCopy.append(meta(third, third.number), element('h3', '', third.title), element('p', '', third.summary), tags(third.tags), evidence);
  codeProject.append(loop, thirdCopy);
  projectGrid.append(mediaProject, codeProject);
  projects.append(featured, projectGrid);

  const experience = section('experience', 'experience-section');
  const experienceShell = element('div', 'section-shell');
  const work = content.experience;
  const summary = element('p', 'experience-summary');
  summary.append(element('span', 'experience-chip', work.type), element('span', 'experience-company', work.company));
  if (work.period) summary.append(element('span', 'experience-date', ` · ${work.period}`));
  experienceShell.append(heading(text('工作与实习', 'Experience'), 'EXPERIENCE / 02', 'experience', summary, true));
  const experienceLayout = element('div', 'experience-layout');
  const experiencePhotos = element('div', 'experience-gallery reveal');
  work.photos?.forEach((item, index) => {
    const figure = element('figure', index ? 'gallery-detail' : 'gallery-main');
    const photo = item.href
      ? action('', new URL(item.href, document.baseURI).href, 'experience-photo')
      : galleryButton('experience-photo', text('工作影像资料', 'Work image materials'), work.photos, index);
    if (item.href) photo.setAttribute('aria-label', text('在新标签页查看精选作品集', 'Open selected portfolio in a new tab'));
    photo.append(image(item, en, draft));
    figure.append(photo, element('figcaption', '', slotLabel(item, `Work photo slot ${index + 1}`)));
    experiencePhotos.append(figure);
  });
  const experienceCopy = element('div', 'experience-copy reveal');
  experienceCopy.dataset.delay = '120';
  experienceCopy.append(element('h3', '', work.title), element('p', '', work.description));
  if (work.portfolio) {
    const portfolioActions = element('div', 'experience-portfolio-actions');
    const previewLink = action(work.portfolio.label, new URL(work.portfolio.preview, document.baseURI).href, 'experience-portfolio-link');
    previewLink.setAttribute('aria-label', text('在新标签页查看精选作品集', 'View selected portfolio in a new tab'));
    const pdfLink = action(text('下载 PDF', 'Download PDF'), new URL(work.portfolio.pdf, document.baseURI).href, 'experience-portfolio-link secondary');
    pdfLink.download = 'Shihua_Yu_Selected_Portfolio.pdf';
    portfolioActions.append(previewLink, pdfLink);
    experienceCopy.append(portfolioActions);
  }
  const responsibilities = element('div', 'experience-list');
  work.points?.forEach((point, index) => {
    const row = element('div');
    row.tabIndex = 0;
    row.append(element('b', '', String(index + 1).padStart(2, '0')), element('span', '', point));
    responsibilities.append(row);
  });
  experienceCopy.append(responsibilities);
  experienceLayout.append(experiencePhotos, experienceCopy);
  experienceShell.append(experienceLayout);
  if (work.additionalRoles?.length) {
    const chronology = element('ol', 'experience-chronology');
    chronology.setAttribute('aria-label', text('其他工作与实习经历', 'Additional work and internships'));
    work.additionalRoles.forEach((role) => {
      const entry = element('li');
      const card = element('article', 'experience-role');
      const details = element('div', 'experience-role-meta');
      details.append(element('p', '', role.type), element('p', '', role.period));
      if (role.location) details.append(element('p', '', role.location));
      const copy = element('div', 'experience-role-copy');
      copy.append(element('p', 'experience-role-company', role.company), element('h3', '', role.title));
      const points = element('ul');
      role.points.forEach((point) => points.append(element('li', '', point)));
      copy.append(points);
      card.append(details, copy);
      entry.append(card);
      chronology.append(entry);
    });
    experienceShell.append(chronology);
  }
  experience.append(experienceShell);

  const education = section('education', 'section-shell content-section education-section');
  education.append(heading(text('教育与能力', 'Education & capabilities'), 'EDUCATION / 03', 'education'));
  const schools = element('div', 'education-grid');
  content.education.forEach((school, index) => {
    const primary = index === 0;
    const card = element('article', `school-card reveal ${primary ? 'school-primary' : 'school-undergrad'}`);
    if (primary) {
      card.dataset.videoStage = '';
      card.append(ambient('education-video', school.backgroundVideo, school.poster));
    }
    const brand = element('div', primary ? 'school-brand' : 'secondary-school-brand');
    brand.append(image({ src: school.logo, alt: text('院校标识', 'Institution mark') }, en, draft));
    const name = element('div', 'school-name-row');
    const schoolName = element('p', 'school-name');
    schoolName.append(document.createTextNode(school.institution));
    if (school.institutionEnglish && !en) schoolName.append(element('span', '', school.institutionEnglish));
    name.append(schoolName);
    if (school.website) name.append(action(text('院校官网', 'Institution website'), school.website, 'school-website'));
    card.append(brand, name);
    if (school.ranks?.length) {
      const ranks = element('div', 'school-ranks');
      school.ranks.forEach((rank) => ranks.append(element('span', '', rank)));
      card.append(ranks);
    }
    const degree = element('h3', '', school.degree);
    if (school.degreeEnglish && !en) degree.append(element('small', '', school.degreeEnglish));
    card.append(degree);
    if (school.focus) card.append(element('p', 'degree-focus', school.focus));
    const schoolRow = element('div', 'school-row');
    schoolRow.append(element('span', '', [school.period, school.location].filter(Boolean).join(' · ')));
    if (primary) {
      const gpa = element('strong', 'gpa-mark', `GPA ${school.gpa || '—'}`);
      let transcript;
      const transcriptLabel = text('成绩单 / TRANSCRIPT', 'TRANSCRIPT');
      if (Array.isArray(school.transcript) && school.transcript.length) {
        transcript = galleryButton('transcript-link', transcriptLabel, school.transcript);
        transcript.textContent = transcriptLabel;
      } else if (typeof school.transcript === 'string' && /\.(png|jpe?g|webp|svg)(?:[?#]|$)/i.test(school.transcript)) {
        transcript = galleryButton('transcript-link', transcriptLabel, [{ src: school.transcript, alt: transcriptLabel }]);
        transcript.textContent = transcriptLabel;
      } else {
        transcript = action(school.transcript ? transcriptLabel : text('成绩单资料待补充', 'Transcript materials pending'), school.transcript, 'transcript-link');
      }
      gpa.append(transcript);
      schoolRow.append(gpa);
    }
    card.append(schoolRow);
    if (school.courses?.length || school.currentCourse) {
      const courses = element('div', 'course-list');
      school.courses.forEach((course) => courses.append(element('span', '', course)));
      if (school.currentCourse) {
        const current = element('span', 'course-current', school.currentCourse);
        current.append(element('i', '', text('正在修读', 'CURRENT')));
        courses.append(current);
      }
      card.append(courses);
    }
    if (school.note) card.append(element('p', 'school-note', school.note));
    if (school.roles?.length) {
      const roles = element('div', 'undergrad-roles');
      school.roles.forEach((role) => roles.append(element('span', '', role)));
      card.append(roles);
    }
    if (school.facts?.length) {
      const facts = element('div', 'undergrad-proof');
      school.facts.forEach((fact) => {
        const item = element('div');
        item.append(element('strong', '', fact.value), element('span', '', fact.label));
        facts.append(item);
      });
      card.append(facts);
    }
    if (school.engagement) {
      const engagement = element('div', 'engagement-line');
      engagement.append(element('b', '', text('社会参与', 'PARTICIPATION')), element('span', '', school.engagement));
      card.append(engagement);
    }
    if (primary) card.append(videoNote(text('校园背景视频，非个人实拍', 'Campus background video, not personal footage')));
    schools.append(card);
  });
  education.append(schools);
  if (content.skills.technicalGroups?.length) {
    const technical = element('section', 'technical-skills');
    const title = element('h3', '', text('技术能力', 'Technical skills'));
    title.id = 'technical-skills-title';
    technical.setAttribute('aria-labelledby', title.id);
    const grid = element('div', 'technical-grid');
    content.skills.technicalGroups.forEach((group) => {
      const card = element('article', 'technical-card');
      card.append(element('h4', '', en ? group.english : group.label));
      const items = element('ul');
      group.items.forEach((item) => items.append(element('li', '', item)));
      card.append(items);
      grid.append(card);
    });
    technical.append(title, grid);
    education.append(technical);
  }
  const coursework = content.coursework;
  const coursePanel = element('section', 'coursework-panel reveal');
  coursePanel.setAttribute('aria-labelledby', 'coursework-title');
  const courseHeading = element('div', 'coursework-heading');
  const courseTitle = element('h3', '', coursework.title);
  courseTitle.id = 'coursework-title';
  const courseTitleGroup = element('div');
  courseTitleGroup.append(courseTitle, element('p', 'coursework-course', coursework.course));
  courseHeading.append(eyebrow('RESEARCH / EVALUATION METHODS', 'projects'), courseTitleGroup, element('p', 'coursework-lede', coursework.description));
  const concepts = element('div', 'coursework-concepts');
  coursework.concepts.forEach((concept) => {
    const item = element('span', 'coursework-concept');
    item.append(icon('projects'), element('b', '', concept));
    concepts.append(item);
  });
  const courseImages = [...coursework.results, coursework.support].filter(Boolean);
  const results = element('div', 'coursework-grid');
  coursework.results.forEach((result, index) => {
    const card = galleryButton('coursework-card', coursework.title, courseImages, index);
    const figure = element('span', 'coursework-figure');
    figure.append(image(result, en, draft));
    card.append(figure, element('span', 'coursework-kicker', result.kicker), element('strong', '', result.title), element('small', '', result.description));
    results.append(card);
  });
  coursePanel.append(courseHeading, concepts, results);
  if (coursework.support) {
    const result = coursework.support;
    const support = galleryButton('coursework-support', coursework.title, courseImages, coursework.results.length);
    const thumb = element('span', 'coursework-support-thumb');
    thumb.append(image(result, en, draft));
    const copy = element('span');
    copy.append(element('b', '', result.kicker), element('strong', '', result.title), element('small', '', result.description));
    support.append(thumb, copy, element('span', 'coursework-support-arrow', '↗'));
    coursePanel.append(support);
  }
  coursePanel.append(element('p', 'coursework-source-note', coursework.source));
  education.append(coursePanel);

  const awards = section('awards', 'section-shell content-section awards-section');
  const awardsSummary = element('div', 'awards-summary');
  awardsSummary.append(element('span', 'leadership-marker', text('研究预印本', 'RESEARCH PREPRINTS')), element('p', '', text('研究手稿与实验方法；以下预印本不代表已获同行评审或录用。', 'Research manuscripts and experimental methods. These preprints do not imply peer review or acceptance.')));
  awards.append(heading(text('研究与荣誉', 'Research & honors'), 'RESEARCH / 04', 'awards', awardsSummary));
  if (content.research?.length) {
    const research = element('div', 'research-grid');
    content.research.forEach((paper) => {
      const card = element('article', 'research-card');
      card.append(element('p', 'research-meta', `${paper.identifier} · ${paper.period}`));
      const title = element('h3');
      title.append(action(paper.title, paper.href, 'research-link'));
      card.append(title, element('p', 'research-authors', paper.authors), element('p', '', paper.summary));
      const points = element('ul');
      paper.points.forEach((point) => points.append(element('li', '', point)));
      card.append(points);
      research.append(card);
    });
    awards.append(research);
  }
  const awardGrid = element('div', 'award-showcase');
  content.awards?.forEach((award) => {
    const hasImages = Boolean(award.images?.length);
    const card = hasImages ? galleryButton('award-card reveal', award.title, award.images) : element('article', 'award-card award-card-text reveal');
    if (hasImages) {
      const certificate = element('span', 'certificate-frame');
      certificate.append(image(award.images[0], en, draft));
      card.append(certificate);
    }
    card.append(element('span', 'award-level', award.level), element('h4', '', award.title), element('p', '', award.description));
    awardGrid.append(card);
  });
  const honors = element('div', 'honor-strip');
  content.honors?.forEach((honor) => {
    const item = element('div');
    item.append(element('strong', '', honor.value), element('span', '', honor.label));
    honors.append(item);
  });
  if (content.awards?.length) {
    const panel = section('awards-honors', 'awards-panel');
    const title = element('h3', 'awards-subheading', text('荣誉与奖励', 'Awards & Honors'));
    title.id = 'awards-honors-title';
    panel.setAttribute('aria-labelledby', title.id);
    awardGrid.style.setProperty('--award-columns', String(Math.min(content.awards.length, 4)));
    panel.append(title, awardGrid);
    awards.append(panel);
  }
  if (content.honors?.length) awards.append(honors);
  if (!content.awards?.length && !content.honors?.length) {
    awards.append(element('p', 'materials-note', text('简历未提供奖项或荣誉资料，因此不展示证书或荣誉记录。', 'No award or honor materials were supplied in the resume; no certificates or recognition records are shown.')));
  }

  const skills = section('skills', 'communication-section');
  const skillsShell = element('div', 'section-shell');
  const communication = element('div', 'communication-grid');
  const communicationTitle = element('div', 'communication-title reveal');
  const skillHeadline = element('h2', '', content.skills.headline[0]);
  skillHeadline.append(element('br'), element('em', '', content.skills.headline[1]));
  communicationTitle.append(eyebrow('BEYOND ENGINEERING / 05', 'skills'), skillHeadline);
  const skillCards = element('div', 'communication-cards reveal');
  content.skills.cards.forEach((skill, index) => {
    const card = element('article', index === 0 ? 'communication-ppt' : '');
    const label = element('span', '', skill.label);
    label.append(element('br'), document.createTextNode(skill.english));
    const description = element('p', '', skill.description);
    if (skill.link) description.append(action(skill.link.label || text('查看作品', 'View work'), skill.link.href, 'skill-credit-link'));
    card.append(label, element('h3', '', skill.title), description);
    if (index === 0) {
      const samples = element('div', 'ppt-samples');
      content.skills.decks.forEach((deck, deckIndex) => {
        const sample = button('ppt-sample ppt-sample-ready');
        sample.setAttribute('aria-label', text(`浏览 ${deck.title}`, `Browse ${deck.title}`));
        sample.append(image({ src: deck.cover, alt: deck.subtitle }, en, deck.draft), element('span', 'ppt-sample-index', `PPT SAMPLE ${String(deckIndex + 1).padStart(2, '0')}`), element('strong', '', deck.title), element('small', '', deck.draft ? text(`${deck.slides.length} 个结构资料位 · 点击浏览`, `${deck.slides.length} structure slots · Browse`) : text(`${deck.slides.length} 页 · 点击浏览`, `${deck.slides.length} slides · Browse`)), element('i', '', '↗'));
        const slides = en && deck.draft ? deck.slides.map((slide, slideIndex) => ({
          ...slide,
          alt: `Slide structure slot ${slideIndex + 1}; not a personal presentation`,
          caption: 'Layout material slot · Personal presentation pending',
        })) : deck.slides;
        sample.addEventListener('click', () => ppt.open({ title: deck.title, slides, opener: sample, draft: deck.draft }));
        samples.append(sample);
      });
      card.append(samples);
    }
    skillCards.append(card);
  });
  communication.append(communicationTitle, skillCards);
  const interests = element('div', 'interest-strip reveal');
  const interestLabel = element('span', 'interest-label', text('兴趣爱好', 'INTERESTS'));
  interestLabel.append(element('br'), element('i', '', text('INTERESTS', 'BEYOND WORK')));
  const interestList = element('div', 'interest-list');
  const photoToggle = button('', 'GOLF');
  photoToggle.setAttribute('aria-expanded', 'false');
  photoToggle.setAttribute('aria-controls', 'photography-gallery');
  interestList.append(photoToggle, action(content.skills.music.label, content.skills.music.href, 'music-link'));
  content.skills.interests.forEach((interest) => interestList.append(element('span', '', interest)));
  const photography = element('div', 'photo-gallery');
  photography.id = 'photography-gallery';
  photography.hidden = true;
  const golfVideo = element('video', 'golf-video');
  golfVideo.controls = true;
  golfVideo.playsInline = true;
  golfVideo.preload = 'metadata';
  golfVideo.poster = content.skills.golfVideo.poster;
  golfVideo.src = content.skills.golfVideo.src;
  golfVideo.setAttribute('aria-label', text('播放高尔夫视频', 'Play golf video'));
  const golfVideoFigure = element('figure');
  golfVideoFigure.append(golfVideo, element('figcaption', '', content.skills.golfVideo.caption));
  photography.append(golfVideoFigure);
  content.skills.photos.forEach((photo, index) => {
    const figure = element('figure', photo.src.includes('-slot.svg') ? '' : 'golf-photo');
    figure.style.animationDelay = `${(index + 1) * 60}ms`;
    const photoButton = galleryButton('photography-button', text('高尔夫', 'Golf'), content.skills.photos, index);
    photoButton.append(image(photo, en, draft));
    figure.append(photoButton, element('figcaption', '', slotLabel(photo, `Golf photo pending ${index + 2}`)));
    photography.append(figure);
  });
  photography.addEventListener('click', (event) => {
    if (event.target.closest('.photography-button')) golfVideo.pause();
  });
  photoToggle.addEventListener('click', () => {
    photography.hidden = !photography.hidden;
    photoToggle.setAttribute('aria-expanded', String(!photography.hidden));
    if (photography.hidden) golfVideo.pause();
  });
  interests.append(interestLabel, interestList, photography);
  skillsShell.append(communication, interests);
  skills.append(skillsShell);

  const contact = section('contact', 'contact-section');
  const stage = element('div', 'contact-video-stage');
  stage.dataset.videoStage = '';
  stage.append(ambient('contact-video', content.contact.video, content.contact.poster));
  const contactShell = element('div', 'section-shell contact-video-content');
  const contactHeading = element('div', 'contact-heading reveal');
  const contactTitle = element('div');
  contactTitle.append(eyebrow("LET’S CONNECT", 'connect'), element('h2', '', content.contact.heading), element('p', 'contact-click-hint', text('点击下方联系', 'Choose a way to connect')));
  const logoRail = element('div', 'contact-logo-rail');
  content.contact.logos.forEach((logo) => {
    const item = element('div', 'contact-logo');
    item.append(image(logo, en, draft));
    logoRail.append(item);
  });
  contactHeading.append(contactTitle, logoRail);
  const methods = element('div', 'contact-links reveal');
  content.contact.methods.forEach((method) => {
    const valid = webHref(method.href, true);
    const item = action('', method.href, 'contact-method', true);
    const label = element('small');
    label.append(icon(method.icon), document.createTextNode(method.label));
    item.append(label, element('strong', '', method.value), element('span', 'contact-action-label', '↗'));
    if (!valid) {
      item.append(element('span', 'contact-materials-label', text('资料待补充 · 查看说明', 'Materials pending · View details')));
      item.setAttribute('aria-label', `${method.label}: ${method.value} — ${text('查看资料说明', 'view material requirements')}`);
    }
    methods.append(item);
  });
  const contactMeta = element('footer', 'contact-meta');
  contactMeta.append(action('LINKEDIN ↗', content.contact.linkedIn, 'contact-social'), element('span', 'contact-signature', `© ${new Date().getFullYear()} ${content.profile.name}`));
  contactShell.append(contactHeading, methods, contactMeta);
  stage.append(contactShell);
  contact.append(stage);
  root.replaceChildren(projects, experience, education, awards, skills, contact);
}
