import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowUpRight, Globe2, Mail, Menu, Phone, X } from "lucide-react";
import "./styles.css";

const content = {
  en: {
    nav: ["About", "Education", "Experience", "Research", "Skills", "Contact"],
    heroTitle: "Hi, I’m Olive.",
    heroBody:
      "Marketing Communication Research graduate with experience in brand strategy, product operation, overseas social media, KOL/KOC operation, and consumer research.",
    viewExperience: "View Experience",
    contactMe: "Contact Me",
    language: "中文",
    aboutTitle: "About Me",
    aboutBody:
      "I connect bilingual communication, brand storytelling, product operation, overseas social content planning, data analysis, and consumer research to help campaigns move from insight to action.",
    aboutPoints: [
      "Bilingual communication across Chinese and English contexts",
      "Brand communication and campaign planning",
      "Product operation and user conversion thinking",
      "Overseas social media content planning",
      "Data analysis and consumer research",
    ],
    educationTitle: "Education",
    experienceTitle: "Experience",
    researchTitle: "Research Project",
    skillsTitle: "Skills",
    contactTitle: "Let’s connect.",
    contactBody:
      "Open to opportunities in brand strategy, product operation, overseas social media, and marketing research.",
    linkedin: "LinkedIn: placeholder",
    highlights: [
      { value: "2.5M+", label: "users reached" },
      { value: "10%", label: "CTR" },
      { value: "6%", label: "sharing rate" },
      { value: "700K", label: "campaign visits" },
      { value: "70%+", label: "traffic from homepage pop-ups" },
    ],
    education: [
      {
        school: "Boston University",
        degree: "M.S. in Marketing Communication Research",
        time: "2024.09-2026.05",
      },
      {
        school: "American University",
        degree: "B.A. in Communication Studies",
        time: "2020.08-2024.05",
      },
    ],
    experiences: [
      {
        company: "BlueFocus",
        role: "Commercial Creative Intern",
        time: "2023.07-2023.08",
        bullets: [
          "Supported consumer profiling and communication angle analysis for Audi Urban Sphere concept car media event.",
          "Assisted in event planning, content logic, and communication rhythm.",
          "Participated in content ideation for Master Kong animated mini-theater and back-to-school campaign.",
        ],
      },
      {
        company: "NetEase Yanxuan",
        role: "Product Operation Intern",
        time: "2025.03-2025.04",
        metrics: ["2.5M+ users", "10% CTR", "6% sharing rate", "700K visits", "70%+ traffic"],
        bullets: [
          "Assisted in designing the “Buy 1 Get 10” joint membership campaign based on the user conversion journey.",
          "Helped reach 2.5M+ users during the campaign.",
          "Designed member referral incentives, achieving 10% click-through rate and 6% sharing rate.",
          "Managed platform content placements, banners, and pop-ups.",
          "Campaign generated 700K visits, with homepage pop-ups contributing 70%+ of effective traffic.",
        ],
      },
      {
        company: "Multioo",
        role: "Overseas Social Media & KOL/KOC Operation",
        time: "2025.06-2025.12",
        bullets: [
          "Independently planned and executed TikTok and Instagram short-video content for an independent eyewear brand.",
          "Developed content directions around product scenarios and selling points.",
          "Reviewed performance based on engagement rate and views.",
          "Built reusable content topic templates.",
          "Supported overseas KOC selection and collaboration.",
        ],
      },
    ],
    research: {
      title: "Online Reviews and Consumer Purchase Intention",
      subtitle: "Consumer research project",
      bullets: [
        "Conducted literature review, questionnaire design, and data analysis.",
        "Research paper was published in Advances in Social Science, Education and Humanities Research.",
        "Accepted by the 2022 International Conference on Education, Management and Social Sciences.",
      ],
    },
    skills: [
      { title: "Languages", items: ["Chinese native", "English fluent", "TOEFL 100"] },
      { title: "Data", items: ["SPSS", "Excel"] },
      { title: "Design", items: ["Photoshop", "Illustrator", "InDesign"] },
      { title: "Office", items: ["PowerPoint", "Word"] },
      {
        title: "AI Tools",
        items: ["Midjourney", "AI content generation", "AI-assisted visual design"],
      },
    ],
  },
  zh: {
    nav: ["关于我", "教育", "经历", "研究", "技能", "联系"],
    heroTitle: "你好，我是仲婧榕 / Olive。",
    heroBody:
      "我是一名营销传播研究方向的硕士，拥有品牌传播、产品运营、海外社媒、KOL/KOC运营和消费者研究经验。",
    viewExperience: "查看经历",
    contactMe: "联系我",
    language: "English",
    aboutTitle: "关于我",
    aboutBody:
      "我擅长把中英文沟通能力、品牌传播、产品运营、海外社媒内容策划、数据分析和消费者研究结合起来，让传播策略更清晰地转化为用户行动。",
    aboutPoints: [
      "中英文沟通能力",
      "品牌传播与活动策划",
      "产品运营与用户转化",
      "海外社媒内容策划",
      "数据分析与消费者研究",
    ],
    educationTitle: "教育背景",
    experienceTitle: "实习与项目经历",
    researchTitle: "研究项目",
    skillsTitle: "技能",
    contactTitle: "期待与你交流。",
    contactBody: "关注品牌策略、产品运营、海外社媒和市场研究方向的机会。",
    linkedin: "LinkedIn: placeholder",
    highlights: [
      { value: "250万+", label: "触达用户" },
      { value: "10%", label: "点击率" },
      { value: "6%", label: "分享率" },
      { value: "70万", label: "活动访问量" },
      { value: "70%+", label: "首页弹窗贡献流量" },
    ],
    education: [
      {
        school: "波士顿大学 Boston University",
        degree: "传播营销研究硕士 · M.S. in Marketing Communication Research",
        time: "2024.09-2026.05",
      },
      {
        school: "美利坚大学 American University",
        degree: "传播学学士 · B.A. in Communication Studies",
        time: "2020.08-2024.05",
      },
    ],
    experiences: [
      {
        company: "BlueFocus / 蓝色光标",
        role: "商业创意组实习生",
        time: "2023.07-2023.08",
        bullets: [
          "基于目标人群完成消费者画像与传播切入点分析，支持奥迪 Urban Sphere 概念车型媒体传播策略制定。",
          "协助媒体品鉴会活动方案设计，参与内容逻辑与传播节奏规划。",
          "参与康师傅动漫小剧场及开学季宣传活动内容策划。",
        ],
      },
      {
        company: "NetEase Yanxuan / 网易严选",
        role: "产品运营实习生",
        time: "2025.03-2025.04",
        metrics: ["250万+ 用户", "10% 点击率", "6% 分享率", "70万访问量", "70%+ 流量"],
        bullets: [
          "基于用户开通链路，协助设计“买 1 得 10”联合会员活动策略。",
          "活动期间触达 250 万+用户。",
          "结合会员与非会员行为动机设计老带新激励，活动点击率达 10%，分享率达 6%。",
          "负责站内内容位、banner、弹窗等资源位规划与复盘。",
          "活动期间实现 70 万访问量，其中首页弹窗贡献 70%+有效流量。",
        ],
      },
      {
        company: "Multioo",
        role: "海外社媒与 KOL/KOC 运营",
        time: "2025.06-2025.12",
        bullets: [
          "独立负责 TikTok、Instagram 海外社媒短视频内容策划与执行。",
          "围绕产品使用场景与核心卖点制定内容方向。",
          "基于互动率、播放量等指标进行内容复盘。",
          "总结高表现内容特征，沉淀可复用选题模板。",
          "参与海外 KOC 筛选与合作推进。",
        ],
      },
    ],
    research: {
      title: "网络评论对消费者购买意愿的影响",
      subtitle: "消费者研究项目",
      bullets: [
        "完成文献综述、问卷设计与数据分析。",
        "研究论文发表于《社会科学、教育与人文科学研究进展》。",
        "被 2022 年第六届教育、管理与社会科学国际研讨会收录。",
      ],
    },
    skills: [
      { title: "语言", items: ["中文母语", "英语流利", "TOEFL 100"] },
      { title: "数据分析", items: ["SPSS", "Excel"] },
      { title: "设计工具", items: ["Photoshop", "Illustrator", "InDesign"] },
      { title: "办公软件", items: ["PowerPoint", "Word"] },
      { title: "AI 工具", items: ["Midjourney", "AI 内容生成", "AI 辅助视觉设计"] },
    ],
  },
};

