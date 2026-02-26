import { useState } from "react";
import ParticlesBackground from "./components/ParticlesBackground";
import Navigation from "./components/Navigation";
import Hero from "./sections/Hero";
import Footer from "./components/Footer";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";

function App() {
  const [activeSection, setActiveSection] = useState<
    "about" | "experience" | "projects"
  >("about");

  return (
    <div className="min-h-screen  text-white flex flex-col">
      <ParticlesBackground />
      <div className="z-10 mx-auto w-full min-h-screen flex flex-col max-w-3xl">
        <Navigation
          activeSection={activeSection}
          onSectionChange={setActiveSection}
        />
        <div className="flex-1 py-8 w-full">
          {activeSection === "about" && <Hero />}
          {activeSection === "experience" && <Experience />}
          {activeSection === "projects" && <Projects />}
        </div>
        <Footer />
      </div>
    </div>
  );
}

export default App;
