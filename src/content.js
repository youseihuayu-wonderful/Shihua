// Only resume-backed facts and user-provided personal materials are published.
const publicEmail = 'youseihuayu@gmail.com';
const company = 'pyDataverse (GDCC / Harvard IQSS) / Dataverse.jl';

function imageSlot(label, english = false) {
  return { src: './assets/photo-slot.svg', alt: english ? `${label}; placeholder, not actual personal material` : `${label}；资料位，并非真实个人材料`, caption: label };
}

function slideSlots(count, english = false) {
  return Array.from({ length: count }, (_, index) => ({
    src: './assets/slide-slot.svg',
    alt: english ? `Slide ${index + 1} layout illustration; actual presentation pending` : `第 ${index + 1} 页版式示意；真实演示作品待提供`,
    caption: english ? 'Layout placeholder · not a personal presentation' : '版式资料位 · 非个人 PPT 作品',
  }));
}

const technicalGroups = [
  { label: '编程与数据', english: 'Programming & Data', items: ['Python', 'Julia', 'SQL', 'Go', 'JavaScript/TypeScript', 'pandas', 'NumPy'] },
  { label: '模型与框架', english: 'Models & Frameworks', items: ['PyTorch', 'MONAI', 'scikit-learn', 'Transformers', 'GPT-2', 'Qwen3', 'mixture-of-experts', 'CNNs'] },
  { label: '研究与评估', english: 'Research & Evaluation', items: ['Controlled baselines', 'multi-seed and held-out evaluation', 'distribution shift', 'NLL', 'Dice/HD95', 'uncertainty and failure analysis'] },
  { label: '检索与智能体 AI', english: 'Retrieval & Agentic AI', items: ['LangGraph', 'RAG/GraphRAG', 'hybrid retrieval', 'BM25', 'TF-IDF', 'embeddings', 'graph traversal', 'typed state'] },
  { label: '软件工程', english: 'Software Engineering', items: ['FastAPI', 'Pydantic', 'React', 'REST APIs', 'Docker', 'Git/GitHub', 'pytest', 'GitHub Actions', 'CI/CD'] },
  { label: '语言', english: 'Languages', items: ['English', 'Mandarin Chinese', 'Korean'] },
];

