// 仅填写你确认可以公开的信息；相对资源路径使用 ./assets/ 开头。
const publicEmail = 'youseihuayu@gmail.com';

export const siteContent = {
  language: 'zh',
  draft: true,
  profile: {
    name: '', englishName: '', field: 'YOUR FIELD · YOUR WORK · YOUR STORY',
    headline: ['让想法', '成为现实'],
    introduction: '个人肖像、邮箱与所在地已接入。专业方向、教育与项目内容将根据你提供的真实资料继续完善，不沿用参考站人物的经历。',
    portrait: './assets/portrait-cutout.png',
    portraitAlt: '个人肖像，由用户提供的照片裁切并移除背景',
    schoolLogo: './assets/logo-slot.svg',
    degree: '你的学位 / 专业方向', degreeEnglish: 'YOUR DEGREE · YOUR SPECIALIZATION',
    location: 'Boston, MA', email: publicEmail, resume: '',
    facts: [{ value: '—', label: '学业 / 经历数据' }, { value: '—', label: '代表项目' }, { value: '—', label: '奖项 / 成果' }],
  },
  keywords: ['专业方向', '技术关键词', '研究方法', '项目实践', '工具与方法', '表达与协作', '个人资料待补充'],
  projects: [
    {
      id: 'project-01', number: '01', type: '代表项目', status: '资料待补充', period: '',
      title: '第一项代表项目的标题',
      summary: '这里将呈现一项代表工作的背景、目标与系统方案。请提供真实项目介绍，明确你负责的部分、已完成工作与下一步计划。',
      advisor: null,
      points: ['项目背景与目标待补充', '你的工作范围与关键方法待补充', '实际结果与验证材料待补充'],
      photo: imageSlot('项目实拍资料位'),
      tags: ['技术资料位', '方法资料位', '工具资料位'],
      pipeline: [
        { label: 'INPUT / 输入', name: '问题与输入', detail: '输入、数据或传感器资料待补充' },
        { label: 'PROCESS / 处理', name: '方法与计算', detail: '系统方法与处理过程待补充' },
        { label: 'OUTPUT / 输出', name: '结果与控制', detail: '输出结果与系统接口待补充' },
      ],
    },
    {
      id: 'project-02', number: '02', type: '个人项目', status: '资料待补充', period: '',
      title: '第二项代表项目的标题',
      summary: '这里将呈现另一项实际项目。视频、照片、具体职责与成果将在收到你的资料后替换，不使用参考站人物的项目。',
      video: '', poster: './assets/photo-slot.svg',
      tags: ['技术资料位', '过程资料位', '结果资料位'],
    },
    {
      id: 'project-03', number: '03', type: '课程 / 研究项目', status: '', period: '',
      title: '第三项代表项目的标题',
      summary: '这里将呈现一项课程、研究或实践成果。上方响应曲线仅为装饰示意，不代表你的实测数据。',
      reference: '示意 / DEMO', tags: ['方法资料位', '工具资料位', '结果资料位'],
      evidence: Array.from({ length: 8 }, (_, index) => imageSlot(`结果图资料位 ${String(index + 1).padStart(2, '0')}`)),
    },
  ],
  experience: {
    type: '实习 / 工作经历', company: '机构名称待补充', period: '',
    title: '你的实习或工作内容',
    description: '这里将填写真实机构、时间、职责与贡献。可以先提供一段经历，配合现场照片和可公开的工作材料。',
    photos: [imageSlot('现场工作照片资料位'), imageSlot('系统与细节照片资料位')],
    points: ['第一项具体职责待补充', '第二项具体职责待补充', '第三项具体职责待补充', '第四项具体职责待补充'],
  },
  education: [
    {
      institution: '教育经历 01', institutionEnglish: 'YOUR INSTITUTION',
      logo: './assets/logo-slot.svg', website: '', backgroundVideo: './assets/ambient-loop.mp4', poster: './assets/ambient-poster.svg',
      degree: '你的专业与学位', degreeEnglish: 'YOUR DEGREE / PROGRAM',
      focus: '专业 / 研究方向待补充', period: '就读时间待补充', location: '所在地待补充', gpa: '—',
      transcript: '', ranks: ['院校资料待补充', '学位资料待补充'],
      courses: ['课程资料位 01', '课程资料位 02', '课程资料位 03', '课程资料位 04', '课程资料位 05', '课程资料位 06'],
      currentCourse: '在读课程资料位',
    },
    {
      institution: '教育经历 02', institutionEnglish: 'YOUR INSTITUTION',
      logo: './assets/logo-slot.svg', website: '', degree: '你的专业与学位', degreeEnglish: 'YOUR DEGREE / PROGRAM',
      period: '就读时间待补充', location: '所在地待补充',
      note: '这里将填写第二段教育经历、组织工作与社会参与。无需照搬参考站的学校、专业或荣誉。',
      roles: ['经历资料位 01', '经历资料位 02', '经历资料位 03'],
      facts: [{ value: '—', label: '奖项 / 成果' }, { value: '—', label: '竞赛 / 实践' }, { value: '—', label: '评优 / 荣誉' }, { value: '—', label: '奖学金 / 其他' }],
      engagement: '社会参与、志愿服务或其他经历待补充',
    },
  ],
  coursework: {
    title: '相关课程与方法成果', course: 'COURSE / RESEARCH RESULTS',
    description: '这里将呈现你的课程、算法或方法成果。所有图像目前均为清楚标注的资料位，并非实测结果。',
    concepts: ['方法方向 01', '方法方向 02', '方法方向 03'],
    results: [1, 2, 3].map((number) => ({ ...imageSlot(`课程成果资料位 ${number}`), title: `第 ${number} 项课程或方法成果`, kicker: `RESULT / 0${number}`, description: '结果、方法与说明待提供' })),
    support: { ...imageSlot('补充结果资料位'), title: '补充结果与可视化', kicker: 'SUPPORTING RESULT', description: '原始结果、图表与解释待补充' },
    source: '收到资料后，将说明课程、数据、方法来源与个人贡献。',
  },
  awards: Array.from({ length: 4 }, (_, index) => ({
    title: `荣誉 / 成果名称 ${String(index + 1).padStart(2, '0')}`,
    level: '级别与年份待补充', description: '证书、成果与个人贡献待补充',
    images: [{ src: './assets/certificate-slot.svg', alt: `第 ${index + 1} 项证书资料位`, caption: '证书资料位 · 并非真实奖项' }],
  })),
  honors: [{ value: '—', label: '荣誉资料位 01' }, { value: '—', label: '荣誉资料位 02' }, { value: '—', label: '荣誉资料位 03' }, { value: '—', label: '荣誉资料位 04' }],
  skills: {
    headline: ['表达、协作与创造，', '也是我的一部分。'],
    cards: [
      { label: '视觉设计', english: 'VISUAL', title: '演示设计与汇报', description: '这里将介绍你的演示、设计或表达经历。请提供实际作品与个人负责范围。', link: null },
      { label: '组织领导', english: 'LEADERSHIP', title: '组织与沟通经历', description: '这里将填写你的真实组织经历、角色与具体工作。' },
      { label: '团队协作', english: 'COLLABORATION', title: '协作与实践经历', description: '这里将填写真实的团队协作与实践经历，不沿用参考站的个人履历。' },
    ],
    decks: [
      { id: 'ppt-01', title: '第一组演示作品', subtitle: '作品主题待提供', cover: './assets/slide-slot.svg', draft: true, slides: slideSlots(11) },
      { id: 'ppt-02', title: '第二组演示作品', subtitle: '作品主题待提供', cover: './assets/slide-slot.svg', draft: true, slides: slideSlots(10) },
    ],
    interests: ['兴趣资料位 01', '兴趣资料位 02', '兴趣资料位 03', '兴趣资料位 04'],
    music: { label: '音乐 / 作品', href: '' },
    photos: Array.from({ length: 4 }, (_, index) => imageSlot(`摄影作品资料位 ${index + 1}`)),
  },
  contact: {
    heading: '期待与您交流。',
    video: './assets/ambient-loop.mp4', poster: './assets/ambient-poster.svg',
    logos: [{ src: './assets/logo-slot.svg', alt: '城市 / 机构标识待补充' }, { src: './assets/logo-slot.svg', alt: '院校标识待补充' }, { src: './assets/logo-slot.svg', alt: '院校标识待补充' }],
    methods: [{ label: 'EMAIL / 邮箱', value: publicEmail, href: `mailto:${publicEmail}` }, { label: 'LINK / 主页', value: '公开主页待提供', href: '' }, { label: 'CONTACT / 其他', value: '其他联系方式可选', href: '' }, { label: 'LOCATION / 所在地', value: 'Boston, MA · 美国波士顿', href: 'https://www.google.com/maps/search/?api=1&query=Boston%2C%20MA' }],
    availability: 'BASED IN BOSTON, MA',
  },
};

