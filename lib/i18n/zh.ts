import type { Dictionary } from "./en";

/** 简体中文 — 与英文版事实完全一致（同一组数字与表述口径）。 */
export const zh: Dictionary = {
  nav: {
    about: "关于",
    projects: "项目",
    experience: "经历",
    skills: "技能",
    contact: "联系",
    toggleTheme: "切换主题",
    toggleMenu: "切换菜单",
    languageLabel: "语言",
  },
  hero: {
    location: "日本东京",
    availability: "可立即入职",
    role: "初级工程师 — 后端 / 数据 / AI 应用",
    intro:
      "拥有银行数据库迁移经验——SQL 转换验证、数据一致性检查与迁移文档编写——并独立完成多个 Java 与 Python 个人项目，每个项目均经过测试并留有文档。",
    languages: "英语 — 工作语言 · 日语 — 日常会话 · 中文 — 母语",
    viewProjects: "查看项目",
    github: "GitHub ↗",
    scroll: "向下滚动",
  },
  about: {
    kicker: "01 — 关于",
    heading: "关于我。",
    paragraphs: [
      "我是王永佳，一名居住在东京的初级工程师。我毕业于齐鲁工业大学，获得区块链工程工学学士学位和法学第二学位，在校期间还在山东大学完成了人工智能微专业。",
      "我的工作经验来自 AgentSolution 的一家日本银行数据库迁移项目，负责 SQL 转换验证和数据一致性核对，并编写迁移文档。工作之外，我独立开发小而完整的系统——岗位匹配自动化工具、带引用出处的 RAG 助手、Spring Boot 博客系统——每个项目都有测试，并如实记录失败之处和修复过程。",
      "英语是我的主要工作语言，日语处于日常会话水平并在持续提升。我正在寻找后端开发、数据管理或 AI 应用方向的初级岗位。",
    ],
    facts: [
      {
        title: "教育",
        description:
          "齐鲁工业大学区块链工程工学学士与法学第二学位（2021–2025），另在山东大学完成人工智能微专业——机器学习、自然语言处理与计算机视觉。",
      },
      {
        title: "经验",
        description:
          "在 AgentSolution 参与日本银行数据库迁移：SQL 转换验证、数据一致性核对，以及交付所依赖的迁移文档。",
      },
      {
        title: "现在",
        description:
          "现居东京。英语为工作语言，日语为日常会话水平并在提升中。正在寻找后端开发、数据管理和 AI 应用方向的初级岗位。",
      },
    ],
  },
  projects: {
    kicker: "02 — 项目",
    headingLine1: "真实项目，",
    headingLine2: "可验证的成果。",
    intro:
      "每个项目都链接到源代码。这里写的内容就是代码实际实现的功能——包括开发过程中发现的缺陷。",
    sourceCode: "源代码 ↗",
    liveDemo: "在线演示 ↗",
    cards: [
      {
        category: "AI 应用 · RAG / Agent",
        title: "Pharmacy Guide Japan — 面向外国用户的症状检索",
        description:
          "一款面向在日外国居民和访客的症状优先检索工具：用英语、中文或日语描述症状，即可查看日本药房针对这类症状销售的非处方药类别，以及来自 PMDA（日本医药品医疗器械综合机构）药品说明书的官方标签信息。红色警报分诊层会在显示任何药品信息之前，先将紧急症状引导至急救处理；所有回答均为带出处的摘录式内容——仅供参考，不构成诊断或个人用药剂量建议。界面支持日语、英语、中文三语完整切换，检索结果也提供三语版本。",
        highlight:
          "PMDA 非处方药目录爬取已完成：共上线 9,352 个产品（官方目录共 9,919 个），均转录自 PMDA 官方药品说明书，带出处链接并标注为药剂师待审核。中文与英文模式下，说明书内容为机器翻译并标注“仅供参考”，同时附上 PMDA 日文原文作为权威文本。工具调用型智能体（分诊 → 症状检索 → PMDA 查询）带有可见的调用轨迹；检索、分诊与症状测试集均有文档记录。",
      },
      {
        category: "自动化 · Python",
        title: "Job Hunter — 配置驱动的岗位筛选引擎",
        description:
          "一个岗位筛选引擎，V4 版本围绕配置驱动的规则层重构：筛选规则写在配置中，而不是代码里。先运行硬性门槛（工作经验要求、日语等级、雇佣形式、工作地点），通过后再用模糊匹配和同义词匹配打分。否定感知检测能正确识别“不提供远程办公”，而不是简单匹配“远程”一词。",
        highlight:
          "规则引擎有自动化测试集覆盖；每一次拒绝都带有可追溯的、基于规则的原因，个人门槛不进入可复用的基础层。",
      },
      {
        category: "Web 后端 · Java",
        title: "Spring Boot 博客管理后台",
        description:
          "一个博客管理系统，具备基于会话的登录、用户与文章管理、分页模糊搜索、带图片上传的富文本编辑，以及分类统计图表。",
        highlight:
          "诊断出一个静默失效的登录拦截器——三层原因叠加——并完成修复，密码改用 BCrypt 哈希存储。重构版本（包括评论功能）已实现，正在本地验证中。",
      },
    ],
  },
  experience: {
    kicker: "03 — 经历",
    heading: "经历。",
    items: [
      {
        period: "2026年2月 — 2026年9月",
        role: "工程师 — 数据库迁移项目",
        org: "AgentSolution · 客户：日本某银行",
        points: [
          "源系统与 Oracle 目标系统之间的 SQL 转换验证，确认迁移后查询结果的一致性。",
          "数据一致性核对：聚合校验、抽样比对、异常分析与报告。",
          "用日语编写并维护迁移操作规程（SOP）、测试记录和技术文档。",
        ],
        note: null,
      },
      {
        period: "2021 — 2025",
        role: "人工智能微专业",
        org: "山东大学 · 与本科学习同期",
        points: [
          "机器学习、深度学习、自然语言处理和计算机视觉课程。",
          "Python 数据分析与模型部署的实践。",
        ],
        note: null,
      },
      {
        period: "2024",
        role: "Spring Boot 博客 — 培训项目",
        org: "个人培训项目",
        points: [
          "基于 Spring Boot + MyBatis + MySQL 的博客管理后台：会话登录、用户与文章管理、分页模糊搜索、带图片上传的富文本编辑、分类统计。",
          "后续复查：诊断并修复了一个从未真正运行的登录拦截器——三层原因叠加——并将密码改为 BCrypt 存储（详见上方项目卡片）。",
        ],
        note: null,
      },
      {
        period: "2023年11月 — 2023年12月",
        role: "网络安全精英训练营",
        org: "德勤（Deloitte）",
        points: [
          "模拟咨询项目：一家电动车企业出口欧洲——GDPR / WP.29 分析、跨境数据合规风险与数据保护方案设计。",
        ],
        note: null,
      },
      {
        period: "2022年4月 — 2022年9月",
        role: "嵌入式开发",
        org: "RoboMaster 机器人竞赛",
        points: [
          "STM32 嵌入式开发与硬件调试：电机控制、传感器数据采集与 CAN 通信。",
        ],
        note: null,
      },
      {
        period: "2021年9月 — 2025年6月",
        role: "工学学士，区块链工程",
        org: "齐鲁工业大学",
        points: ["区块链工程工学学士。", "法学第二学位（双学位 / 辅修）。"],
        note: null,
      },
    ],
  },
  skills: {
    kicker: "04 — 技能",
    heading: "技能。",
    groups: [
      {
        title: "后端",
        skills: ["Java", "Spring Boot", "MyBatis", "MySQL"],
        description:
          "Web 后端开发：基于会话的登录与拦截器、用户与内容管理、XML 动态 SQL、分页模糊搜索。",
      },
      {
        title: "数据",
        skills: ["SQL", "Python", "数据验证"],
        description:
          "生产环境数据工作：源系统与 Oracle 目标系统之间的 SQL 转换验证、数据一致性检查、抽样比对、异常报告与迁移文档。",
      },
      {
        title: "AI 应用",
        skills: ["Python", "RAG", "LLM 应用"],
        description:
          "应用型 AI：带来源引用和安全拒答规则的检索增强问答、基于规则的匹配与打分、记录了失败案例的测试集。",
      },
    ],
    alsoUsedLabel: "还用过",
    alsoUsed: [
      "Git",
      "GitHub",
      "Linux 基础",
      "Streamlit",
      "SQLite",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
    ],
  },
  contact: {
    kicker: "05 — 联系",
    headingLine1: "一起做点",
    headingLine2: "真正有用的东西。",
    body: "我正在日本东京寻找数据工程、初级工程师和 AI 解决方案方向的岗位。联系我最快的方式是邮件——也可以先看代码，再来问我。",
    github: "GitHub ↗",
  },
  footer: {
    builtWith: "使用 Next.js 构建 · 源代码在 GitHub ↗",
  },
};
