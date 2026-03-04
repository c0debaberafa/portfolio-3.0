import { useState } from "react";
interface Experience {
  id: string;
  company: string;
  link: string;
  logo: string;
  title: string;
  description: string;
  time: string;
  skills: string[];
  location: string[];
  category: string;
}

const experiences: Experience[] = [
  {
    id: "1",
    company: "Tora Media",
    link: "",
    logo: "/tora-orange.png",
    title: "Frontend, Creative Lead",
    time: "06.2023 - 06.2025",
    description:
      "Rebuilt lightweight frontend systems powering <span class='text-[#fc3113]'>2,000+ monthly client interactions</span>. Designed scalable content systems clients could independently manage. Directed creative production for digital assets, generating <span class='text-[#fc3113]'>1.5M+ views</span>.",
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
    location: ["Malaysia", "Philippines", "Singapore"],
    category: "freelance",
  },
  {
    id: "2",
    company: "TechnologyAdvice",
    link: "https://technologyadvice.com/",
    logo: "/ta-logo.jpeg",
    title: "Research Associate",
    time: "10.2022 - 01.2024",
    description:
      "Designed and optimized reusable frontend components for high-traffic pages. Conducted competitive SEO research and development, improving rankings for competitive keywords by an accumulated <span class='text-[#fc3113]'>600%</span>. Contributed to an estimated <span class='text-[#fc3113]'>22-30% uplift in user engagement</span>.",
    skills: ["JavaScript", "HTML", "CSS", "SEO"],
    location: ["New York, USA"],
    category: "professional",
  },
  {
    id: "3",
    company: "Presidential Communications Office",
    link: "https://pco.gov.ph/",
    logo: "/pco-logo.png",
    title: "Admin Assistant I",
    time: "04.2021 - 04.2022",
    description:
      "Coordinated and deployed official government websites, reaching <span class='text-[#fc3113]'>12M+ page views</span>. Led a small team in producing official multimedia web content for nationwide engagement.",
    skills: ["JavaScript", "HTML", "CSS", "Adobe Suite"],
    location: ["Philippines"],
    category: "professional",
  },
  {
    id: "4",
    company: "Baton Technologies Inc.",
    link: "https://hellobaton.com/",
    logo: "/baton-logo.jpeg",
    title: "Product Developer Specialist",
    time: "01.2022 - 06.2022",
    description:
      "Coordinated and deployed official government websites, reaching <span class='text-[#fc3113]'>12M+ page views</span>. Led a small team in producing official multimedia web content for nationwide engagement.",
    skills: ["JavaScript", "HTML", "CSS"],
    location: ["New York, USA"],
    category: "professional",
  },
  {
    id: "5",
    company: "Microbial Services and Research Laboratory",
    link: "https://nsri.upd.edu.ph/labs/mrsl/",
    logo: "/mrsl-logo.jpeg",
    title: "Product Developer Specialist",
    time: "06.2024 - 08.2024",
    description:
      "Coordinated and deployed official government websites, reaching <span class='text-[#fc3113]'>12M+ page views</span>. Led a small team in producing official multimedia web content for nationwide engagement.",
    skills: ["JavaScript", "HTML", "CSS"],
    location: ["Philippines"],
    category: "academic",
  },
  {
    id: "6",
    company: "National Center for Transport Studies",
    link: "https://ncts.upd.edu.ph/",
    logo: "/ncts-logo.png",
    title: "Simulation Developer & Researcher",
    time: "06.2024 - 07.2025",
    description:
      "Coordinated and deployed official government websites, reaching <span class='text-[#fc3113]'>12M+ page views</span>. Led a small team in producing official multimedia web content for nationwide engagement.",
    skills: ["JavaScript", "HTML", "CSS"],
    location: ["Philippines"],
    category: "academic",
  },
];

const categories = ["all", "academic", "freelance", "professional"];

export default function Experience() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof categories)[number]>("all");

  const visibleExperiences = experiences
    .filter(
      (experience) =>
        activeCategory === "all" || experience.category === activeCategory,
    )
    .sort((a, b) => a.time.localeCompare(b.time));

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-center mx-4 bg-black/80">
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

      <div className="mx-4 grid gap-4">
        {visibleExperiences.map((experience) => (
          <article
            key={experience.id}
            className="relative flex gap-4 rounded-lg bg-black/70 p-4 border border-white/10 hover:border-white/24 hover:bg-black transition-colors duration-500"
          >
            <p className="absolute right-4 top-3 text-[10px] uppercase tracking-wide text-white/50">
              {experience.time}
            </p>

            <div className="shrink-0">
              <a href={experience.link}>
                <img
                  src={experience.logo}
                  alt={experience.company}
                  className="h-12 w-12 rounded-full object-cover"
                />
              </a>
            </div>

            <div className="flex flex-col gap-1">
              <a href={experience.link}>
                <h3 className="text-sm font-semibold text-white hover:underline">
                  {experience.company}
                </h3>
              </a>
              <p className="text-xs text-white/60">{experience.title}</p>

              <p className="text-xs text-white/70">
                {experience.location.join(" • ")}
              </p>

              {/* <div className="mt-2 flex flex-wrap gap-1">
                {experience.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-white/70"
                  >
                    {skill}
                  </span>
                ))}
              </div> */}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