function createContent(english) {
  const text = (zh, en) => english ? en : zh;
  const slot = (zh, en) => imageSlot(text(zh, en), english);
  const methods = [
    { label: text('EMAIL / 邮箱', 'EMAIL'), value: publicEmail, href: `mailto:${publicEmail}` },
    { label: 'LINKEDIN', value: 'linkedin.com/in/shihuy', href: 'https://www.linkedin.com/in/shihuy/' },
    { label: 'GITHUB', value: 'youseihuayu-wonderful', href: 'https://github.com/youseihuayu-wonderful' },
    { label: text('PHONE / 电话', 'PHONE'), value: '+1 (206) 454-0097', href: 'tel:+12064540097' },
    { label: text('LOCATION / 所在地', 'LOCATION'), value: 'Boston, MA', href: 'https://www.google.com/maps/search/?api=1&query=Boston%2C%20MA' },
  ];
  return {
    language: english ? 'en' : 'zh',
    draft: true,
    profile: {
      name: 'shihua Yu', englishName: 'shihua Yu',
      field: 'ARTIFICIAL INTELLIGENCE · RESEARCH · ENGINEERING',
      headline: text(['让想法', '成为现实'], ['Turn ideas', 'into reality']),
      introduction: text('人工智能研究与工程实践者，现于 Northeastern University 攻读人工智能硕士；2023 年毕业于 University of Washington 计算机科学与工程专业。关注可验证的智能体检索系统、模型评估与可靠的数据工具。', 'AI researcher and engineer pursuing an MS in Artificial Intelligence at Northeastern University, with a BS in Computer Science and Engineering from the University of Washington (2023). My work spans verifiable agentic retrieval, model evaluation, and reliable data tooling.'),
      portrait: './assets/portrait-cutout.png',
      portraitAlt: text('用户提供的个人照片，经裁切与背景移除处理', 'Personal portrait cropped and background-removed from the user-provided photograph'),
      schoolLogo: './assets/northeastern-hero.png',
      schoolLogoAlt: text('美国东北大学标识', 'Northeastern University logo'),
      degree: text('人工智能硕士 · 在读', 'MS Artificial Intelligence · In progress'),
      degreeEnglish: 'MS ARTIFICIAL INTELLIGENCE · NORTHEASTERN UNIVERSITY',
      location: 'Boston, MA', email: publicEmail, resume: './assets/Shihua_Yu_Resume.pdf',
      facts: [{ value: '2', label: text('研究预印本', 'Research preprints') }, { value: '2', label: text('精选 AI 项目', 'Selected AI projects') }, { value: '4', label: text('工程与实习经历', 'Engineering / internship roles') }],
    },
    keywords: text(['人工智能', '模型评估', 'RAG / GraphRAG', '智能体系统', '开源工程', '研究协作', '视觉材料待补充'], ['Artificial intelligence', 'Model evaluation', 'RAG / GraphRAG', 'Agentic systems', 'Open-source engineering', 'Research collaboration', 'Visual materials pending']),
    projects: [
      {
        id: 'project-01', number: '01', type: text('精选 AI 项目', 'Selected AI project'), status: text('进行中 · 截图待提供', 'In progress · screenshots pending'), period: text('2026.03 至今', 'Mar. 2026–Present'),
        title: 'Groundline – Governed Multi-Agent RAG & GraphRAG',
        summary: text('以 Python 构建混合检索应用，结合 LangGraph 智能体、Pydantic 类型化状态与来源／引文核验，通过 FastAPI 和交互式 React 演示呈现可治理的决策流程。', 'A Python hybrid-retrieval application combining LangGraph agents, typed Pydantic state, and source/quote verification, exposed through FastAPI and an interactive React demo.'),
        advisor: null,
        points: text(['混合搜索与类型化智能体流程，核验来源及引文。', 'Docker 化部署与文档，配套 pytest 和 GitHub Actions CI。', '使用限定范围的 20 个合成案例验证 accept / reject / escalate 决策；不代表真实世界准确率。'], ['Hybrid search and typed agent workflows with source and quote verification.', 'Dockerized deployment and documentation with pytest and GitHub Actions CI.', 'Validated accept/reject/escalate decisions on a scoped 20-case synthetic suite; not a real-world accuracy claim.']),
        photo: slot('Groundline 界面截图待提供', 'Groundline interface screenshot pending'),
        tags: ['Python', 'LangGraph', 'Pydantic', 'FastAPI', 'React', 'Docker'],
        pipeline: [
          { label: text('INPUT / 输入', 'INPUT'), name: text('问题与混合检索', 'Query & hybrid retrieval'), detail: text('检索相关证据', 'Retrieve relevant evidence') },
          { label: text('PROCESS / 处理', 'PROCESS'), name: text('类型化智能体', 'Typed agents'), detail: text('LangGraph / Pydantic 状态与来源、引文核验', 'LangGraph / Pydantic state and source/quote verification') },
          { label: text('OUTPUT / 输出', 'OUTPUT'), name: 'Accept / Reject / Escalate', detail: text('限定合成案例中的决策验证', 'Decision validation on scoped synthetic cases') },
        ],
      },
      {
        id: 'project-02', number: '02', type: text('精选 AI 项目', 'Selected AI project'), status: text('进行中 · 视频待提供', 'In progress · video pending'), period: text('2026 至今', '2026–Present'),
        title: 'OncoSeg – 3D MRI Tumor Segmentation & Evaluation',
        summary: text('使用 PyTorch / MONAI 训练 Swin Transformer–CNN U-Net 共 50 个 epoch，在 96 个验证案例上取得平均 Dice 0.797；结合 UNet3D 基线、HD95、MC-Dropout 不确定性与失败分析。视频及真实可视化待提供。', 'Trained a PyTorch/MONAI Swin Transformer–CNN U-Net for 50 epochs and evaluated 96 validation cases (mean Dice 0.797), with UNet3D baselines, HD95, MC-Dropout uncertainty, and failure analysis. Actual video and visualizations are pending.'),
        video: '', poster: './assets/photo-slot.svg',
        tags: ['PyTorch', 'MONAI', 'Swin Transformer', 'Dice / HD95', 'MC-Dropout'],
      },
      {
        id: 'project-03', number: '03', type: text('WinGs Robotics 实习项目', 'WinGs Robotics internship project'), status: text('MuJoCo 仿真截图', 'MuJoCo simulation screenshots'), period: text('2023.06–2023.08', 'Jun.–Aug. 2023'),
        title: text('机械臂控制与 React 3D 仿真', 'Robotic-arm controls & React 3D simulation'),
        summary: text('在 WinGs Robotics 开发 Go 机械臂控制与 React 3D 仿真器，整合传感器及执行日志以支持可重复验证。响应曲线仅为装饰示意，并非机器人实测结果。', 'Developed Go-based robotic-arm controls and a React 3D simulator at WinGs Robotics, integrating sensor and execution logs for repeatable validation. The response curve is decorative, not measured robot performance.'),
        reference: text('装饰示意 · 非实测', 'DECORATIVE · NOT MEASURED'), tags: ['Go', 'React', '3D simulation', 'Sensor / execution logs'],
        evidence: [
          { src: './assets/robotics-scene.png', alt: text('MuJoCo 桌面机械臂、物体与打开的抽屉', 'MuJoCo tabletop robot arm, objects and open drawer'), caption: text('场景概览', 'Scene overview') },
          { src: './assets/robotics-bowl-grasp.png', alt: text('MuJoCo 机械臂夹持碗', 'MuJoCo robot arm grasping a bowl'), caption: text('抓碗与保持', 'Bowl grasp and hold') },
          { src: './assets/robotics-bottle-transfer.png', alt: text('MuJoCo 机械臂提起瓶子', 'MuJoCo robot arm lifting a bottle'), caption: text('瓶子转移', 'Bottle transfer') },
          { src: './assets/robotics-drawer-insertion.png', alt: text('MuJoCo 机械臂将杯子放入抽屉', 'MuJoCo robot arm placing a glass inside the drawer'), caption: text('杯子入抽屉', 'Glass drawer insertion') },
        ],
      },
    ],
    experience: {
      type: text('工作与实习', 'Experience'), company, period: text('2026.07 至今', 'Jul. 2026–Present'),
      title: 'Software Engineer – Data & ML Systems',
      description: text('在 pyDataverse 与 Dataverse.jl 开源项目中完善数据工具、API 兼容性与测试基础设施。', 'Contributed data tooling, API compatibility fixes, and test infrastructure to the pyDataverse and Dataverse.jl open-source projects.'),
      photos: [
        { src: './assets/dataverse-selected-work/cover.png', href: './assets/dataverse-selected-work/index.html', alt: text('精选开源作品集封面；点击在新页面预览', 'Selected open-source portfolio cover; open the preview in a new tab'), caption: text('查看精选作品集 · 3 个案例 ↗', 'Selected portfolio · 3 case studies ↗') },
        { src: './assets/dataverse-selected-work/localstack-ci.png', alt: text('LocalStack 历史 CI 记录：e2e 与 component 成功', 'Historical LocalStack CI record: e2e and component succeeded'), caption: text('CI 成功记录 · 点击放大', 'CI success · click to enlarge') },
      ],
      portfolio: {
        preview: './assets/dataverse-selected-work/index.html',
        pdf: './assets/dataverse-selected-work/Shihua_Yu_Selected_Portfolio.pdf',
        label: text('查看精选作品集 ↗', 'View selected portfolio ↗'),
      },
      points: text(['修复 Python 3.14 异步事件循环故障，保持脚本、notebook 与活动事件循环中的同步 API 行为。', '修正嵌套元数据及 ORCID 序列化；通过可配置端点和隔离 fixtures，使 Dataverse.jl CI 与生产环境解耦。', '使用 LocalStack 支持无需凭据的 fork S3 与端到端测试。', '139 项端到端测试及 267 项组件测试通过。'], ['Fixed Python 3.14 async event-loop failures while preserving synchronous APIs in scripts, notebooks, and active event loops.', 'Corrected nested metadata and ORCID serialization; decoupled Dataverse.jl CI from production with configurable endpoints and isolated fixtures.', 'Enabled credential-free fork-based S3 and end-to-end testing with LocalStack.', '139 end-to-end and 267 component tests passing.']),
      additionalRoles: [
        { company: 'OnePlus', type: text('全球消费电子公司', 'Global Consumer Electronics Company'), period: text('2023.10–2026.02', 'Oct. 2023–Feb. 2026'), location: 'Bellevue, WA', title: 'Software Test & Program Engineer – AI/ML Product Evaluation', points: text(['构建 Python / Excel 工作流，分析模型输出、设备日志及标注场景，生成 KPI 表格与定期工程报告。', '以错误分类评估多语言语音、翻译、搜索与 UI，每周向工程和产品团队汇报质量趋势及发布风险。'], ['Built Python/Excel workflows to analyze model outputs, device logs, and labeled scenarios, producing KPI tables and recurring engineering reports.', 'Evaluated multilingual voice, translation, search, and UI with error taxonomies; presented weekly quality trends and release risks to engineering and product teams.']) },
        { company: 'WinGs Robotics', type: text('机器人／操作系统初创公司', 'Robotics / Operating-System Startup'), period: text('2023.06–2023.08', 'Jun.–Aug. 2023'), location: 'Bellevue, WA', title: 'Machine Learning Engineer Intern – Robotics', points: text(['开发 Go 机械臂控制与 React 3D 仿真器，整合传感器及执行日志以支持可重复验证。'], ['Developed Go-based robotic-arm controls and a React 3D simulator, integrating sensor and execution logs for repeatable validation.']) },
        { company: 'T-Mobile', type: '5G Lab', period: text('2022.03–2022.06', 'Mar.–Jun. 2022'), location: 'Bellevue, WA', title: 'Robotics Test Automation Intern', points: text(['自动化机械臂 Android UI 交互，用于可重复的长时间稳定性及电池测试。'], ['Automated robotic-arm Android UI interactions for repeatable, long-duration stability and battery testing.']) },
      ],
    },
    research: [
      {
        title: 'Coarse-Graining Recursive Expert Computation: Continuation-Relative Interfaces and Failure Modes',
        authors: 'Shihua Yu, Yanzhi Wang, Tianchi Chen', identifier: 'arXiv:2610.14413', period: text('2026.10', 'Oct. 2026'), href: 'https://arxiv.org/abs/2610.14413',
        summary: text('研究递归专家计算的接口及失败模式。', 'Research on recursive expert computation interfaces and failure modes.'),
        points: text(['在冻结的 GPT-2 和 Qwen3-1.7B 中实现 PyTorch 层替换实验，在留出的 WikiText-2 与 LAMBADA 上比较表征匹配和下一 token 训练目标。', '以受控基线、消融及多随机种子实验评估八专家递归原型的任务质量和执行成本，并编写实验产物核验脚本。'], ['Implemented PyTorch layer-replacement experiments in frozen GPT-2 and Qwen3-1.7B, comparing representation-matching and next-token objectives on held-out WikiText-2 and LAMBADA.', 'Evaluated an eight-expert recursive prototype with controlled baselines, ablations, and multi-seed tests of task quality and execution cost; built experiment-artifact verification scripts.']),
      },
      {
        title: 'Active Neural Matter: A Finite-Window Response Framework for Physical Systems and Distributed AI Workflows',
        authors: 'Tianchi Chen, Shihua Yu', identifier: 'arXiv:2610.14549', period: text('2026.10', 'Oct. 2026'), href: 'https://arxiv.org/abs/2610.14549',
        summary: text('面向物理系统与分布式 AI 工作流的有限窗口响应框架。', 'A finite-window response framework for physical systems and distributed AI workflows.'),
        points: text(['与合作者通过改变交互历史、延迟反馈及证据顺序，评估 AI 工作流中保留状态的充分性。', '采集行为轨迹，分析响应差异、任务正确性及失败案例。'], ['Benchmarked retained-state adequacy in AI workflows with a collaborator by varying interaction history, delayed feedback, and evidence order.', 'Collected behavior traces and analyzed response differences, task correctness, and failure cases.']),
      },
    ],
    education: [
      {
        institution: text('美国东北大学', 'Northeastern University'), institutionEnglish: 'NORTHEASTERN UNIVERSITY',
        logo: './assets/northeastern-education.png', website: '', backgroundVideo: './assets/northeastern-education-loop.mp4', poster: './assets/northeastern-paws-poster.jpg',
        degree: text('人工智能理学硕士', 'Master of Science in Artificial Intelligence'), degreeEnglish: 'MS ARTIFICIAL INTELLIGENCE',
        focus: text('人工智能 · 在读', 'Artificial Intelligence · In progress'),
        period: text('2026.09 至今', 'Sep. 2026–Present'), location: '', gpa: '—', transcript: '', ranks: [], courses: [], currentCourse: '',
      },
      {
        institution: text('华盛顿大学', 'University of Washington'), institutionEnglish: 'UNIVERSITY OF WASHINGTON', logo: './assets/logo-slot.svg', website: '',
        degree: text('计算机科学与工程理学学士', 'Bachelor of Science in Computer Science and Engineering'), degreeEnglish: 'BS COMPUTER SCIENCE AND ENGINEERING',
        period: text('2023.08 毕业', 'Graduated Aug. 2023'), location: 'Seattle, WA',
        note: text('课程、GPA 与院校标识待补充。', 'Course details, GPA, and institution logos are pending.'),
        roles: [], facts: [], engagement: '',
      },
    ],
    coursework: {
      title: text('研究与评估方法', 'Research & evaluation methods'), course: 'RESEARCH / EVALUATION',
      description: text('来自简历中的研究及项目实践，而非课程清单。图像均为待替换资料位，不是实验结果。', 'Methods from the resume’s research and projects, not an enrolled-course list. All figure slots await actual materials and are not experimental results.'),
      concepts: text(['受控基线 · 消融 · 多随机种子', '留出评估 · 分布偏移 · NLL', '分割质量 · 不确定性 · 失败分析'], ['Controlled baselines · ablations · multi-seed', 'Held-out evaluation · distribution shift · NLL', 'Segmentation quality · uncertainty · failure analysis']),
      results: [
        { ...slot('层替换研究图待提供', 'Layer-replacement research figure pending'), title: text('语言模型层替换评估', 'Language-model layer replacement'), kicker: 'METHOD / 01', description: text('GPT-2 / Qwen3-1.7B；WikiText-2 / LAMBADA；表征匹配与下一 token 目标。', 'GPT-2 / Qwen3-1.7B; WikiText-2 / LAMBADA; representation-matching and next-token objectives.') },
        { ...slot('递归专家实验图待提供', 'Recursive-expert experiment figure pending'), title: text('受控实验与执行成本', 'Controlled experiments & execution cost'), kicker: 'METHOD / 02', description: text('八专家递归原型：基线、消融、多随机种子及实验产物核验。', 'Eight-expert recursive prototype: baselines, ablations, multi-seed evaluation, and artifact verification.') },
        { ...slot('分割评估图待提供', 'Segmentation evaluation figure pending'), title: text('肿瘤分割与不确定性', 'Tumor segmentation & uncertainty'), kicker: 'METHOD / 03', description: text('OncoSeg：Dice / HD95、UNet3D 基线、MC-Dropout 与失败分析。', 'OncoSeg: Dice / HD95, UNet3D baselines, MC-Dropout, and failure analysis.') },
      ],
      support: { ...slot('Groundline 验证图待提供', 'Groundline validation figure pending'), title: text('限定范围的智能体决策验证', 'Scoped agent-decision validation'), kicker: 'SUPPORTING EVALUATION', description: text('Groundline 的 20 个合成案例覆盖 accept / reject / escalate；不外推为真实场景表现。', 'Groundline’s 20 synthetic cases cover accept/reject/escalate decisions; results are not generalized to real-world performance.') },
      source: text('方法与数据集名称来自所提供简历。原始图表、截图和实验材料待提供。', 'Methods and dataset names are drawn from the supplied resume. Original figures, screenshots, and experimental materials are pending.'),
    },
    awards: [
      {
        title: 'Dean’s List', level: 'University of Washington',
        description: text('本科就读期间，因学业表现获得嘉奖。', 'Recognized for academic achievement during my undergraduate studies.'),
        images: [],
      },
      {
        title: 'Graduate Scholarship', level: 'Northeastern University College of Engineering',
        description: text('获得奖学金，支持人工智能理学硕士阶段的学习。', 'Awarded a scholarship supporting my M.S. in Artificial Intelligence.'),
        images: [],
      },
    ],
    honors: [],
    skills: {
      technicalGroups: technicalGroups.map((group) => ({ ...group, label: english ? group.english : group.label })),
      headline: text(['以证据沟通，', '在协作中推进。'], ['Communicate with evidence.', 'Build through collaboration.']),
      cards: [
        { label: text('技术汇报', 'REPORTING'), english: 'COMMUNICATION', title: text('质量趋势与发布风险', 'Quality trends & release risks'), description: text('在 OnePlus 以 KPI 表和每周技术汇报向工程、产品团队传达评估结果及风险。演示文件尚未提供。', 'At OnePlus, communicated evaluation findings and release risks to engineering and product teams through KPI tables and weekly technical reporting. Presentation files are pending.'), link: null },
        { label: text('开源协作', 'OPEN SOURCE'), english: 'ENGINEERING', title: text('数据工具与测试基础设施', 'Data tooling & test infrastructure'), description: text('在 pyDataverse / Dataverse.jl 工作中改进 API 行为、序列化与隔离测试流程。', 'Improved API behavior, serialization, and isolated testing workflows in pyDataverse / Dataverse.jl.') },
        { label: text('研究协作', 'RESEARCH'), english: 'COLLABORATION', title: text('共同分析与可重复评估', 'Collaborative analysis & repeatable evaluation'), description: text('与研究合作者采集行为轨迹并分析任务正确性与失败案例。语言：English、Mandarin Chinese、Korean。', 'Worked with research collaborators to collect behavior traces and analyze task correctness and failure cases. Languages: English, Mandarin Chinese, Korean.') },
      ],
      decks: [11, 10].map((count, index) => ({ id: `ppt-0${index + 1}`, title: text(`演示材料待提供 ${index + 1}`, `Presentation materials pending ${index + 1}`), subtitle: text('版式示意 · 非真实个人作品', 'Layout illustration · not an actual personal work'), cover: './assets/slide-slot.svg', draft: true, slides: slideSlots(count, english) })),
      interests: [],
      music: { label: text('音乐／作品未提供', 'Music / personal work not provided'), href: '' },
      golfVideo: {
        src: './assets/golf-01.mp4',
        poster: './assets/golf-01-poster.jpg',
        caption: text('高尔夫视频 · 点击播放', 'Golf video · play'),
      },
      photos: [
        {
          src: './assets/golf-02.jpg',
          alt: text('蓝天下三人在高尔夫球场合影', 'Three people on a golf course under a blue sky'),
          caption: text('高尔夫照片 2', 'Golf photo 2'),
        },
        ...Array.from({ length: 2 }, (_, index) => slot(`高尔夫照片待提供 ${index + 3}`, `Golf photo pending ${index + 3}`)),
      ],
    },
    contact: {
      heading: text('期待与您交流。', 'Let’s connect.'),
      video: './assets/ambient-loop.mp4', poster: './assets/ambient-poster.svg',
      logos: [
        { src: './assets/logo-slot.svg', alt: text('城市标识待提供', 'City logo pending') },
        { src: './assets/logo-slot.svg', alt: text('Northeastern University 标识待提供', 'Northeastern University logo pending') },
        { src: './assets/logo-slot.svg', alt: text('University of Washington 标识待提供', 'University of Washington logo pending') },
      ],
      methods, availability: 'BASED IN BOSTON, MA',
    },
  };
}

export const siteContent = createContent(false);
export const englishContent = createContent(true);
