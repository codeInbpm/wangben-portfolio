export type Locale = 'zh' | 'en'

export const content = {
  zh: {
    nav: ['关于', '能力', '项目', '经历', '联系'],
    eyebrow: '独立思考 · 持续构建',
    titleA: '把复杂问题，',
    titleB: '变成可靠的',
    titleC: '数字产品。',
    intro: '你好，我是 WangBen。一名专注于 Java 后端与企业数字化的开发者，喜欢把业务问题拆解成清晰、稳定、可持续演进的系统。',
    cta: '查看项目',
    contact: '联系我',
    location: '中国 · 面向世界',
    availability: '开放交流与合作',
    aboutLabel: '01 / 关于我',
    aboutTitle: '用工程思维，解决真实问题。',
    aboutText: '从业务流程出发，关注系统的可用性、可维护性与长期价值。我的工作横跨后端架构、数据建模、前端协作和交付落地。',
    stats: [{ n: 'Java', l: '核心技术方向' }, { n: 'Full-cycle', l: '从设计到交付' }, { n: 'Build', l: '持续学习与实践' }],
    skillsLabel: '02 / 技术能力',
    skillsTitle: '工具服务于问题，而不是相反。',
    skills: [
      { name: 'Backend', items: 'Java · Spring Boot · Spring Cloud · MyBatis-Plus · Sa-Token' },
      { name: 'Data & Messaging', items: 'MySQL · Redis · Redisson · RabbitMQ · Elasticsearch' },
      { name: 'Frontend', items: 'Vue 3 · TypeScript · UniApp · Element Plus' },
      { name: 'Engineering', items: 'Docker · Linux · Nginx · Git · CI/CD · API Design' }
    ],
    projectsLabel: '03 / 精选项目',
    projectsTitle: '让想法落地，让系统产生价值。',
    projectNote: '以下为项目方向与技术实践展示；具体客户名称、数据与交付指标可按实际情况补充。',
    projects: [
      { no: 'P — 01', title: '制造执行系统 · MES', type: 'Enterprise Software', desc: '围绕生产过程、设备、质量与现场协同，构建可扩展的制造数字化平台。', tags: ['Spring Boot', 'MyBatis-Plus', 'Vue 3', 'MySQL'] },
      { no: 'P — 02', title: '智能仓储 · WMS', type: 'Operations Platform', desc: '以库存、库位、出入库和作业流程为核心，连接仓储现场与企业业务。', tags: ['Java', 'Redis', 'Workflow', 'API'] },
      { no: 'P — 03', title: 'AI Agent 企业应用', type: 'Applied AI', desc: '探索将业务系统、消息渠道与 AI 能力连接起来，辅助信息归纳、预警和流程执行。', tags: ['LLM', 'Spring AI', 'RAG', 'Integration'] }
    ],
    experienceLabel: '04 / 经历与方法',
    experienceTitle: '认真对待每一个交付环节。',
    timeline: [
      { year: '01', title: '理解业务', desc: '梳理角色、流程、边界与异常场景，让需求可讨论、可验证。' },
      { year: '02', title: '设计系统', desc: '明确模块职责、数据模型、接口契约与权限边界。' },
      { year: '03', title: '构建交付', desc: '重视代码质量、自动化验证、部署流程和运行可观测性。' }
    ],
    contactLabel: '05 / 保持联系',
    contactTitle: '有值得解决的问题？',
    contactText: '欢迎交流技术、产品构想与合作机会。给我发一封邮件，我们从一个清晰的问题开始。',
    email: '邮箱地址待补充',
    footer: '以好奇心开始，以可靠交付结束。',
    top: '返回顶部',
    copy: '复制邮箱',
    copied: '已复制'
  },
  en: {
    nav: ['About', 'Capabilities', 'Projects', 'Approach', 'Contact'],
    eyebrow: 'THINK CLEARLY · BUILD CONTINUOUSLY',
    titleA: 'Turning complex',
    titleB: 'problems into',
    titleC: 'reliable products.',
    intro: "I'm WangBen — a software developer focused on Java backend engineering and enterprise digitalization. I enjoy turning business challenges into clear, dependable systems that can evolve over time.",
    cta: 'Explore projects',
    contact: 'Get in touch',
    location: 'China · Working globally',
    availability: 'Open to conversations',
    aboutLabel: '01 / ABOUT',
    aboutTitle: 'Engineering for real-world problems.',
    aboutText: 'I start with business context and care about usability, maintainability, and long-term value. My work spans backend architecture, data modeling, frontend collaboration, and delivery.',
    stats: [{ n: 'Java', l: 'Core focus' }, { n: 'Full-cycle', l: 'Design to delivery' }, { n: 'Build', l: 'Learn by making' }],
    skillsLabel: '02 / CAPABILITIES',
    skillsTitle: 'The right tools, in service of the problem.',
    skills: [
      { name: 'Backend', items: 'Java · Spring Boot · Spring Cloud · MyBatis-Plus · Sa-Token' },
      { name: 'Data & Messaging', items: 'MySQL · Redis · Redisson · RabbitMQ · Elasticsearch' },
      { name: 'Frontend', items: 'Vue 3 · TypeScript · UniApp · Element Plus' },
      { name: 'Engineering', items: 'Docker · Linux · Nginx · Git · CI/CD · API Design' }
    ],
    projectsLabel: '03 / SELECTED WORK',
    projectsTitle: 'Ideas made tangible. Systems made useful.',
    projectNote: 'These are project areas and engineering practices. Add verified client details, metrics, and live links when ready.',
    projects: [
      { no: 'P — 01', title: 'Manufacturing Execution · MES', type: 'Enterprise Software', desc: 'A modular digital platform connecting production processes, equipment, quality, and shop-floor collaboration.', tags: ['Spring Boot', 'MyBatis-Plus', 'Vue 3', 'MySQL'] },
      { no: 'P — 02', title: 'Warehouse Management · WMS', type: 'Operations Platform', desc: 'A workflow-centered system for inventory, locations, inbound and outbound operations, and warehouse execution.', tags: ['Java', 'Redis', 'Workflow', 'API'] },
      { no: 'P — 03', title: 'AI Agent for Business', type: 'Applied AI', desc: 'Exploring how business systems, communication channels, and AI can work together for summaries, alerts, and task execution.', tags: ['LLM', 'Spring AI', 'RAG', 'Integration'] }
    ],
    experienceLabel: '04 / APPROACH',
    experienceTitle: 'Care about every step of delivery.',
    timeline: [
      { year: '01', title: 'Understand', desc: 'Map roles, workflows, boundaries, and edge cases so requirements become testable.' },
      { year: '02', title: 'Design', desc: 'Define module responsibilities, data models, API contracts, and access boundaries.' },
      { year: '03', title: 'Deliver', desc: 'Prioritize code quality, automated checks, deployment, and observability.' }
    ],
    contactLabel: '05 / CONTACT',
    contactTitle: 'Have a problem worth solving?',
    contactText: "I'm always happy to discuss technology, product ideas, and collaboration. Send me a note and let's start with a clear problem.",
    email: 'Email to be added',
    footer: 'Start with curiosity. Finish with dependable delivery.',
    top: 'Back to top',
    copy: 'Copy email',
    copied: 'Copied'
  }
}
