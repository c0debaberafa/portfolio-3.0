import HeroContact from "../components/HeroContact";
import HeroWriteup from "../components/HeroWriteup";
import TechStack from "../components/TechStack";

export default function Hero() {
  return (
    <section className="flex flex-col w-full items-center justify-center align-center gap-2 sm:gap-4 py-2">
      <HeroContact />
      <HeroWriteup />
      <TechStack />
    </section>
  );
}
