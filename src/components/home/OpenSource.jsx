import { useRef, useState } from "react";
import { useInView } from "motion/react";
import Reveal from "../common/Reveal";
import SectionHeading from "../common/SectionHeading";
import useGithubContributions from "../../hooks/useGithubContributions";

// Rang darajalari: 0 (bo'sh) → 4 (eng yorqin)
const HEAT = ["#1c1c2a", "#3f3790", "#5b4fd0", "#7a6cf5", "#b1a3ff"];
const levelOf = (n) => (n >= 10 ? 4 : n >= 6 ? 3 : n >= 3 ? 2 : n >= 1 ? 1 : 0);
const formatDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

const PLACEHOLDER = Array.from({ length: 26 * 7 }, () => ({ count: 0 }));

/*
 * Tezlik uchun:
 *  - katak animatsiyasi va hover — faqat CSS (JS/React qayta render yo'q)
 *  - tooltip — bitta umumiy element (har katakda alohida emas)
 */
function ContributionGrid({ username }) {
  const { cells, total, loading, error } = useGithubContributions(username);
  const gridRef = useRef(null);
  const inView = useInView(gridRef, { once: true, margin: "-40px" });
  const [tip, setTip] = useState(null);

  const showTip = (e, d, i) => {
    if (!d.date) return;
    const el = e.currentTarget;
    setTip({ d, col: Math.floor(i / 7), left: el.offsetLeft + el.offsetWidth / 2, top: el.offsetTop });
  };

  const tipTransform = (col) =>
    col < 4 ? "translate(-10px, calc(-100% - 8px))"
    : col > 20 ? "translate(calc(-100% + 10px), calc(-100% - 8px))"
    : "translate(-50%, calc(-100% - 8px))";

  return (
    <div className="rounded-lg border border-line bg-panel p-5">
      <div className="mb-4 flex items-center justify-between text-[11px] text-white/50">
        <p>$ git log --contributions --last-6-months</p>
        {!loading && !error && <span className="text-accent2">{total} contributions</span>}
      </div>

      {error ? (
        <p className="py-10 text-center text-[11px] text-white/30">GitHub ma'lumotini yuklab bo'lmadi</p>
      ) : (
        <div className="relative" onMouseLeave={() => setTip(null)}>
          <div ref={gridRef} className="grid grid-flow-col grid-rows-7 gap-1">
            {(loading ? PLACEHOLDER : cells).map((d, i) =>
              d === null ? (
                <i key={i} className="aspect-square" />
              ) : (
                <i
                  key={i}
                  onMouseEnter={(e) => showTip(e, d, i)}
                  className="aspect-square rounded-[2px] transition-transform duration-100 hover:z-10 hover:scale-125"
                  style={{
                    background: HEAT[levelOf(d.count)],
                    ...(inView ? { animation: `cell-in .35s ease-out ${(i % 60) * 8}ms backwards` } : { opacity: 0 }),
                  }}
                />
              )
            )}
          </div>

          {tip && (
            <div
              className="tip-in pointer-events-none absolute z-30 whitespace-nowrap rounded-md border border-accent/40 bg-bg px-2.5 py-1.5 text-[10px] shadow-lg shadow-accent/20"
              style={{ left: tip.left, top: tip.top, transform: tipTransform(tip.col) }}
            >
              <span className="font-bold text-accent2">
                {tip.d.count} {tip.d.count === 1 ? "contribution" : "contributions"}
              </span>
              <span className="text-white/40"> · {formatDate(tip.d.date)}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function OpenSource({ activity, githubUser }) {
  return (
    <section>
      <SectionHeading n="04">Open Source</SectionHeading>
      <Reveal>
        <div className="grid gap-4 md:grid-cols-[1.3fr_1fr]">
          <ContributionGrid username={githubUser} />
          <div className="rounded-lg border border-line bg-panel p-5 text-[11px] leading-5">
            <p className="mb-4 text-white/50">$ recent --activity</p>
            {activity.map((a, i) => (
              <div key={i} className="mb-4 last:mb-0">
                <p className="font-bold text-white/85">{a.title}</p>
                <p className="text-white/40">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
