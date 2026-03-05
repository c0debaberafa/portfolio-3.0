import HeroContact from "../components/HeroContact";
import HeroWriteup from "../components/HeroWriteup";
import TechStack from "../components/TechStack";
import type { ExperienceCategory } from "./Experience";
import type { Language } from "../App";

export default function Hero({
  language,
  onExperienceCategoryClick,
  onProjectsClick,
}: {
  language: Language;
  onExperienceCategoryClick: (category: ExperienceCategory) => void;
  onProjectsClick: () => void;
}) {
  return (
    <section className="flex flex-col w-full items-center justify-center align-center gap-2 sm:gap-4 ">
      <HeroContact />
      <HeroWriteup
        language={language}
        onExperienceCategoryClick={onExperienceCategoryClick}
        onProjectsClick={onProjectsClick}
      />
      <TechStack language={language} />
    </section>
  );
}
