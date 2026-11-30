import Navbar from "@/components/navbar/Navbar";
import Hero from "@/components/hero/Hero";

const deliverySteps = [
  {
    number: "01",
    title: "理解现场",
    description: "从真实业务流程和使用者的问题出发，梳理约束、风险与交付目标。",
  },
  {
    number: "02",
    title: "快速交付",
    description: "把方案拆成可验证的小步，自动化构建与部署，尽早让用户参与反馈。",
  },
  {
    number: "03",
    title: "稳定运行",
    description: "围绕日志、指标、告警和回滚设计运行闭环，让问题可发现、可定位、可恢复。",
  },
];

const projects = [
  {
    number: "01",
    label: "个人网站 · 持续完善中",
    title: "把作品集本身做成可交付产品",
    description:
      "基于 Next.js 构建的个人求职名片。下一步将补齐真实部署环境、自动化发布、健康检查与运行记录，让交付过程可以被查看和复现。",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    evidence: "部署平台、发布流程和线上运行数据待接入真实环境",
  },
  {
    number: "02",
    label: "AI 应用 · 项目实践",
    title: "AI Pharmacy Assistant",
    description:
      "面向药房业务场景的 AI 助手概念项目，探索知识检索与工作流如何解决具体的信息查询和业务支持问题。",
    stack: ["RAG", "LLM", "AI Workflow"],
    evidence: "待补充：本人职责、部署架构、验证方式与项目结果",
  },
  {
    number: "03",
    label: "浏览器产品 · 项目实践",
    title: "Language Learning Assistant",
    description:
      "在浏览网页时提供上下文翻译和语言学习辅助，关注 AI 能力如何融入用户已有工作流。",
    stack: ["Chrome Extension", "AI", "Product Thinking"],
    evidence: "待补充：发布方式、用户反馈、线上问题与迭代记录",
  },
];

const proofItems = [
  { label: "代码与变更", detail: "Git 提交记录 · PR / Review · 变更说明" },
  { label: "构建与发布", detail: "自动化构建 · 环境配置 · 发布与回滚记录" },
  { label: "运行与恢复", detail: "健康检查 · 日志 / 监控 · 故障处理复盘" },
];