const navTargets = ["about", "education", "experience", "research", "skills", "contact"];

function App() {
  const [lang, setLang] = useState("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = content[lang];
  const isEn = lang === "en";

  const navItems = useMemo(
    () => t.nav.map((label, index) => ({ label, href: `#${navTargets[index]}` })),
    [t.nav]
  );

  const toggleLanguage = () => {
    const next = isEn ? "zh" : "en";
    setLang(next);
    document.documentElement.lang = next === "en" ? "en" : "zh-CN";
  };

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Header
        navItems={navItems}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        toggleLanguage={toggleLanguage}
        languageLabel={t.language}
      />
      <main>
        <Hero t={t} />
        <About t={t} />
        <Education t={t} />
        <Experience t={t} />
        <Research t={t} />
        <Skills t={t} />
        <Contact t={t} />
      </main>
      <footer className="border-t border-ink/10 px-5 py-8 text-sm text-ash sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Olive Zhong / 仲婧榕</span>
          <a className="transition hover:text-moss" href="#top">
            Back to top
          </a>
        </div>
      </footer>
    </div>
  );
}

function Header({ navItems, menuOpen, setMenuOpen, toggleLanguage, languageLabel }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/15 bg-paper/85 px-5 py-4 backdrop-blur-xl sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <a href="#top" className="flex items-center gap-3 font-semibold">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-sm text-paper">O</span>
          <span>Olive Zhong</span>
        </a>

        <nav className="hidden items-center gap-7 text-sm font-medium text-ash md:flex">
          {navItems.map((item) => (
            <a key={item.href} className="transition hover:text-moss" href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            className="inline-flex h-10 items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-4 text-sm font-semibold shadow-sm transition hover:-translate-y-0.5 hover:border-olive hover:text-moss"
            onClick={toggleLanguage}
            type="button"
          >
            <Globe2 className="h-4 w-4" />
            {languageLabel}
          </button>
          <button
            className="inline-grid h-10 w-10 place-items-center rounded-full border border-ink/10 bg-white/70 md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="mx-auto mt-4 grid max-w-6xl gap-2 rounded-2xl border border-ink/10 bg-white p-3 text-sm font-semibold shadow-soft md:hidden">
          {navItems.map((item) => (
            <a
              key={item.href}
              className="rounded-xl px-3 py-2 text-ash transition hover:bg-mist hover:text-moss"
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

function Hero({ t }) {
  return (
    <section id="top" className="relative overflow-hidden pt-24">
      <div className="absolute inset-0">
        <img
          className="h-full w-full object-cover opacity-28"
          src="/assets/hero-portfolio.png"
          alt=""
        />
        <div className="absolute inset-0 bg-gradient-to-r from-paper via-paper/92 to-paper/70" />
      </div>
      <div className="relative mx-auto grid min-h-[780px] max-w-6xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-12">
        <div className="animate-floatIn">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-olive">
            Marketing Communication · Product Operation
          </p>
          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.02] text-ink sm:text-7xl lg:text-8xl">
            {t.heroTitle}
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-ash sm:text-xl">{t.heroBody}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a className="btn-primary" href="#experience">
              {t.viewExperience}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a className="btn-secondary" href="#contact">
              {t.contactMe}
            </a>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {t.highlights.map((item, index) => (
            <div
              className="rounded-3xl border border-white/70 bg-white/70 p-6 shadow-soft backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-olive/40"
              key={item.label}
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <div className="text-3xl font-semibold text-moss">{item.value}</div>
              <div className="mt-2 text-sm font-medium text-ash">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About({ t }) {
  return (
    <Section id="about" eyebrow="Profile" title={t.aboutTitle}>
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <p className="text-xl leading-9 text-ash">{t.aboutBody}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {t.aboutPoints.map((point) => (
            <div className="card-hover rounded-2xl border border-ink/10 bg-white p-5" key={point}>
              <span className="mb-4 block h-2 w-10 rounded-full bg-olive" />
              <p className="font-semibold leading-7">{point}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Education({ t }) {
  return (
    <Section id="education" eyebrow="Education" title={t.educationTitle} tone="white">
      <div className="grid gap-4 md:grid-cols-2">
        {t.education.map((item) => (
          <article className="card-hover rounded-3xl border border-ink/10 bg-paper p-7" key={item.school}>
            <p className="text-sm font-bold text-olive">{item.time}</p>
            <h3 className="mt-4 text-2xl font-semibold">{item.school}</h3>
            <p className="mt-3 leading-7 text-ash">{item.degree}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Experience({ t }) {
  return (
    <Section id="experience" eyebrow="Experience" title={t.experienceTitle}>
      <div className="space-y-5">
        {t.experiences.map((item) => (
          <article
            className="card-hover rounded-3xl border border-ink/10 bg-white p-6 shadow-sm sm:p-8"
            key={item.company}
          >
            <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <h3 className="text-2xl font-semibold">{item.company}</h3>
                <p className="mt-2 font-semibold text-moss">{item.role}</p>
              </div>
              <p className="rounded-full bg-mist px-4 py-2 text-sm font-bold text-ash">{item.time}</p>
            </div>
            {item.metrics && (
              <div className="mt-6 flex flex-wrap gap-2">
                {item.metrics.map((metric) => (
                  <span
                    className="rounded-full bg-olive/10 px-4 py-2 text-sm font-bold text-moss"
                    key={metric}
                  >
                    {metric}
                  </span>
                ))}
              </div>
            )}
            <ul className="mt-6 grid gap-3 text-ash">
              {item.bullets.map((bullet) => (
                <li className="flex gap-3 leading-7" key={bullet}>
                  <span className="mt-3 h-1.5 w-1.5 flex-none rounded-full bg-olive" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Research({ t }) {
  return (
    <Section id="research" eyebrow="Research" title={t.researchTitle} tone="dark">
      <article className="grid gap-8 rounded-3xl border border-white/10 bg-white/10 p-7 backdrop-blur sm:p-9 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-mist">{t.research.subtitle}</p>
          <h3 className="mt-4 text-3xl font-semibold text-white">{t.research.title}</h3>
        </div>
        <ul className="grid gap-4 text-white/78">
          {t.research.bullets.map((bullet) => (
            <li className="flex gap-3 leading-7" key={bullet}>
              <span className="mt-3 h-1.5 w-1.5 flex-none rounded-full bg-paper" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </article>
    </Section>
  );
}

function Skills({ t }) {
  return (
    <Section id="skills" eyebrow="Skills" title={t.skillsTitle} tone="white">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {t.skills.map((group) => (
          <article className="card-hover rounded-3xl border border-ink/10 bg-paper p-6" key={group.title}>
            <h3 className="text-xl font-semibold">{group.title}</h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span className="rounded-full border border-ink/10 bg-white px-3 py-2 text-sm text-ash" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Contact({ t }) {
  return (
    <section id="contact" className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-6xl rounded-[2rem] bg-ink p-8 text-paper shadow-soft sm:p-12">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-olive">Contact</p>
        <h2 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight sm:text-6xl">{t.contactTitle}</h2>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-paper/70">{t.contactBody}</p>
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          <a className="contact-link" href="mailto:13019499129@163.com">
            <Mail className="h-5 w-5" />
            13019499129@163.com
          </a>
          <a className="contact-link" href="tel:+8613019499129">
            <Phone className="h-5 w-5" />
            +86 13019499129
          </a>
          <span className="contact-link">
            <Globe2 className="h-5 w-5" />
            {t.linkedin}
          </span>
        </div>
      </div>
    </section>
  );
}

function Section({ id, eyebrow, title, children, tone = "paper" }) {
  const toneClass =
    tone === "dark"
      ? "bg-moss text-paper"
      : tone === "white"
        ? "bg-white text-ink"
        : "bg-paper text-ink";

  return (
    <section id={id} className={`${toneClass} px-5 py-20 sm:px-8 lg:px-12 lg:py-28`}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 max-w-3xl">
          <p className={`text-xs font-bold uppercase tracking-[0.24em] ${tone === "dark" ? "text-mist" : "text-olive"}`}>
            {eyebrow}
          </p>
          <h2 className="mt-5 text-4xl font-semibold leading-tight sm:text-6xl">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}

createRoot(document.getElementById("root")).render(<App />);
