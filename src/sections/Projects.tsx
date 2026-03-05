import { GithubLogoIcon, PlayIcon } from "@phosphor-icons/react";
import type { ReactNode } from "react";
import type { Language } from "../App";

interface Project {
  id: string;
  title: string;
  time: string;
  preview: string;
  githubUrl: string;
  demoUrl?: string;
  subheader: string;
  descriptionEn: ReactNode;
  descriptionJa: ReactNode;
  skills: string[];
}

const projects: Project[] = [
  {
    id: "0",
    title: "Constellate AI",
    time: "11.2025",
    preview: "/constellate.png",
    githubUrl: "https://github.com/c0debaberafa/constellate",
    demoUrl: "https://constellate-ecru.vercel.app/",
    subheader:
      "An AI journal-based daily reflection companion. Designed for stream of thought writing first, AI insights next.",
    descriptionEn:
      "What began as a passion-project of mine turned into a startup proof-of-concept. Designed with the philosophy of the Artist's Way by Julia Cameron in mind, it is intended to help the users reconnect with themselves through a zen-typing journaling experience, augmented by AI insights into to the user's mental landscape. It currently supports journal summaries, annotations, and insights provided by an LLM, as well as a continuously evolving user profile that updates with every entry.",
    descriptionJa: (
      <>
        <p>
          個人プロジェクトとして始まったConstellateは、現在スタートアップのPoC（概念実証）へと発展しました。The
          Artist’s Wayの思想に着想を得て設計されており、禅的なタイピング体験を通じてユーザーが自分自身と再び向き合うことを目指しています。AIがユーザーの思考や感情の傾向を分析し、内省を支援します。
        </p>
        <br />
        <p>
          現在は、ジャーナル要約、アノテーション、LLMによるインサイト生成に加え、エントリーごとに進化し続けるユーザープロファイル機能を実装しています。
        </p>
      </>
    ),
    skills: ["React", "Next.js", "TypeScript", "Gemini", "Neon", "Prisma"],
  },
  {
    id: "1",
    title: "Trike Sim Dashboard",
    time: "08.2025",
    preview: "/trike-sim.png",
    githubUrl: "https://github.com/c0debaberafa/trike-sim-dashboard-demo",
    demoUrl: "https://trike-sim-dashboard-demo.vercel.app/",
    subheader:
      "Your voice-first AI companion for intentional self-reflection and life engineering.",
    descriptionEn:
      "As an extension of my project with the National Commission on Transport Studies, I developed a responsive trike simulation dashboard to allow for frame-by-frame analysis of simulation data. Built with a modular Vue 3 + Pinia architecture, the dashboard integrates dynamic event logs, passenger/tricycle status tracking, and parameter tuning through reactive state management, enabling researchers to visualize transport dynamics and optimize fleet configurations.",
    descriptionJa: (
      <p>
        国家交通関連プロジェクトの発展として、シミュレーションデータをフレーム単位で分析可能なレスポンシブ・ダッシュボードを開発しました。Vue
        3 + Piniaによるモジュラーアーキテクチャで構築し、動的イベントログ、乗客・車両ステータストラッキング、リアクティブな状態管理によるパラメータ調整機能を統合。研究者が交通ダイナミクスを可視化し、最適な車両構成を検討できる環境を実現しました。
      </p>
    ),
    skills: ["Vue 3", "TypeScript", "Nuxt.js", "Pinia", "Playwright", "Vite"],
  },
  {
    id: "2",
    title: "Fred AI",
    time: "06.2025",
    preview: "/fred.png",
    githubUrl: "https://github.com/c0debaberafa/mirror",
    demoUrl: "https://fredai.xyz",
    subheader:
      "Your voice-first AI companion for intentional self-reflection and life engineering.",
    descriptionEn:
      "An AI-powered journaling app for engineering your life that turns your voice entries into personal insights. Designed for founders to supercharge productivity. Built with TypeScript, React, and OpenAI and Vapi integrations, Fred detects emotional patterns, tracks growth, and helps users reflect with intention. Winner of Stanford-affiliated ASES Manila’s “0 to 1” hackathon.",
    descriptionJa: (
      <>
        <p>
          人生設計を支援するAIジャーナリングアプリ。音声入力をパーソナルな洞察へと変換します。創業者やビルダーの生産性向上を目的に設計されており、TypeScript・Reactを基盤に、OpenAIおよびVapiを統合。
        </p>
        <br />
        <p>
          感情パターンの検出、成長のトラッキング、意図的な内省支援を通じて、ユーザーの自己理解を深めます。ASES
          Manila主催「0 to 1」ハッカソン優勝。
        </p>
      </>
    ),
    skills: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "TypeScript",
      "Supabase",
      "Drizzle ORM",
      "VAPI.ai",
      "Vercel",
    ],
  },
  {
    id: "3",
    title: "Traffic Modeling Simulation",
    time: "07.2025",
    preview: "/trike.png",
    githubUrl: "https://github.com/c0debaberafa/tricycle-simulation",
    subheader:
      "A traffic simulation tool that visualizes tricycle movement in Manila to support urban planning and local transport policy.",
    descriptionEn:
      "Here I led both simulation and frontend development of an agent-based system modeling tricycle productivity, terminal usage, and passenger wait times. Built in collaboration with the National Commission on Transport Services, the project aimed to improve their national traffic simulator by introducing localized dynamics for small-scale public vehicles.",
    descriptionJa: (
      <>
        <p>
          エージェントベースの交通シミュレーションシステムにおいて、シミュレーション設計およびフロントエンド開発を主導。三輪車の生産性、ターミナル利用率、乗客待ち時間をモデル化しました。
        </p>
        <br />
        <p>
          国家交通委員会との共同開発プロジェクトとして、小規模公共車両特有のローカルダイナミクスを導入し、既存の国家交通シミュレータの精度向上を目指しました。
        </p>
      </>
    ),
    skills: ["Python", "JavaScript", "NumPy", "Leaflet"],
  },
  {
    id: "4",
    title: "DevOS",
    time: "12.2024",
    preview: "/devos.png",
    githubUrl:
      "https://github.com/c0debaberafa/devos-decentralized-voting?tab=readme-ov-file",
    demoUrl: "https://devos-app.vercel.app/",
    subheader:
      "A traffic simulation tool that visualizes tricycle movement in Manila to support urban planning and local transport policy.",
    descriptionEn:
      "Designed as a transparent, permissioned voting system built on blockchain principles. Enabled secure, tamper-resistant election workflows by combining a web frontend, backend APIs and smart contract components. Key features include user role management, vote recording, encrypted ballot handling and real-time results data. Technologies used: Solidity (smart contracts), Web3/Ethereum or EVM-compatible chain, Node.js backend, React (or equivalent) UI, and REST APIs for orchestration.",
    descriptionJa: (
      <>
        <p>
          ブロックチェーン原理に基づく、透明性と権限制御を備えた投票システムとして設計。Webフロントエンド、バックエンドAPI、スマートコントラクトを組み合わせ、安全かつ改ざん耐性のある選挙ワークフローを実現しました。
        </p>
        <br />
        <p className="font-semibold">主な機能：</p>
        <ul className="list-disc pl-5">
          <li>ユーザーロール管理</li>
          <li>投票記録機能</li>
          <li>暗号化された投票処理</li>
          <li>リアルタイム結果表示</li>
        </ul>
        <br />
        <p>
          使用技術：Solidity（スマートコントラクト）、Ethereum / EVM互換チェーン、Node.js、React、REST API
        </p>
      </>
    ),
    skills: ["Solidity", "Ethereum", "Rust", "Node.js", "React"],
  },
  {
    id: "5",
    title: "PubTracker",
    time: "10.2021",
    preview: "/pubtracker.png",
    githubUrl: "https://github.com/c0debaberafa/pubtrackerbot",
    subheader:
      "A traffic simulation tool that visualizes tricycle movement in Manila to support urban planning and local transport policy.",
    descriptionEn:
      "A simple but effective script that I wrote to scrape Facebook publicity metrics, effectively reducing months of work into minutes of script runtime. Produced on behalf of the Engineering Student Council, and awarded Breakthrough Project of the Year. I believe they're still using it today.",
    descriptionJa: (
      <p>
        Facebookの広報指標を自動取得するスクリプトを開発し、数か月分の手作業集計を数分へと短縮。工学部学生評議会の依頼で制作され、「Breakthrough
        Project of the Year」を受賞しました。現在も継続利用されていると聞いています。
      </p>
    ),
    skills: ["Python", "BeautifulSoup", "Selenium", "Chromium"],
  },
];

