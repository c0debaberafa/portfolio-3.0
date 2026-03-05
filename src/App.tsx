import { useState } from "react";
import ParticlesBackground from "./components/ParticlesBackground";
import Navigation from "./components/Navigation";
import Hero from "./sections/Hero";
import Footer from "./components/Footer";
import Experience, { type ExperienceCategory } from "./sections/Experience";
import Projects from "./sections/Projects";

export type Language = "en" | "ja";

function App() {
  const [activeSection, setActiveSection] = useState<
    "about" | "experience" | "projects"
  >("about");

  const [experienceCategory, setExperienceCategory] =
    useState<ExperienceCategory>("all");

  const [language, setLanguage] = useState<Language>("en");

  const goToExperienceWithCategory = (category: ExperienceCategory) => {
    setExperienceCategory(category);
    setActiveSection("experience");
  };

  return (
    <div className="min-h-screen text-(--fg) flex flex-col">
      <ParticlesBackground />
      <Navigation
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        language={language}
        onLanguageToggle={() =>
          setLanguage((cur) => (cur === "en" ? "ja" : "en"))
        }
      />
      <div className="z-10 mx-auto w-full flex-1 flex flex-col max-w-3xl">
        <div className="flex-1 py-4 w-full">
          {activeSection === "about" && (
            <Hero
              language={language}
              onExperienceCategoryClick={goToExperienceWithCategory}
              onProjectsClick={() => setActiveSection("projects")}
            />
          )}
          {activeSection === "experience" && (
            <Experience
              selectedCategory={experienceCategory}
              language={language}
            />
          )}
          {activeSection === "projects" && <Projects language={language} />}
        </div>
        <Footer />
      </div>
    </div>
  );
}

export default App;
