import type { ExperienceCategory } from "../sections/Experience";
import type { Language } from "../App";

export default function HeroWriteup({
  language,
  onExperienceCategoryClick,
  onProjectsClick,
}: {
  language: Language;
  onExperienceCategoryClick: (category: ExperienceCategory) => void;
  onProjectsClick: () => void;
}) {
  return (
    <div className="max-w-3xl">
      <div className="w-full py-8 px-16 text-xs text-(--fg-80) bg-(--bg)">
        {language === "ja" ? (
          <>
            <p>
              12歳のときにプログラミングを始めて以来、コードを書くことはずっと私を魅了し続けています。私にとってそれは、現代における“超能力”に最も近いものです。壁に呪文のような文字を書き連ねるだけで、コンピュータが複雑な処理を実行してくれる――その感覚はいまでも不思議で、心を動かされます。
            </p>
            <br />
            <p>
              少し大げさに聞こえるかもしれませんが、この小さな好奇心こそが、私をこの奥深く広大な分野での長いキャリアへと導いてくれました。そして、困難に直面したときにも、私を支え続けてきた原点でもあります。
            </p>
            <br />
            <p>
              初めて「Hello World」を書いてから14年。フィリピン大学でコンピュータサイエンスの学士号を取得し、これまでに{" "}
              <button
                type="button"
                onClick={() => onExperienceCategoryClick("academic")}
                className="text-[#fc3113] hover:underline"
              >
                研究
              </button>
              、{" "}
              <button
                type="button"
                onClick={() => onExperienceCategoryClick("freelance")}
                className="text-[#fc3113] hover:underline"
              >
                フリーランス
              </button>
              、{" "}
              <button
                type="button"
                onClick={() => onExperienceCategoryClick("professional")}
                className="text-[#fc3113] hover:underline"
              >
                プロフェッショナル開発
              </button>
              と、さまざまな立場で経験を積んできました。しかしどの役割においても、12歳の頃の自分を忘れたことはありません。コードを書くとき、私は常にあの原点の火を大切にしています。尽きることのない好奇心、国境を越えた協働への姿勢、そして“呪文を書く”ことへの純粋な情熱です。
            </p>
            <br />
            <p>
              現在は東京を拠点に、
              <button
                type="button"
                onClick={onProjectsClick}
                className="text-[#fc3113] hover:underline"
              >
                AIプロダクトの開発
              </button>
              に取り組んでいます。現在は、日々の内省を支援するAIジャーナル「Constellate」を開発中です。
            </p>
          </>
        ) : (
          <>
            <p>
              Since I started programming at 12 years old, code has always
              fascinated me. To me, it's the closest thing we have to a
              superpower in the modern world -- the ability to scribble runes
              onto a wall and make a computer perform complex tasks is
              incredible.
            </p>
            <br />
            <p>
              That might seem a little funny, but it was this funny little
              fascination that eventually drove me to pursue a lifelong career
              in this incredibly deep and vast field. It's also what's kept me
              going when things have gotten challenging, as they always do.
            </p>
            <br />
            <p>
              A lot's changed in the 14 years since I first wrote my first
              "Hello World" program. I now hold a bachelor's degree in computer
              science from the University of the Philippines, and have worn
              quite a few hats in my time as an{" "}
              <button
                type="button"
                onClick={() => onExperienceCategoryClick("academic")}
                className="text-[#fc3113] hover:underline"
              >
                academic
              </button>
              ,{" "}
              <button
                type="button"
                onClick={() => onExperienceCategoryClick("freelance")}
                className="text-[#fc3113] hover:underline"
              >
                freelance
              </button>
              , and{" "}
              <button
                type="button"
                onClick={() => onExperienceCategoryClick("professional")}
                className="text-[#fc3113] hover:underline"
              >
                professional
              </button>{" "}
              developer. But in every role I've played, I've remained true to
              the 12-year-old me. Whenever I code, I carry that original spark
              with me -- one of fascinated curiosity, borderless collaboration,
              and relentless pursuit of rune-scribbling.
            </p>
            <br />
            <p>
              Today I'm based in Tokyo, and{" "}
              <button
                type="button"
                onClick={onProjectsClick}
                className="text-[#fc3113] hover:underline"
              >
                exploring building AI products
              </button>{" "}
              as a full-stack developer. I'm currently working on Constellate,
              an AI-assisted journal for daily self-reflection.{" "}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
