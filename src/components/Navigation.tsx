import { useEffect, useState } from "react";
import { TranslateIcon, SunIcon } from "@phosphor-icons/react";

export default function Navigation({ activeSection, onSectionChange }) {
  const [hasBorder, setHasBorder] = useState(false);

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
        "sticky top-0 mx-auto w-full px-4 bg-black/40 backdrop-blur-sm z-100",
        hasBorder ? "border-b border-white/10" : "border-b border-transparent",
      ].join(" ")}
    >
      <header className="py-4 sm:py-8 gap-8">
        <div className="flex flex-row justify-center gap-8">
          <nav className="flex gap-4 text-sm ">
            <button
              className="text-white/40 hover:text-white transition-colors duration-300"
              onClick={() => onSectionChange("about")}
            >
              about
            </button>
            <button
              className="text-white/40 hover:text-white transition-colors duration-300"
              onClick={() => onSectionChange("experience")}
            >
              experience
            </button>
            <button
              className="text-white/40 hover:text-white transition-colors duration-300"
              onClick={() => onSectionChange("projects")}
            >
              projects
            </button>
          </nav>
          <div className="flex flex-row gap-4 items-center">
            <TranslateIcon
              size={16}
              weight="regular"
              className="text-white/40 hover:text-white transition-colors duration-300"
            />
            <SunIcon
              size={16}
              weight="regular"
              className="text-white/40 hover:text-white transition-colors duration-300"
            />
          </div>
        </div>
      </header>
    </div>
  );
}