function imageSlot(label) {
  return { src: './assets/photo-slot.svg', alt: `${label}，并非真实个人材料`, caption: label };
}

function slideSlots(count) {
  return Array.from({ length: count }, (_, index) => ({ src: './assets/slide-slot.svg', alt: `第 ${index + 1} 页结构示意，演示作品待提供`, caption: '版式资料位 · 非个人 PPT 作品' }));
}

export const englishContent = {
  ...siteContent,
  language: 'en',
  profile: {
    ...siteContent.profile,
    name: siteContent.profile.englishName || siteContent.profile.name,
    field: 'YOUR FIELD · YOUR WORK · YOUR STORY',
    headline: ['Turn ideas', 'into reality'],
    introduction: 'Your portrait, email and Boston location are connected. Your field, education and projects will be completed from your own verified materials.',
    degree: 'YOUR DEGREE / SPECIALIZATION', location: 'Boston, MA',
    portraitAlt: 'Personal portrait, cropped and background-removed from the provided photograph',
    facts: [{ value: '—', label: 'Academic / experience data' }, { value: '—', label: 'Selected projects' }, { value: '—', label: 'Awards / achievements' }],
  },
  keywords: ['Your field', 'Technical keywords', 'Research methods', 'Project work', 'Tools and methods', 'Communication', 'Personal materials pending'],
  projects: siteContent.projects.map((project, index) => ({
    ...project, type: ['Selected project', 'Personal project', 'Course / research project'][index],
    status: index === 2 ? '' : 'Materials pending', title: `Selected project ${String(index + 1).padStart(2, '0')}`,
    summary: 'Add the real background, your contribution, methods and verified results. Current images are layout samples, not personal achievements.',
    points: project.points?.map((_, position) => ['Background and objective to be added', 'Your contribution and methods to be added', 'Results and supporting materials to be added'][position]),
    tags: ['Methods pending', 'Tools pending', 'Evidence pending'],
    reference: 'ILLUSTRATION',
    pipeline: project.pipeline?.map((node, position) => ({ ...node, label: ['INPUT', 'PROCESS', 'OUTPUT'][position], name: ['Problem and inputs', 'Methods and computation', 'Results and control'][position], detail: 'Your system details to be added' })),
  })),
  experience: { ...siteContent.experience, type: 'Internship / work', company: 'Organization to be added', title: 'Your work and responsibilities', description: 'Add the actual organization, dates, responsibilities and contribution. Use your own photos and materials that may be shared publicly.', points: ['Responsibility 01 to be added', 'Responsibility 02 to be added', 'Responsibility 03 to be added', 'Responsibility 04 to be added'] },
  education: siteContent.education.map((school, index) => ({
    ...school, institution: `Education ${String(index + 1).padStart(2, '0')}`, degree: 'Your degree and program',
    focus: 'Specialization to be added', period: 'Dates to be added', location: 'Location to be added',
    ranks: school.ranks?.map(() => 'Institution details pending'),
    courses: school.courses?.map((_, i) => `Course ${i + 1} to be added`), currentCourse: 'Current course to be added',
    note: 'Add your actual education, roles and participation. The reference portfolio’s credentials are not used here.',
    roles: school.roles?.map((_, i) => `Role ${i + 1} pending`),
    facts: school.facts?.map((fact, i) => ({ ...fact, label: ['Awards', 'Competitions', 'Recognition', 'Scholarships'][i] })),
    engagement: 'Participation and volunteering to be added',
  })),
  coursework: {
    ...siteContent.coursework, title: 'Course and method results', description: 'Add your course, algorithm or method results. All current figures are clearly marked material slots, not experimental data.',
    concepts: ['Method 01', 'Method 02', 'Method 03'],
    results: siteContent.coursework.results.map((result, index) => ({ ...result, title: `Course result ${index + 1}`, description: 'Methods, results and explanation pending' })),
    support: { ...siteContent.coursework.support, title: 'Supporting results and visualization', description: 'Actual figures and explanation to be added' },
    source: 'Sources and personal contribution will be documented after your materials are provided.',
  },
  awards: siteContent.awards.map((award, index) => ({ ...award, title: `Award / achievement ${index + 1}`, level: 'Level and year pending', description: 'Certificate and contribution to be added' })),
  honors: siteContent.honors.map((honor, index) => ({ ...honor, label: `Recognition ${index + 1} pending` })),
  skills: {
    ...siteContent.skills, headline: ['Expression, teamwork, creativity —', 'also part of who I am.'],
    cards: [{ label: 'VISUAL', english: 'DESIGN', title: 'Presentation design and communication', description: 'Add your actual presentation or design work and describe your role.' }, { label: 'LEADERSHIP', english: 'ORGANIZATION', title: 'Organization and communication', description: 'Add your actual roles, responsibilities and contribution.' }, { label: 'COLLABORATION', english: 'TEAMWORK', title: 'Collaboration and practical work', description: 'Add your actual collaborative experience; no reference-person credentials are reused.' }],
    decks: siteContent.skills.decks.map((deck, index) => ({ ...deck, title: `Presentation sample ${index + 1}`, subtitle: 'Your presentation to be added' })),
    interests: ['Interest 01', 'Interest 02', 'Interest 03', 'Interest 04'], music: { ...siteContent.skills.music, label: 'Music / work' },
  },
  contact: {
    ...siteContent.contact, heading: 'Let’s connect.',
    methods: [{ label: 'EMAIL', value: siteContent.profile.email, href: `mailto:${siteContent.profile.email}` }, { label: 'WEBSITE', value: 'Public profile pending', href: '' }, { label: 'CONTACT', value: 'Optional contact', href: '' }, { label: 'LOCATION', value: 'Boston, MA', href: 'https://www.google.com/maps/search/?api=1&query=Boston%2C%20MA' }],
    availability: 'BASED IN BOSTON, MA',
  },
};
