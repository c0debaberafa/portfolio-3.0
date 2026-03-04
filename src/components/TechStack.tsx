import { useState } from "react";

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

export default function TechStack() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof categories)[number]>("all");

  const visibleItems =
    activeCategory === "all"
      ? techItems
      : techItems.filter((item) => item.categories.includes(activeCategory));

  return (
    <section className="max-w-3xl flex flex-col w-full items-center justify-center  bg-black py-2">
      <h2 className="text-sm text-white/80">my tech stack</h2>
      <div className="mb-2 flex flex-wrap items-center justify-center mx-8">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={[
              "text-xs rounded-full px-2 py-1 whitespace-nowrap transition-color duration-300",
              activeCategory === cat
                ? "text-white"
                : "text-white/40 hover:text-white",
            ].join(" ")}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="relative w-full max-w-4xl">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-black via-black/80 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black via-black/80 to-transparent" />

        <div className="overflow-x-auto overflow-y-hidden w-full no-scrollbar scroll-smooth">
          <div className="flex flex-row gap-2 min-w-full justify-center">
            {visibleItems.map(({ name, img }) => (
              <div
                key={name}
                className="shrink-0 w-12 aspect-square flex items-center justify-center rounded-lg hover:scale-125 transition-all duration-300"
                title={name}
              >
                <img src={img} alt={name} className="h-8 w-8 object-contain" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
