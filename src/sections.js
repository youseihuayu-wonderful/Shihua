import './sections.css';

const SVG_NS = 'http://www.w3.org/2000/svg';

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function svgElement(tag, attributes) {
  const node = document.createElementNS(SVG_NS, tag);
  Object.entries(attributes).forEach(([name, value]) => node.setAttribute(name, value));
  return node;
}

function link(label, href, className, contact = false) {
  if (typeof href !== 'string' || /[\r\n]/.test(href)) return null;
  let url;
  try {
    url = new URL(href);
  } catch {
    return null;
  }
  const web = url.protocol === 'https:' && Boolean(url.hostname);
  const email = contact && url.protocol === 'mailto:' && /^[^\s@?]+@[^\s@?]+\.[^\s@?]+$/.test(href.slice(7));
  const phone = contact && url.protocol === 'tel:' && /^\+?[\d(). -]+$/.test(href.slice(4)) && /\d/.test(href.slice(4));
  if (!web && !email && !phone) return null;
  const node = element('a', className, label);
  node.href = url.href;
  if (web) {
    node.target = '_blank';
    node.rel = 'noopener noreferrer';
  }
  return node;
}

function section(id, className, title) {
  const node = element('section', `focused-section ${className}`);
  node.id = id;
  node.setAttribute('aria-labelledby', `${id}-title`);
  const shell = element('div', 'section-shell');
  const heading = element('div', 'section-heading focused-heading');
  const h2 = element('h2', '', title);
  h2.id = `${id}-title`;
  heading.append(h2);
  shell.append(heading);
  node.append(shell);
  return { node, shell, heading };
}

function projectHeader(project) {
  const header = element('header', 'case-header');
  const meta = element('div', 'case-meta');
  meta.append(element('p', '', project.domain), element('p', '', project.period));
  header.append(meta, element('h3', '', project.title));
  return header;
}

function list(items, className) {
  const node = element('ul', className);
  items.forEach((item) => node.append(element('li', '', item)));
  return node;
}

function expertsDiagram(diagram, text) {
  const figure = element('figure', 'method-figure expert-method');
  figure.dataset.animate = '';
  figure.setAttribute('aria-label', text('专家模型实验设计', 'Expert-model experimental design'));
  figure.append(list(diagram.models, 'method-models'));
  const pool = element('div', 'expert-pool');
  const dots = element('div', 'expert-dots');
  dots.setAttribute('aria-hidden', 'true');
  for (let index = 0; index < diagram.count; index += 1) {
    const dot = element('span');
    dot.style.setProperty('--expert-index', index);
    dots.append(dot);
  }
  pool.append(dots, element('p', '', text(`${diagram.count} 个专家`, `${diagram.count} experts`)));
  figure.append(pool, list(diagram.objectives, 'method-objectives'), list(diagram.datasets, 'method-datasets'));
  const caption = element('figcaption', 'method-evaluation');
  caption.append(element('p', '', diagram.evaluation), element('p', 'method-tradeoff', diagram.tradeoff));
  figure.append(caption);
  return figure;
}

function stateDiagram(diagram, text) {
  const figure = element('figure', 'method-figure state-method');
  figure.dataset.animate = '';
  figure.setAttribute('aria-label', text('实验因素与观测结果', 'Experimental factors and observed outcomes'));
  const inputs = list(diagram.inputs, 'state-factors');
  const center = element('div', 'state-center');
  const stateMark = element('span', 'state-mark');
  stateMark.setAttribute('aria-hidden', 'true');
  for (let index = 0; index < 3; index += 1) stateMark.append(element('i'));
  center.append(stateMark, element('strong', '', diagram.center));
  const outputs = list(diagram.outputs, 'state-outcomes');
  figure.append(inputs, center, outputs);
  return figure;
}

