# 个人作品集 · 黑金参考版

当前按用户选择恢复到 UX 改版前的版式（`e066104`）；改版记录仍保留在 Git 历史中。源码：<https://github.com/youseihuayu-wonderful/Shihua>。

按用户指定的参考站格式独立实现：黑金首屏、分层人像视差、技术词循环滚动、三项目布局、深色工作区与经历时间线、教育与技术能力、研究预印本及可选证书图集、黄色综合能力区、PPT 平铺／逐页预览、摄影展开及背景视频联系区。

原先的暖白／蓝色设计与独立项目页已经移除。未使用参考人物的照片、学校、经历、证书或联系方式。已根据用户提供的 `Shihua_Yu_Resume.pdf` 填入 shihua Yu 的中英文简介、两段教育、四段工程／实习经历、AI 与机器人项目、两篇研究预印本、技术技能和公开联系入口，并根据用户补充信息加入两项学术荣誉；用户照片与 Boston, MA 保留。显示名采用用户确认的 `shihua Yu`，论文署名和原简历不改。中文姓名、GPA、课程、证书和作品影像未提供，不作推断。当前作为公开预览提供，保留 `noindex`，待用户核对资料与素材后再开放搜索索引。

## 本地运行

需要 Node.js `^20.19.0` 或 `>=22.12.0`。

```sh
npm ci
npm run dev
```

开发地址默认 `http://127.0.0.1:5178/`。

```sh
npm run build
npm run preview
```

构建产物在 `dist/`；生产预览默认 `http://127.0.0.1:4178/`。使用相对资源地址，支持静态主机或 GitHub Pages 仓库子路径。`index.html` 是中文版，`en.html` 是英文版；语言入口保留当前章节并播放切换过渡。

## 资料与内容

内容集中在 `src/content.js`：

- `profile`：中英文姓名、方向、两行标题、简介、人像、院校标识、学位、所在地、简历和首屏数据。
- `projects`：主项目与系统图、视频项目、控制响应示意和结果图集。示意曲线不是实测数据。
- `experience`、`education`、`coursework`：经历、学校与研究评估方法。`experience.additionalRoles` 展示 featured work 以外的工作时间线；技术技能不是已修课程。
- `research`：研究预印本的题目、作者、日期和 arXiv 链接。`awards` 已填入用户确认的 Dean’s List（University of Washington）与 Graduate Scholarship（Northeastern University College of Engineering）；未提供年份、金额或证书图片，不作推断。无图片的荣誉显示为文字卡片，有真实证书图片时才提供图集入口。`honors` 暂无额外统计。
- `skills`：技术表达／协作经历、PPT 图集及 `GOLF` 个人兴趣。首格使用用户提供的高尔夫视频（`golf-01.mp4`），不重编码，保留完整画面与音频，去除容器元数据并启用 fast-start；封面取自实际视频。原始文件未改动，播放采用原生控件、不自动播放，收起 GOLF 或打开其他图片时暂停。第二格使用用户提供的球场合影（`golf-02.jpg`），缩略图保留完整画面，可点击查看大图；第三、四格仍为照片待提供，不用图库素材冒充本人照片。`skills.technicalGroups` 保存简历中六类技能与语言，不推断熟练度。
- `contact`：`methods` 提供邮箱、电话、GitHub、所在地四格入口，`linkedIn` 放在页脚；配置城市／院校标识、背景视频和封面。
- `englishContent`：同结构英文内容。添加真实中文内容后同步补充对应英文，不保留英文资料指引充当真实介绍。

图片和 PDF 放在 `public/assets/`，内容路径写成 `./assets/文件名`。普通图集项目为 `{ src, alt, caption }`；PPT 图集使用 `slides` 数组。当前 11／10 页仅是明确标注的结构资料位，不代表用户真实作品页数。

