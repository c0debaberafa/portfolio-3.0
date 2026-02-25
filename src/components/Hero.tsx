import {
  GithubLogoIcon,
  LinkedinLogoIcon,
  EnvelopeSimpleIcon,
  XLogoIcon,
  DiscordLogoIcon,
  FacebookLogoIcon,
  InstagramLogoIcon,
} from "@phosphor-icons/react";

export default function Hero() {
  return (
    <section className="flex-1 flex items-start py-8">
      <div className="mx-auto flex max-w-4xl items-center gap-4 xs:gap-10 px-4 flex-col sm:flex-row">
        <div className="rounded-full bg-slate-700 h-32 w-32" />
        <div className="text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl font-semibold md:text-6xl pb-2">
            Rafa Partosa
          </h1>
          <div className="flex items-center sm:items-start flex-col md:flex-row gap-1 sm:gap-2">
            <div className="flex flex-row gap-2">
              <GithubLogoIcon
                className="text-white/40 hover:text-white transition-colors"
                size={24}
                weight="regular"
              />
              <LinkedinLogoIcon
                className="text-white/40 hover:text-white transition-colors"
                size={24}
                weight="regular"
              />
              <XLogoIcon
                className="text-white/40 hover:text-white transition-colors"
                size={24}
                weight="regular"
              />
              <DiscordLogoIcon
                className="text-white/40 hover:text-white transition-colors"
                size={24}
                weight="regular"
              />
              <FacebookLogoIcon
                className="text-white/40 hover:text-white transition-colors"
                size={24}
                weight="regular"
              />
              <InstagramLogoIcon
                className="text-white/40 hover:text-white transition-colors"
                size={24}
                weight="regular"
              />
            </div>
            <div className="flex flex-row justify-center items-center text-white/40 hover:text-white transition-colors gap-1">
              <EnvelopeSimpleIcon className="" size={24} weight="regular" />
              <span className="text-md">rafa@tora.media</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
