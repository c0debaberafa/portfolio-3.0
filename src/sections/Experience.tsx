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
}

export default function Experience() {
  const experiences: Experience[] = [
    {
      id: "1",
      company: "Tora Media",
      link: "",
      logo: "/tora-white.png",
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
    },
  ];
  return <></>;
}
