import { useEffect, useRef, useState } from "react";
import { useTheme } from "../theme/ThemeProvider";
import type { Language } from "../App";

const categories = [
  "all",
  "languages",
  "frontend",
  "backend",
  "tools",
  "ai/ml",
  "design",
  "db",
  "testing",
  "platform",
] as const;

type CategoryKey = (typeof categories)[number];

const techItems = [
  {
    name: "Python",
    img: "/techstack/python.svg",
    categories: ["backend", "languages", "ai/ml"],
  },
  {
    name: "C++",
    img: "/techstack/c-plus-plus.svg",
    categories: ["backend", "languages"],
  },
  {
    name: "Rust",
    img: "/techstack/rust-light.svg",
    categories: ["backend", "languages"],
  },
  {
    name: "HTML5",
    img: "/techstack/html5.svg",
    categories: ["frontend", "languages"],
  },
  {
    name: "CSS3",
    img: "/techstack/css3.svg",
    categories: ["frontend", "languages"],
  },
  {
    name: "Tailwind CSS",
    img: "/techstack/tailwindcss.svg",
    categories: ["frontend"],
  },
  {
    name: "JavaScript",
    img: "/techstack/javascript.svg",
    categories: ["frontend", "languages"],
  },
  {
    name: "TypeScript",
    img: "/techstack/typescript.svg",
    categories: ["frontend", "languages"],
  },
  {
    name: "Vue.js",
    img: "/techstack/vuejs.svg",
    categories: ["frontend"],
  },
  {
    name: "Nuxt.js",
    img: "/techstack/nuxtjs.svg",
    categories: ["frontend"],
  },
  {
    name: "React",
    img: "/techstack/reactjs.svg",
    categories: ["frontend"],
  },
  {
    name: "Vite",
    img: "/techstack/vitejs.svg",
    categories: ["frontend", "tools"],
  },
  {
    name: "Vitest",
    img: "/techstack/vitest.svg",
    categories: ["testing", "tools"],
  },
  {
    name: "Playwright",
    img: "/techstack/playwright.svg",
    categories: ["testing", "tools"],
  },
  {
    name: "Node.js",
    img: "/techstack/nodejs.svg",
    categories: ["backend"],
  },
  {
    name: "MySQL",
    img: "/techstack/mysql.svg",
    categories: ["db"],
  },
  {
    name: "Next.js",
    img: "/techstack/nextjs.svg",
    categories: ["frontend", "backend", "platform"],
  },
  {
    name: "Supabase",
    img: "/techstack/supabase.svg",
    categories: ["backend", "db", "platform"],
  },
  {
    name: "Vercel",
    img: "/techstack/vercel-light.svg",
    categories: ["platform", "tools"],
  },
  {
    name: "Apple",
    img: "/techstack/apple-light.svg",
    categories: ["tools"],
  },
  {
    name: "Linux",
    img: "/techstack/linux.svg",
    categories: ["tools", "platform"],
  },
  {
    name: "Git",
    img: "/techstack/git.svg",
    categories: ["tools"],
  },
  {
    name: "Figma",
    img: "/techstack/figma.svg",
    categories: ["design", "tools"],
  },
  {
    name: "Photoshop",
    img: "/techstack/photoshop.svg",
    categories: ["design", "tools"],
  },
  {
    name: "Lightroom",
    img: "/techstack/lightroom.svg",
    categories: ["design", "tools"],
  },
  {
    name: "Notion",
    img: "/techstack/notion.svg",
    categories: ["tools"],
  },
  {
    name: "Slack",
    img: "/techstack/slack.svg",
    categories: ["tools"],
  },
  {
    name: "Haskell",
    img: "/techstack/haskell.svg",
    categories: ["languages"],
  },
  {
    name: "Kotlin",
    img: "/techstack/kotlin.svg",
    categories: ["languages"],
  },
  {
    name: "OpenAI",
    img: "/techstack/chatgpt.svg",
    categories: ["ai/ml"],
  },
  {
    name: "Pinia",
    img: "/techstack/pinia.svg",
    categories: ["frontend"],
  },
  {
    name: "TensorFlow",
    img: "/techstack/tensorflow.svg",
    categories: ["ai/ml"],
  },
  {
    name: "PostgreSQL",
    img: "/techstack/postgresql.svg",
    categories: ["db"],
  },
  {
    name: "NumPy",
    img: "/techstack/numpy.svg",
    categories: ["ai/ml"],
  },
];

