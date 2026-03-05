import { useEffect, useState } from "react";
import { MoonIcon, SunIcon, TranslateIcon } from "@phosphor-icons/react";
import { useTheme } from "../theme/ThemeProvider";
import type { Language } from "../App";

export default function Navigation({
  activeSection,
  onSectionChange,
  language,
  onLanguageToggle,
}: {
  activeSection: "about" | "experience" | "projects";
  onSectionChange: (section: "about" | "experience" | "projects") => void;
  language: Language;
  onLanguageToggle: () => void;
}) {
  const [hasBorder, setHasBorder] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const navLabels: Record<
    Language,
    Record<"about" | "experience" | "projects", string>
  > = {
    en: { about: "about", experience: "experience", projects: "projects" },
    ja: { about: "自己紹介", experience: "経歴", projects: "プロジェクト" },
  };

  useEffect(() => {
    const handleScroll = () => {
      setHasBorder(window.scrollY > 0);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      className={[
        "sticky top-0 mx-auto w-full px-4 backdrop-blur-sm z-100",
        "bg-(--surface-40)",
        hasBorder
          ? "border-b border-(--border-10)"
          : "border-b border-transparent",
      ].join(" ")}
    >
      <header className="py-4 gap-8">
        <div className="flex flex-row justify-center gap-8">
          <nav className="flex gap-4 text-sm ">
            <button
              className={[
                "transition-colors duration-300",
                activeSection === "about"
                  ? "text-(--fg)"
                  : "text-(--fg-40) hover:text-(--fg)",
              ].join(" ")}
              onClick={() => onSectionChange("about")}
            >
              {navLabels[language].about}
            </button>
            <button
              className={[
                "transition-colors duration-300",
                activeSection === "experience"
                  ? "text-(--fg)"
                  : "text-(--fg-40) hover:text-(--fg)",
              ].join(" ")}
              onClick={() => onSectionChange("experience")}
            >
              {navLabels[language].experience}
            </button>
            <button
              className={[
                "transition-colors duration-300",
                activeSection === "projects"
                  ? "text-(--fg)"
                  : "text-(--fg-40) hover:text-(--fg)",
              ].join(" ")}
              onClick={() => onSectionChange("projects")}
            >
              {navLabels[language].projects}
            </button>
          </nav>
          <div className="flex flex-row gap-4 items-center">
            <button
              type="button"
              onClick={onLanguageToggle}
              aria-label={
                language === "en"
                  ? "Switch language to Japanese"
                  : "Switch language to English"
              }
              className="text-(--fg-40) hover:text-(--fg) transition-colors duration-300"
            >
              <TranslateIcon size={16} weight={"regular"} />
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Switch to light theme"
                  : "Switch to dark theme"
              }
              className="text-(--fg-40) hover:text-(--fg) transition-colors duration-300"
            >
              {theme === "dark" ? (
                <MoonIcon size={16} weight={"regular"} />
              ) : (
                <SunIcon size={16} weight={"regular"} />
              )}
            </button>
          </div>
        </div>
      </header>
    </div>
  );
}
