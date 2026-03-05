import { useEffect, useState } from "react";
import { SortAscendingIcon, SortDescendingIcon } from "@phosphor-icons/react";
import type { Language } from "../App";

interface Experience {
  id: string;
  company: string;
  link: string;
  logo: string;
  title: string;
  descriptionEn: string;
  descriptionJa: string;
  time: string;
  skills: string[];
  locationEn: string[];
  locationJa: string[];
  category: string;
}

const experiences: Experience[] = [
  {
    id: "1",
    company: "Tora Media",
    link: "",
    logo: "/tora-orange.png",
    title: "Full Stack Engineer • Digital Consultant",
    time: "06.2023 - 06.2025",
    descriptionEn:
      "Engineered and refactored full stack systems powering <span class='text-[#fc3113]'>10,000+ monthly client interactions</span>. Designed scalable web systems clients could independently manage. Directed creative production for digital assets, generating <span class='text-[#fc3113]'>1.5M+ views</span>.",
    descriptionJa:
      "フルスタックシステムの設計・リファクタリングを行い、<span class='text-[#fc3113]'>月間1万件以上</span>のクライアントインタラクションを支える基盤を構築。クライアントが自律的に運用可能なスケーラブルWebシステムを設計しました。また、デジタルアセットのクリエイティブ制作をディレクションし、<span class='text-[#fc3113]'>150万以上</span>の視聴数を創出しました。",
    skills: [
      "React",
      "Vue",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "Adobe Suite",
      "Figma",
    ],
    locationEn: ["China", "Malaysia", "Philippines", "Singapore"],
    locationJa: ["中国", "マレーシア", "フィリピン", "シンガポール"],
    category: "freelance",
  },
  {
    id: "2",
    company: "TechnologyAdvice",
    link: "https://technologyadvice.com/",
    logo: "/ta-logo.jpeg",
    title: "Research Associate",
    time: "10.2022 - 01.2024",
    descriptionEn:
      "Contributed to <span class='text-[#fc3113]'>~225% cumulative growth in user activity</span> through research-driven website improvements. Conducted competitive SEO research and development, improving rankings for competitive keywords by an accumulated <span class='text-[#fc3113]'>600%</span>.",
    descriptionJa:
      "データ分析および競合SEO調査に基づくWebサイト改善により、累積約<span class='text-[#fc3113]'>225%</span>のユーザーアクティビティ成長に貢献。競争性の高いキーワードに対するSEO施策を設計・実行し、検索順位を累積<span class='text-[#fc3113]'>600%</span>向上させました。",
    skills: ["Java", "JavaScript", "HTML", "CSS", "SEO"],
    locationEn: ["New York, USA"],
    locationJa: ["米国・ニューヨーク"],
    category: "professional",
  },
  {
    id: "3",
    company: "Presidential Communications Office",
    link: "https://pco.gov.ph/",
    logo: "/pco-logo.png",
    title: "Web Deployment & Multimedia Head • Admin Assistant I",
    time: "04.2021 - 04.2022",
    descriptionEn:
      "Designed and deployed official government websites full stack, reaching <span class='text-[#fc3113]'>12M+ page views</span>. Led a small team of developers in producing official multimedia web content for nationwide engagement.",
    descriptionJa:
      "公式政府Webサイトをフルスタックで設計・構築し、<span class='text-[#fc3113]'>1,200万以上</span>のページビューを達成。小規模な開発チームをリードし、全国向けの公式マルチメディアWebコンテンツの制作を統括しました。",
    skills: ["Node.js", "JavaScript", "HTML", "CSS", "Adobe Suite", "Figma"],
    locationEn: ["Philippines"],
    locationJa: ["フィリピン"],
    category: "professional",
  },
  {
    id: "4",
    company: "Baton Technologies Inc.",
    link: "https://hellobaton.com/",
    logo: "/baton-logo.jpeg",
    title: "Technical Specialist • Product Developer",
    time: "01.2022 - 06.2022",
    descriptionEn:
      "Led technical onboarding and account design for B2B SaaS clients, developing <span class='text-[#fc3113]'>custom core product workflows</span>. Diagnosed and <span class='text-[#fc3113]'>resolved production issues</span> accross client accounts (API failures, misconfigurations, automation breaks).",
    descriptionJa:
      "B2B SaaSクライアント向けにテクニカルオンボーディングおよびアカウント設計を主導し、中核プロダクトの<span class='text-[#fc3113]'>カスタムワークフロー</span>を構築。API障害、設定不備、自動化の停止などの本番環境トラブルを診断し、<span class='text-[#fc3113]'>迅速に解決</span>しました。",
    skills: ["JavaScript", "API Integration", "HTML", "CSS"],
    locationEn: ["New York, USA"],
    locationJa: ["米国・ニューヨーク"],
    category: "professional",
  },
  {
    id: "5",
    company: "Microbial Services and Research Laboratory",
    link: "https://nsri.upd.edu.ph/labs/mrsl/",
    logo: "/mrsl-logo.jpeg",
    title: "Web & Data Engineering Intern",
    time: "06.2024 - 08.2024",
    descriptionEn:
      "Automated data workflows using JavaScript and SQL, <span class='text-[#fc3113]'>reducing laboratory service delivery time by 300%</span>. Worked with researchers to translate data and workflow requirements into maintainable automation scripts.",
    descriptionJa:
      "JavaScriptおよびSQLを用いてデータワークフローを自動化し、検査サービスの提供時間を<span class='text-[#fc3113]'>300%</span>短縮。研究者と連携し、データおよび業務要件を保守性の高い自動化スクリプトへと落とし込みました。",
    skills: ["JavaScript", "SQL", "HTML", "CSS"],
    locationEn: ["Natural Sciences Research Institute, Philippines"],
    locationJa: ["フィリピン大学 自然科学研究所"],
    category: "academic",
  },
  {
    id: "6",
    company: "National Center for Transport Studies",
    link: "https://ncts.upd.edu.ph/",
    logo: "/ncts-logo.png",
    title: "Simulation Engineer & Researcher (Thesis)",
    time: "07.2024 - 07.2025",
    descriptionEn:
      "Designed and implemented a simulation system modeling tricycle demand, routing, and dispatch under real-world urban constraints. Built deterministic simulation models to evaluate tradeoffs between fleet size, vehicle routing, terminal placement, and passenger wait times. <span class='text-[#fc3113]'>Published simulation and findings as contribution to national trasport initiative</span>.",
    descriptionJa:
      "都市部の実環境制約を考慮した三輪車需要・経路・配車をモデル化するシミュレーションシステムを設計・実装。車両台数、経路設計、ターミナル配置、乗客待ち時間のトレードオフを評価する決定論的シミュレーションモデルを構築しました。<span class='text-[#fc3113]'>本シミュレーションおよび研究成果を国家交通政策への提言として発表</span>。",
    skills: ["Python", "JavaScript", "HTML", "CSS"],
    locationEn: ["University of the Philippines, Philippines"],
    locationJa: ["フィリピン大学"],
    category: "academic",
  },
];