export function renderSections({ content }) {
  const root = document.getElementById('sections-root');
  if (!root) throw new Error('Missing #sections-root');
  const text = (zh, en) => content.language === 'en' ? en : zh;

  const projects = section('projects', 'focused-projects', text('工程项目', 'Selected work'));
  const cases = element('div', 'focused-cases');
  const retrieval = content.projects.retrieval;
  const groundline = element('article', 'groundline-case reveal');
  groundline.append(projectHeader(retrieval));
  const workflow = element('ol', 'groundline-workflow');
  workflow.dataset.animate = '';
  workflow.setAttribute('aria-label', text('检索、校验与决策流程', 'Retrieval, verification and decision workflow'));
  retrieval.stages.forEach((stage, index) => {
    const item = element('li', 'workflow-stage');
    const marker = element('span', 'workflow-marker', String(index + 1).padStart(2, '0'));
    marker.setAttribute('aria-hidden', 'true');
    const copy = element('div');
    copy.append(element('h4', '', stage.title), element('p', '', stage.detail));
    item.append(marker, copy);
    workflow.append(item);
  });
  const delivery = element('footer', 'groundline-delivery');
  const validation = element('p', 'case-validation');
  validation.append(element('strong', '', retrieval.validation.value), element('span', '', retrieval.validation.label));
  delivery.append(validation, element('p', 'case-delivery', retrieval.delivery));
  groundline.append(workflow, delivery);

  const segmentation = content.projects.segmentation;
  const oncoseg = element('article', 'oncoseg-case reveal');
  oncoseg.append(projectHeader(segmentation));
  const gauge = element('figure', 'dice-gauge');
  gauge.dataset.animate = '';
  const svg = svgElement('svg', { viewBox: '0 0 240 240', 'aria-hidden': 'true', focusable: 'false' });
  const ring = { cx: 120, cy: 120, r: 100, pathLength: 1 };
  svg.append(svgElement('circle', { ...ring, class: 'dice-track' }));
  const score = svgElement('circle', { ...ring, class: 'dice-score' });
  score.style.setProperty('--dice-value', segmentation.score.value);
  svg.append(score);
  const scoreCaption = element('figcaption', 'dice-caption');
  scoreCaption.append(element('strong', '', segmentation.score.value.toFixed(3)), element('span', '', segmentation.score.label));
  gauge.append(svg, scoreCaption, element('p', 'dice-scale', text('量表 0–1', 'Scale 0–1')));
  oncoseg.append(gauge, element('p', 'segmentation-model', segmentation.model));
  const metrics = element('dl', 'segmentation-metrics');
  segmentation.metrics.forEach((metric) => {
    const item = element('div');
    item.append(element('dt', '', metric.label), element('dd', '', metric.value));
    metrics.append(item);
  });
  oncoseg.append(metrics, list(segmentation.methods, 'segmentation-methods'));
  cases.append(groundline, oncoseg);
  projects.shell.append(cases);

  const experience = section('experience', 'focused-experience', text('工作经历', 'Experience'));
  const roles = element('ol', 'focused-roles');
  content.experience.forEach((role) => {
    const item = element('li');
    const article = element('article', 'focused-role reveal');
    const meta = element('div', 'role-meta');
    meta.append(element('p', 'role-period', role.period));
    if (role.affiliation) meta.append(element('p', 'role-affiliation', role.affiliation));
    const copy = element('div', 'role-copy');
    copy.append(element('h3', '', role.company), element('p', 'role-title', role.title), list(role.highlights, 'role-highlights'));
    if (role.tests?.length) {
      const tests = element('figure', 'test-volume');
      tests.dataset.animate = '';
      tests.append(element('figcaption', '', text('测试通过', 'Tests passing')));
      const bar = element('div', 'test-volume-bar');
      bar.setAttribute('aria-hidden', 'true');
      const counts = element('dl', 'test-volume-counts');
      const total = role.tests.reduce((sum, test) => sum + test.value, 0);
      role.tests.forEach((test, index) => {
        const segment = element('span', `test-segment test-segment-${index + 1}`);
        segment.style.setProperty('--test-share', `${test.value / total * 100}%`);
        bar.append(segment);
        const count = element('div');
        count.append(element('dt', '', test.label), element('dd', '', test.value));
        counts.append(count);
      });
      tests.append(bar, counts);
      copy.append(tests);
    }
    article.append(meta, copy);
    item.append(article);
    roles.append(item);
  });
  experience.shell.append(roles);

  const research = section('research', 'focused-research', text('研究', 'Research'));
  research.heading.append(element('p', 'preprint-marker', text('预印本', 'Preprints')));
  const papers = element('div', 'focused-papers');
  content.research.forEach((paper) => {
    const article = element('article', 'focused-paper reveal');
    article.append(paper.diagram.kind === 'experts' ? expertsDiagram(paper.diagram, text) : stateDiagram(paper.diagram, text));
    const citation = element('div', 'paper-citation');
    const title = element('h3');
    const paperLink = link(paper.title, paper.href, 'paper-link');
    title.append(paperLink || document.createTextNode(paper.title));
    citation.append(title, element('p', 'paper-authors', paper.authors), element('p', 'paper-record', `${paper.identifier} · ${paper.period}`));
    article.append(citation);
    papers.append(article);
  });
  research.shell.append(papers);

  const education = section('education', 'focused-education', text('教育与荣誉', 'Education & honors'));
  const schools = element('div', 'focused-schools');
  schools.id = 'awards-honors';
  content.education.forEach((school) => {
    const article = element('article', 'focused-school reveal');
    article.append(element('p', 'school-period', school.period), element('h3', '', school.institution), element('p', 'school-degree', school.degree));
    const honor = element('div', 'school-honor');
    const mark = element('span', 'honor-mark', '✦');
    mark.setAttribute('aria-hidden', 'true');
    const copy = element('div');
    copy.append(element('strong', '', school.honor.title));
    if (school.honor.detail) copy.append(element('span', '', school.honor.detail));
    honor.append(mark, copy);
    article.append(honor);
    schools.append(article);
  });
  education.shell.append(schools);

  const skills = section('skills', 'focused-toolbox', text('工具箱', 'Toolbox'));
  const toolbox = element('div', 'toolbox-inventory');
  content.toolbox.forEach((group) => {
    const row = element('div', 'toolbox-group reveal');
    row.append(element('h3', '', group.label), list(group.items, 'toolbox-items'));
    toolbox.append(row);
  });
  skills.shell.append(toolbox);

  const contact = section('contact', 'focused-contact', content.contact.heading);
  const email = link(content.contact.email, `mailto:${content.contact.email}`, 'focused-email', true);
  if (email) contact.shell.append(email);
  const contacts = element('ul', 'focused-contact-links');
  content.contact.links.forEach((item) => {
    const anchor = link(item.label, item.href, '', true);
    if (!anchor) return;
    const entry = element('li');
    const arrow = element('span', 'contact-arrow', '↗');
    arrow.setAttribute('aria-hidden', 'true');
    anchor.append(arrow);
    entry.append(anchor);
    contacts.append(entry);
  });
  contact.shell.append(contacts);

  root.replaceChildren(projects.node, experience.node, research.node, education.node, skills.node, contact.node);
}