export default function TechStack({ language }: { language: Language }) {
  const { theme } = useTheme();
  const [activeCategory, setActiveCategory] =
    useState<CategoryKey>("all");
  const [displayCategory, setDisplayCategory] =
    useState<CategoryKey>("all");
  const [animPhase, setAnimPhase] = useState<"idle" | "out" | "in">("idle");

  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [atScrollStart, setAtScrollStart] = useState(true);
  const [atScrollEnd, setAtScrollEnd] = useState(true);

  const visibleItems =
    displayCategory === "all"
      ? techItems
      : techItems.filter((item) => item.categories.includes(displayCategory));

  const themedImg = (img: string) => {
    if (img === "/techstack/vercel-light.svg") {
      return theme === "light" ? "/techstack/vercel-dark.svg" : img;
    }
    if (img === "/techstack/apple-light.svg") {
      return theme === "light" ? "/techstack/apple-dark.svg" : img;
    }
    if (img === "/techstack/rust-light.svg") {
      return theme === "light" ? "/techstack/rust-dark.svg" : img;
    }
    return img;
  };

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const updateEdges = () => {
      const sl = el.scrollLeft;
      const cw = el.clientWidth;
      const sw = el.scrollWidth;

      setAtScrollStart(sl <= 1);
      setAtScrollEnd(sl + cw >= sw - 1);
    };

    updateEdges();
    el.addEventListener("scroll", updateEdges, { passive: true });
    window.addEventListener("resize", updateEdges, { passive: true });
    return () => {
      el.removeEventListener("scroll", updateEdges);
      window.removeEventListener("resize", updateEdges);
    };
  }, [displayCategory]);

  useEffect(() => {
    if (activeCategory === displayCategory) return;

    setAnimPhase("out");
    const t1 = window.setTimeout(() => {
      setDisplayCategory(activeCategory);
      setAnimPhase("in");
    }, 140);

    const t2 = window.setTimeout(() => {
      setAnimPhase("idle");
    }, 320);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [activeCategory, displayCategory]);

  const labels: Record<Language, Record<CategoryKey, string>> = {
    en: {
      all: "all",
      languages: "languages",
      frontend: "frontend",
      backend: "backend",
      tools: "tools",
      "ai/ml": "ai/ml",
      design: "design",
      db: "db",
      testing: "testing",
      platform: "platform",
    },
    ja: {
      all: "すべて",
      languages: "言語",
      frontend: "フロントエンド",
      backend: "バックエンド",
      tools: "ツール",
      "ai/ml": "AI・機械学習",
      design: "デザイン",
      db: "データベース",
      testing: "テスト",
      platform: "プラットフォーム",
    },
  };

  return (
    <section className="max-w-3xl flex flex-col w-full items-center justify-center bg-(--bg) py-2">
      <h2 className="text-sm text-(--fg-80) mb-2">
        {language === "ja" ? "技術スタック" : "my tech stack"}
      </h2>
      <div className="mb-2 flex flex-wrap items-center justify-center mx-8 gap-x-2 gap-y-1 sm:gap-y-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={[
              "text-xs px-2 py-1 whitespace-nowrap transition-color duration-300 rounded-full",
              "border border-transparent",
              activeCategory === cat
                ? "text-(--fg) border-(--fg)"
                : "text-(--fg-40) hover:text-(--fg)",
            ].join(" ")}
          >
            {labels[language][cat]}
          </button>
        ))}
      </div>
      <div className="relative w-full max-w-4xl">
        <div
          className={[
            "pointer-events-none absolute inset-y-0 left-0 w-16",
            "bg-linear-to-r from-(--bg) via-(--surface-80) to-transparent",
            "transition-opacity duration-200",
            atScrollStart ? "opacity-0" : "opacity-100",
          ].join(" ")}
        />
        <div
          className={[
            "pointer-events-none absolute inset-y-0 right-0 w-16",
            "bg-linear-to-l from-(--bg) via-(--surface-80) to-transparent",
            "transition-opacity duration-200",
            atScrollEnd ? "opacity-0" : "opacity-100",
          ].join(" ")}
        />

        <div
          ref={scrollerRef}
          className="overflow-x-auto overflow-y-hidden w-full no-scrollbar scroll-smooth"
        >
          <div
            className={[
              "flex flex-row gap-2 min-w-full justify-center",
              animPhase === "out"
                ? "techstack-anim techstack-leave"
                : animPhase === "in"
                  ? "techstack-anim techstack-enter"
                  : "",
            ].join(" ")}
          >
            {visibleItems.map(({ name, img }) => (
              <div
                key={name}
                className="shrink-0 w-12 aspect-square flex items-center justify-center rounded-lg hover:scale-125 transition-all duration-300"
                title={name}
              >
                <img
                  src={themedImg(img)}
                  alt={name}
                  className="h-8 w-8 object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