const categories = ["all", "academic", "freelance", "professional"] as const;
export type ExperienceCategory = (typeof categories)[number];

const getStartDateKey = (time: string): number => {
  const [start] = time.split(" - ");
  const [monthStr, yearStr] = start.split(".");
  const month = parseInt(monthStr ?? "", 10);
  const year = parseInt(yearStr ?? "", 10);

  if (Number.isNaN(month) || Number.isNaN(year)) {
    return 0;
  }

  return year * 12 + month;
};

const categoryLabels: Record<Language, Record<ExperienceCategory, string>> = {
  en: {
    all: "all",
    academic: "academic",
    freelance: "freelance",
    professional: "professional",
  },
  ja: {
    all: "すべて",
    academic: "アカデミック",
    freelance: "フリーランス",
    professional: "プロフェッショナル",
  },
};

export default function Experience({
  selectedCategory = "all",
  language,
}: {
  selectedCategory?: ExperienceCategory;
  language: Language;
}) {
  const [activeCategory, setActiveCategory] =
    useState<ExperienceCategory>(selectedCategory);
  const [expandedIds, setExpandedIds] = useState<string[]>([]);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

  useEffect(() => {
    setActiveCategory(selectedCategory);
  }, [selectedCategory]);

  const toggleExpanded = (id: string) => {
    setExpandedIds((current) =>
      current.includes(id)
        ? current.filter((existingId) => existingId !== id)
        : [...current, id],
    );
  };

  const visibleExperiences = experiences
    .filter(
      (experience) =>
        activeCategory === "all" || experience.category === activeCategory,
    )
    .sort((a, b) => {
      const delta = getStartDateKey(a.time) - getStartDateKey(b.time);
      return sortDirection === "asc" ? delta : -delta;
    });

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-center mx-4 gap-x-8 gap-y-3">
        <div className="flex flex-wrap justify-center gap-x-2 gap-y-1 sm:gap-y-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() =>
                setActiveCategory((current) => (current === cat ? "all" : cat))
              }
              className={[
                "text-xs rounded-full px-2 py-1 whitespace-nowrap transition-color duration-300",
                "border border-transparent",
                activeCategory === cat
                  ? "text-(--fg) border-(--fg)"
                  : "text-(--fg-40) hover:text-(--fg)",
              ].join(" ")}
            >
              {categoryLabels[language][cat]}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() =>
            setSortDirection((current) => (current === "asc" ? "desc" : "asc"))
          }
          aria-label={
            sortDirection === "asc"
              ? "Sort by start date (descending)"
              : "Sort by start date (ascending)"
          }
          className="text-(--fg-40) hover:text-(--fg) transition-colors duration-300"
        >
          {sortDirection === "asc" ? (
            <SortAscendingIcon size={16} weight="regular" />
          ) : (
            <SortDescendingIcon size={16} weight="regular" />
          )}
        </button>
      </div>

      <div className="mx-4 grid gap-4">
        {visibleExperiences.map((experience) => {
          const isExpanded = expandedIds.includes(experience.id);

          return (
            <article
              key={experience.id}
              onClick={() => toggleExpanded(experience.id)}
              className={[
                "relative flex flex-col items-center gap-3 rounded-lg p-4 transition-colors duration-500 cursor-pointer",
                "bg-(--surface-70) border border-(--border-10)",
                "hover:border-(--border-24) hover:bg-(--bg)",
                "sm:flex-row sm:items-start sm:gap-4",
                isExpanded && "border-(--border-24) bg-(--bg)",
              ].join(" ")}
            >
              <p
                className={[
                  "order-1 text-[10px] uppercase tracking-wide text-(--fg-50)",
                  "sm:order-3 sm:absolute sm:right-4 sm:top-3",
                ].join(" ")}
              >
                {experience.time}
              </p>

              <div className="order-2 shrink-0 sm:order-1">
                <a href={experience.link}>
                  <img
                    src={experience.logo}
                    alt={experience.company}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                </a>
              </div>

              <div className="order-3 flex flex-col flex-1 items-center text-center sm:order-2 sm:items-start sm:text-left">
                <h3 className="text-sm font-semibold text-(--fg) hover:underline">
                  <a href={experience.link}>{experience.company}</a>
                </h3>

                <p className="text-xs text-(--fg-80)">
                  {experience.title}
                </p>

                <p className="text-xs text-(--fg-80) italic">
                  {(language === "ja"
                    ? experience.locationJa
                    : experience.locationEn
                  ).join(" • ")}
                </p>

                <div
                  className={[
                    "w-full overflow-hidden transition-[max-height] duration-300",
                    isExpanded ? "max-h-96" : "max-h-0",
                  ].join(" ")}
                >
                  <p
                    className="text-xs text-(--fg-80) border-l border-(--border-24) pl-2 my-2 text-left"
                    dangerouslySetInnerHTML={{
                      __html:
                        language === "ja"
                          ? experience.descriptionJa
                          : experience.descriptionEn,
                    }}
                  />
                  <div className="mt-2 flex flex-wrap gap-1 justify-center sm:justify-start">
                    {experience.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-(--pill-bg) px-2 py-0.5 text-[10px] text-(--pill-fg)"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