东北大学教育卡片的校园背景视频与封面来自[参考站点](https://griffin-os.github.io/cai-qiaofeng-portfolio/#education)：`northeastern-education-loop.mp4` 与 `northeastern-paws-poster.jpg`。保留完整原视频，仅用于第一张教育卡片，不作为本人拍摄或项目成果的证明。

联系页复用[参考站联系区](https://griffin-os.github.io/cai-qiaofeng-portfolio/#contact)的波士顿航拍、封面、Meet Boston 与 Northeastern 标识；背景从原视频 30 秒处提取约 24 秒，避开片头文字，编码为 1280×720、H.264 的循环片段（`boston-contact.mp4`，约 2.8 MB），可见时静音播放，减少动态效果时显示封面。University of Washington 使用[官方品牌资源](https://www.washington.edu/brand/brand-elements/logos/)中的白色堆叠标识；院校图片等比例缩小，不裁切。上述参考素材不作为本人拍摄或项目成果的证明；参考站素材的复用许可未由本项目确认。

机械臂项目已接入用户提供的四张 MuJoCo 仿真截图，按场景概览、抓碗与保持、瓶子转移、杯子入抽屉排序。原图位于 `public/assets/robotics-*.png`；点击可放大，支持按钮与方向键切换，中英文说明同步维护。

简历下载使用 `public/assets/Shihua_Yu_Resume.pdf`，与用户提供的 PDF 保持一致，未修改原文件。简历不是 PPT 演示作品；其他项目图、PPT、证书和摄影仍需各自的真实素材。研究条目是简历列出的预印本，不表示已通过同行评审；139／267 测试数与项目评估指标是简历中的结果，不是本网站执行的测试结果。

开源工程工作区已接入精选作品集，入口为 `public/assets/dataverse-selected-work/index.html`：封面和「查看精选作品集」按钮均在新标签页打开独立 PDF 预览，另有下载入口及原 PR 链接。新版 PDF 为 4 页（概览 + 3 个单页案例），精选 Python 异步兼容、LocalStack 开发／CI、Java／Solr 目录搜索；最后一项明确标注未合并。验证数据来自链接中的 PR／CI 记录，不是本站重新执行的测试。工作区原资料位已替换为实际作品集封面和 CI 截图，其他页面版式、角色标题及资料保持不变。

用户人像经本地前景分离处理，未修改五官，上传原图未覆盖；站点只包含去背景后的裁切图。其余使用 `ambient-loop.mp4` 的区域仍为本项目生成的 8 秒抽象动态示意，不是实拍。收到 PPT、证书及其他个人实拍后按配置替换。

首页使用与用户指定示例相同的[东北大学红 N／白字横版标识](https://raw.githubusercontent.com/Griffin-OS/cai-qiaofeng-portfolio/main/assets/northeastern-hero.png)，本地文件为 `public/assets/northeastern-hero.png`。Northeastern 教育卡片复用这一透明底标识，不再显示截图中的深色底板与背景大字；原始 `northeastern-education.png` 保留为资料，不再用于页面。其他教育卡片的院校标识未改。`schoolLogoAlt` 提供首页标识对应的中英文替代文本。

页面中的“资料清单”可下载 TXT；资料通过当前聊天分批提供，没有上传服务器、登录或数据库。无需密码、账号凭证、身份证件或私人住址。

## 公网发布

公开预览：<https://shihua-yu-portfolio.vercel.app/>。

站点使用独立的 Vercel 项目 `shihua-yu-portfolio`（scope：`shihuasy-9907s-projects`），没有覆盖既有的 `personal_web` 项目。此地址无需登录，也不依赖本地电脑或预览服务保持运行。首页、中英文切换、标识资源与简历 PDF 下载已通过公网验证。

`vercel.json` 指定 Vite 构建和 `dist` 输出目录；Vercel 会执行 `npm run build`。后续修改后的发布命令：

```sh
vercel deploy --prod --yes --project shihua-yu-portfolio --scope shihuasy-9907s-projects
```

本机的 `.vercel` 项目绑定不提交版本库，不需要把账号凭据写入源码。当前 `draft: true` 保留素材提示和 `noindex`；`noindex` 不是访问限制，朋友仍可直接打开公开链接。

后续替换资料指引与示意素材，核对本人贡献、时间、奖项与材料授权。移除证书、成绩单中的无关隐私，确认中英文版本一致。准备好后将顶层 `draft` 改为 `false` 并重新构建发布；构建会更新 HTML 索引标记，并隐藏制作阶段的资料清单入口。

