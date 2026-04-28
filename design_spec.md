# design_spec.md｜匿名树洞 Demo（产品介绍/路演）

## I. Project Information
- project name: 匿名树洞 Demo
- deck goal: 用 10 分钟内把“它是什么 / 为什么需要 / 怎么用 / 为什么可信”讲清楚，促成试用或继续讨论
- audience: 产品/运营/非技术同学、评审老师、潜在合作方（不假设技术背景）
- use case: 产品介绍 / 路演
- page range: 12 页
- language: 中文
- content basis source: `content_report.md`（本仓库同目录）
- identity anchors: 无（暂不绑定公司/学校品牌；以“匿名树洞”作为产品名）
- ratio: 16:9

## II. Narrative Spine
- 这份 deck 试图证明：**人需要一个“无身份负担”的文字出口**，并且我们用“匿名钥匙 + 安全边界 + 可治理机制”把体验与可信度同时成立。
- 故事弧线（从情绪到可信）：
  1) 一句话价值主张（它让你卸下身份）
  2) 场景与痛点（为什么传统社交不合适）
  3) 我们的承诺（匿名 / 安全距离 / 温柔克制）
  4) 功能与流程（发帖-逛-评论-小纸条-收件箱）
  5) 安全与边界（匿名如何成立 + 举报 + 基础反滥用）
  6) Q&A（打消疑虑）+ 结尾 CTA
- 用户提供 vs 推断：
  - 用户提供：首页文案结构、Q&A 核心问答、强调匿名与温柔治愈的语气
  - 推断：页内排版的精简表达、部分“风险/边界”措辞（将避免夸大与精确数据）

## III. Style Direction
- chosen style proposal: 方案 A（纸张感 · 编辑部）——并将目录/正文统一为与封面相同字体体系（不走“过软圆角”）
- one-line positioning: **像一封写给用户的信：温暖、克制、清晰**
- cover direction: 大留白 + 纸张颗粒 + 高对比中文衬线大标题 + 一句副标题；少量细金线点缀
- body-page visual grammar:
  - 温暖纸张底（高亮、低对比纹理）
  - 标题使用高对比中文衬线（与封面一致）
  - 内容采用“清爽卡片/分组块 + 细金线分隔”建立秩序
  - 装饰克制：不使用大量手绘涂鸦/过软气泡/过多图标
- why fits: 与“树洞/倾诉/安全距离”的产品语气一致，同时保持路演需要的可读性与专业感

### reverse-engineered preview facts（来自已确认预览）
- brightness: 明亮暖色纸张世界（不走冷蓝科技、也不走深色夜间）
- typography: 高对比中文衬线标题 + 简洁正文（统一，不“软萌”）
- structure: 明确层级、稳定栅格、留白充足
- decoration: 允许细金线分隔；其余装饰不锁为全局

### user-confirmed liked elements to preserve
- ✅ 封面字体与整体气质（作为全 deck 字体锚点）
- ✅ 细金线分隔（作为秩序与节奏）

### elements that should NOT be hard-locked deck-wide
- ❌ 过软的圆角胶囊/气泡容器
- ❌ 大量小图标堆叠
- ❌ 明显手绘涂鸦/强风格插画
- ❌ “印章/角落花纹”类装饰（除非某页特别需要）

### deck-level continuity anchor
- brightness_world: 高亮暖纸张
- background_mood: 安静、温柔、克制；不出现深色夜景/霓虹科技
- palette_roles: 奶油白/浅米为底；深棕为文字；细金线作分隔强调；少量暖橙仅作点睛
- lighting_depth: 柔和自然光 + 轻微投影（不做强对比硬阴影）
- material_language: 纸张纹理 + 轻微压痕感（避免“塑料感”）
- container_grammar: 清爽卡片/分组块 + 细线分隔（避免气泡化）
- emphasis_tone: 清楚、可信、像“说明书里的温柔段落”
- allowed_variation: 封面可更留白与更具氛围；正文可更信息密度，但必须保持同一纸张世界

## IV. Global Design Principles
- density & rhythm: 1–2 个信息重心/页；通过留白 + 分隔线建立呼吸感
- text–visual balance: 文字为主、视觉为辅（真实界面截图作为“可信证据”，不喧宾夺主）
- brand constraint level: light（以“匿名树洞”作为主标识；不强制企业 VI）
- image strategy:
  - 首页/目录/关键正文采用生成的统一视觉系统
  - 流程页插入真实 UI 截图（裁切为卡片）
  - 不使用夸张插画与复杂 3D
- base brightness: 亮色系固定；背景始终保持纸张暖色

## V. Content Structure
- section breakdown（12 页）：
  1) 封面
  2) 一句话价值主张
  3) 使用场景
  4) 用户痛点
  5) 我们的承诺
  6) 功能总览
  7) 发帖流程（含截图）
  8) 评论共鸣（含截图）
  9) 小纸条私信（含截图）
  10) 安全与边界（匿名钥匙/不可逆哈希/举报/基础限流）
  11) 常见问题 Q&A
  12) 结尾 CTA / Q&A
- emphasis points: 2（价值主张）+ 5（承诺）+ 10（安全边界）
- wording policy: 不使用任何未经用户提供的精确数据、排名、增长指标

## VI. Preview-to-Deck Continuity
- 延续：纸张背景、衬线标题、深棕文本、细金线分隔、留白节奏
- 不延续：圆润气泡、强插画、过多图标
- 页面可变化：流程页与截图页可以更“产品说明书式”，但仍需保持纸张世界与同字体体系

## VII. Constraints
- hard requirements:
  - 16:9
  - 12 页
  - 以用户价值为主（不做技术栈/架构/roadmap 页）
  - 含真实界面截图（至少 3 页：信息流/发帖/私信或详情）
- things to avoid:
  - 夸张科技 HUD、深色夜景、霓虹
  - 过软/过萌字体与容器
  - 未经证实的精确数据与结论
- post-generation overlay policy: 默认 0（不额外叠加编辑文本框救场）
- unsupported-claim policy: 只描述已实现能力与体验，不编造指标