export default function Projects({ language }: { language: Language }) {
  return (
    <section className="mx-4 grid gap-4 sm:grid-cols-2">
      {projects.map((project) => (
        <article
          key={project.id}
          className={[
            "rounded-lg p-4 transition-colors duration-500",
            "bg-(--surface-70) border border-(--border-10)",
            "hover:border-(--border-24) hover:bg-(--bg)",
          ].join(" ")}
        >
          <div className="relative overflow-hidden rounded-lg bg-(--surface-20)">
            <div className="aspect-video relative">
              <img
                src={project.preview}
                alt={`${project.title} preview`}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div className="mt-3 flex flex-col gap-2">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-(--fg) truncate">
                  {project.title}
                </h3>
                <p className="text-[10px] uppercase tracking-wide text-(--fg-50)">
                  {project.time}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-(--fg-40) hover:text-(--fg) transition-colors duration-300"
                >
                  <GithubLogoIcon weight="regular" size={16} />
                </a>
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-(--fg-40) hover:text-(--fg) transition-colors duration-300"
                  >
                    <PlayIcon weight="regular" size={16} />
                  </a>
                )}
              </div>
            </div>

            <div className="mt-1 flex flex-wrap gap-1">
              {project.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-(--pill-bg) px-2 py-0.5 text-[10px] text-(--pill-fg)"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="border-t border-(--border-10) pt-2">
              <div className="text-xs text-(--fg-80) leading-relaxed">
                {language === "ja" ? project.descriptionJa : project.descriptionEn}
              </div>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
