import {
  GithubLogoIcon,
  LinkedinLogoIcon,
  EnvelopeSimpleIcon,
  XLogoIcon,
  DiscordLogoIcon,
  FacebookLogoIcon,
  InstagramLogoIcon,
} from "@phosphor-icons/react";

import heroimg from "../assets/me.jpg";

export default function HeroContact() {
  const socials = [
    {
      name: "GitHub",
      href: "https://github.com/c0debaberafa",
      icon: GithubLogoIcon,
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/rafa-partosa/",
      icon: LinkedinLogoIcon,
    },
    { name: "X", href: "https://x.com/toramatsu__", icon: XLogoIcon },
    {
      name: "Discord",
      href: "https://discord.com/users/rivermouth",
      icon: DiscordLogoIcon,
    },
    {
      name: "Facebook",
      href: "https://facebook.com/rafa.partosa",
      icon: FacebookLogoIcon,
    },
    {
      name: "Instagram",
      href: "https://instagram.com/paparafafaf",
      icon: InstagramLogoIcon,
    },
  ];

  const sharedIconProps = {
    size: 24,
    weight: "regular" as const,
  };

  return (
    <div className="mx-auto flex max-w-3xl items-center px-4 flex-col sm:flex-row gap-2 sm:gap-8">
      <img src={heroimg} className="rounded-full h-32 w-32" />
      <div className="text-center md:text-left ">
        <h1 className="text-3xl font-bold md:text-6xl pb-2">Rafa Partosa</h1>
        <div className="flex items-center sm:items-start flex-col md:flex-row gap-1 md:gap-2">
          <div className="flex flex-row gap-2">
            {socials.map(({ name, href, icon: Icon }) => (
              <a key={name} href={href} target="_blank" rel="noreferrer">
                <Icon
                  {...sharedIconProps}
                  className="text-[color:var(--fg-40)] hover:text-[color:var(--fg)] transition-colors duration-300"
                />
              </a>
            ))}
          </div>
          <div className="flex flex-row justify-center items-center text-[color:var(--fg-40)] hover:text-[color:var(--fg)] transition-colors duration-300 gap-1">
            <EnvelopeSimpleIcon className="" size={24} weight="regular" />
            <span className="text-md">rafa@tora.media</span>
          </div>
        </div>
      </div>
    </div>
  );
}
