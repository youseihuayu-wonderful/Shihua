// Publish only resume-backed facts and user-confirmed honors.
const publicEmail = 'youseihuayu@gmail.com';

function createContent(english) {
  const text = (zh, en) => english ? en : zh;

  return {
    language: english ? 'en' : 'zh',
    draft: true,
    profile: {
      name: 'shihua Yu',
      headline: text(['研究驱动。', '工程落地。'], ['AI research.', 'Built to work.']),
      introduction: text('智能体检索 · 模型评估 · 开源基础设施', 'Agentic retrieval · Model evaluation · Open-source infrastructure'),
      portrait: './assets/portrait-cutout.png',
      portraitAlt: text('shihua Yu 的肖像', 'Portrait of shihua Yu'),
      schoolLogo: './assets/northeastern-hero.png',
      schoolLogoAlt: text('美国东北大学标识', 'Northeastern University logo'),
      resume: './assets/Shihua_Yu_Resume.pdf',
    },
    projects: {
      retrieval: {
        title: 'Groundline',
        domain: text('可治理的多智能体 RAG / GraphRAG', 'Governed multi-agent RAG / GraphRAG'),
        period: text('2026.03 至今', 'Mar. 2026–Present'),
        stages: [
          { title: text('检索', 'Retrieve'), detail: text('混合证据检索', 'Hybrid evidence search') },
          { title: text('核验', 'Verify'), detail: text('类型化状态与来源、引文核验', 'Typed state & source-quote checks') },
          { title: text('决策', 'Decide'), detail: text('接受 · 拒绝 · 升级处理', 'Accept · Reject · Escalate') },
        ],
        validation: { value: 20, label: text('限定范围的合成案例', 'scoped synthetic cases') },
        delivery: text('Docker 服务 · 交互式演示', 'Docker service · Interactive demo'),
      },
      segmentation: {
        title: 'OncoSeg',
        domain: text('三维 MRI 肿瘤分割', '3D MRI tumor segmentation'),
        period: text('2026 至今', '2026–Present'),
        model: 'Swin Transformer–CNN U-Net',
        score: { value: 0.797, label: text('平均 Dice', 'Mean Dice') },
        metrics: [
          { value: '96', label: text('验证案例', 'validation cases') },
          { value: '50', label: text('训练轮次', 'training epochs') },
        ],
        methods: [text('UNet3D 基线', 'UNet3D baseline'), 'HD95', 'MC-Dropout'],
      },
    },
    experience: [
      {
        company: 'pyDataverse / Dataverse.jl',
        affiliation: 'GDCC / Harvard IQSS',
        title: text('数据与机器学习系统', 'Data & ML systems'),
        period: text('2026.07 至今', 'Jul. 2026–Present'),
        highlights: text(
          ['修复 Python 3.14 同步 API、嵌套元数据与 ORCID 序列化。', '隔离生产环境与 CI，支持免凭据 fork 测试。'],
          ['Restored Python 3.14 sync APIs; corrected nested metadata and ORCID.', 'Separated CI from production; enabled credential-free fork tests.'],
        ),
        tests: [
          { value: 139, label: text('端到端', 'E2E') },
          { value: 267, label: text('组件', 'component') },
        ],
      },
      {
        company: 'OnePlus',
        affiliation: '',
        title: text('AI/ML 产品评估', 'AI/ML product evaluation'),
        period: text('2023.10–2026.02', 'Oct. 2023–Feb. 2026'),
        highlights: text(
          ['语音 · 翻译 · 搜索 · UI', '每周 KPI 与发布风险汇报。'],
          ['Voice · Translation · Search · UI', 'Weekly KPI and release-risk reporting.'],
        ),
      },
      {
        company: 'WinGs Robotics',
        affiliation: '',
        title: text('机器人机器学习实习', 'Robotics ML intern'),
        period: text('2023.06–2023.08', 'Jun.–Aug. 2023'),
        highlights: text(
          ['Go 机械臂控制与 React 3D 仿真，结合传感器及执行日志验证。'],
          ['Go controls + React 3D simulation, validated with sensor and execution logs.'],
        ),
      },
      {
        company: 'T-Mobile',
        affiliation: '5G Lab',
        title: text('机器人测试自动化实习生', 'Robotics Test Automation Intern'),
        period: text('2022.03–2022.06', 'Mar.–Jun. 2022'),
        highlights: text(
          ['机械臂 Android 自动化，覆盖长时间稳定性与电池测试。'],
          ['Robotic-arm Android testing for long-run stability and battery life.'],
        ),
      },
    ],
    research: [
      {
        title: 'Coarse-Graining Recursive Expert Computation: Continuation-Relative Interfaces and Failure Modes',
        authors: 'Shihua Yu, Yanzhi Wang, Tianchi Chen',
        identifier: 'arXiv:2610.14413',
        period: text('2026.10', 'Oct. 2026'),
        href: 'https://arxiv.org/abs/2610.14413',
        diagram: {
          kind: 'experts',
          count: 8,
          models: ['GPT-2', 'Qwen3-1.7B'],
          objectives: text(['表征匹配', '下一 token 目标'], ['Representation matching', 'Next-token objective']),
          datasets: ['WikiText-2', 'LAMBADA'],
          evaluation: text('受控基线 · 多随机种子消融', 'Controlled baselines · Multi-seed ablations'),
          tradeoff: text('任务质量 × 执行成本', 'Task quality × execution cost'),
        },
      },
      {
        title: 'Active Neural Matter: A Finite-Window Response Framework for Physical Systems and Distributed AI Workflows',
        authors: 'Tianchi Chen, Shihua Yu',
        identifier: 'arXiv:2610.14549',
        period: text('2026.10', 'Oct. 2026'),
        href: 'https://arxiv.org/abs/2610.14549',
        diagram: {
          kind: 'state',
          inputs: text(['交互历史', '延迟反馈', '证据顺序'], ['Interaction history', 'Delayed feedback', 'Evidence order']),
          center: text('保留状态', 'Retained state'),
          outputs: text(['行为轨迹', '任务正确性', '失败案例'], ['Behavior traces', 'Task correctness', 'Failure cases']),
        },
      },
    ],
    education: [
      {
        institution: text('美国东北大学', 'Northeastern University'),
        degree: text('人工智能理学硕士', 'MS Artificial Intelligence'),
        period: text('2026.09 至今', 'Sep. 2026–Present'),
        honor: { title: text('研究生奖学金', 'Graduate Scholarship'), detail: text('工程学院', 'College of Engineering') },
      },
      {
        institution: text('华盛顿大学', 'University of Washington'),
        degree: text('计算机科学与工程理学学士', 'BS Computer Science and Engineering'),
        period: text('2023.08 毕业', 'Graduated Aug. 2023'),
        honor: { title: 'Dean’s List', detail: '' },
      },
    ],
    toolbox: [
      { label: text('编程与数据', 'Code & data'), items: ['Python', 'Julia', 'SQL', 'Go', 'JS/TS', 'pandas', 'NumPy', 'Excel'] },
      { label: text('机器学习框架', 'ML frameworks'), items: ['PyTorch', 'MONAI', 'scikit-learn', 'Transformers'] },
      { label: text('检索', 'Retrieval'), items: ['LangGraph', 'BM25', 'TF-IDF', 'embeddings', 'graph traversal'] },
      { label: text('工程交付', 'Delivery'), items: ['FastAPI', 'Pydantic', 'React', 'REST APIs', 'Docker', 'Git/GitHub', 'pytest', 'GitHub Actions', 'CI/CD', 'LocalStack'] },
      { label: text('语言', 'Languages'), items: text(['英语', '普通话', '韩语'], ['English', 'Mandarin Chinese', 'Korean']) },
    ],
    contact: {
      heading: text('期待交流。', 'Let’s connect.'),
      email: publicEmail,
      links: [
        { label: 'GitHub', href: 'https://github.com/youseihuayu-wonderful' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/shihuy/' },
        { label: '+1 (206) 454-0097', href: 'tel:+12064540097' },
        { label: 'Boston, MA', href: 'https://www.google.com/maps/search/?api=1&query=Boston%2C%20MA' },
      ],
    },
  };
}

export const siteContent = createContent(false);
export const englishContent = createContent(true);