export default function Home() {
  return (
    <main className="bg-white text-black transition-colors duration-500 dark:bg-black dark:text-white">
      <Navbar />
      <Hero />

      <section id="about" className="scroll-mt-24 border-b border-black/10 bg-zinc-50 px-6 py-24 dark:border-white/10 dark:bg-zinc-950 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.28em] text-black/40 dark:text-white/40">01 — About</p>
            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">贴近业务，<br /><span className="text-black/35 dark:text-white/35">交付到生产。</span></h2>
          </div>
          <div className="max-w-2xl text-base leading-8 text-black/65 dark:text-white/65 sm:text-lg">
            <p>我希望成为连接业务现场与工程交付的 FDE：先理解用户真正遇到的问题，再把 AI 与软件方案做成能使用、能部署、能持续改进的产品。</p>
            <p className="mt-5">我关注的不只是功能是否完成，也包括发布是否可重复、运行状态是否看得见、出了问题是否能快速定位和恢复。这里会持续记录项目决策、部署实践和复盘。</p>
          </div>
        </div>
      </section>

      <section id="delivery" className="scroll-mt-24 border-b border-black/10 bg-white px-6 py-24 dark:border-white/10 dark:bg-black sm:py-32">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.28em] text-black/40 dark:text-white/40">02 — Delivery & Operations</p>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">从需求到稳定运行。</h2>
            <p className="max-w-md leading-7 text-black/55 dark:text-white/55">一套面向真实使用场景的交付闭环。后续会用项目中的配置、发布记录和运行证据逐项验证。</p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {deliverySteps.map((step) => (
              <article key={step.number} className="rounded-3xl border border-black/10 bg-zinc-50 p-7 dark:border-white/10 dark:bg-zinc-950 sm:p-8">
                <span className="font-mono text-sm text-black/35 dark:text-white/35">{step.number}</span>
                <h3 className="mt-8 text-2xl font-semibold">{step.title}</h3>
                <p className="mt-3 leading-7 text-black/55 dark:text-white/55">{step.description}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 rounded-3xl border border-black/10 p-7 dark:border-white/10 sm:p-8">
            <h3 className="text-lg font-semibold">我希望用这些证据说明交付质量</h3>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {proofItems.map((item) => (
                <div key={item.label}>
                  <p className="font-medium">{item.label}</p>
                  <p className="mt-2 text-sm leading-6 text-black/50 dark:text-white/50">{item.detail}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 border-t border-black/10 pt-5 text-sm leading-6 text-black/45 dark:border-white/10 dark:text-white/45">说明：网站目前展示的是目标交付方法；尚未接入生产环境指标或部署记录，因此不展示未经验证的可用性、SLA 或用户数据。</p>
          </div>
        </div>
      </section>

      <section id="projects" className="scroll-mt-24 border-b border-black/10 bg-zinc-50 px-6 py-24 dark:border-white/10 dark:bg-zinc-950 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.28em] text-black/40 dark:text-white/40">03 — Projects</p>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">项目与实践。</h2>
            <p className="max-w-md leading-7 text-black/55 dark:text-white/55">每个项目逐步补全背景、个人职责、技术决策、部署方式和可验证结果。</p>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {projects.map((project) => (
              <article key={project.number} className="flex min-h-[390px] flex-col rounded-3xl border border-black/10 bg-white p-7 dark:border-white/10 dark:bg-black sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-sm text-black/35 dark:text-white/35">{project.number}</span>
                  <span className="text-right text-xs text-black/40 dark:text-white/40">{project.label}</span>
                </div>
                <h3 className="mt-10 text-2xl font-semibold leading-snug">{project.title}</h3>
                <p className="mt-4 flex-1 text-sm leading-7 text-black/60 dark:text-white/60">{project.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((tag) => <span key={tag} className="rounded-full border border-black/10 px-3 py-1 text-xs text-black/55 dark:border-white/10 dark:text-white/55">{tag}</span>)}
                </div>
                <p className="mt-6 border-t border-black/10 pt-4 text-xs leading-5 text-black/40 dark:border-white/10 dark:text-white/40">{project.evidence}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="notes" className="scroll-mt-24 border-b border-black/10 bg-white px-6 py-24 dark:border-white/10 dark:bg-black sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.28em] text-black/40 dark:text-white/40">04 — Notes</p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">持续记录，<br />让经验可复用。</h2>
          </div>
          <div className="space-y-4 text-black/60 dark:text-white/60">
            <article className="rounded-2xl border border-black/10 p-6 dark:border-white/10"><h3 className="font-medium">一次发布如何做到可回滚</h3><p className="mt-2 text-sm leading-6">计划记录：发布前检查、版本标记、健康验证和回退步骤。</p></article>
            <article className="rounded-2xl border border-black/10 p-6 dark:border-white/10"><h3 className="font-medium">从告警到故障复盘</h3><p className="mt-2 text-sm leading-6">计划记录：如何缩短发现与定位时间，并把复盘结论变成改进项。</p></article>
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 bg-zinc-50 px-6 py-28 dark:bg-zinc-950 sm:py-36">
        <div className="mx-auto max-w-7xl">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.28em] text-black/40 dark:text-white/40">05 — Contact</p>
          <h2 className="max-w-4xl text-5xl font-semibold tracking-tight sm:text-7xl">一起把方案<br /><span className="text-black/35 dark:text-white/35">带到真实现场。</span></h2>
          <p className="mt-7 max-w-xl leading-7 text-black/55 dark:text-white/55">欢迎交流 FDE、AI 应用交付、部署自动化与生产运维实践。</p>
          <a href="mailto:YOUR_EMAIL@example.com" className="mt-9 inline-flex rounded-full bg-black px-7 py-3 text-sm font-medium text-white transition-transform hover:-translate-y-1 dark:bg-white dark:text-black">联系我 ↗</a>
          <p className="mt-3 text-xs text-black/40 dark:text-white/40">请将代码中的占位邮箱替换为你的真实邮箱。</p>
        </div>
      </section>

      <footer className="border-t border-black/10 px-6 py-7 dark:border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 text-xs text-black/40 dark:text-white/40 sm:flex-row sm:justify-between">
          <span>FDE · AI 应用交付与稳定运维</span><span>© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </main>
  );
}
