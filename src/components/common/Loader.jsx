import { useEffect, useState } from "react";
import { motion } from "motion/react";
import Terminal from "./Terminal";

const STEPS = ["initializing portfolio...", "connecting to firebase", "fetching portfolio/main"];

/**
 * Yuklanish sahifasi.
 * ready=true bo'lganda progress 100% ga yetadi, keyin parda ikkiga bo'linib ochiladi:
 *  - onReveal: ochilish boshlanganda (shu paytda sayt mount qilinadi)
 *  - onFinish: animatsiya tugagach (loader olib tashlanadi)
 */
export default function Loader({ ready, onReveal, onFinish }) {
  const [progress, setProgress] = useState(0);
  const [steps, setSteps] = useState(1);
  const [phase, setPhase] = useState("loading"); // loading | exit

  // Progress sekin-asta 90% gacha, ready bo'lsa 100%
  useEffect(() => {
    if (ready) { setProgress(100); return; }
    const id = setInterval(() => setProgress((p) => p + (90 - p) * 0.07), 90);
    return () => clearInterval(id);
  }, [ready]);

  // Terminal qatorlari ketma-ket chiqadi
  useEffect(() => {
    if (steps >= STEPS.length) return;
    const t = setTimeout(() => setSteps((s) => s + 1), 450);
    return () => clearTimeout(t);
  }, [steps]);

  // Ma'lumot kelgach: 100% ni ko'rsatib, keyin ochilish
  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(() => { setPhase("exit"); onReveal(); }, 550);
    return () => clearTimeout(t);
  }, [ready, onReveal]);

  const exiting = phase === "exit";
  const ease = [0.76, 0, 0.24, 1];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" role="status" aria-label="Yuklanmoqda">
      {/* Yuqori va pastki parda */}
      <motion.div
        className="absolute inset-x-0 top-0 h-1/2 border-b border-accent/40 bg-bg"
        animate={{ y: exiting ? "-100%" : 0 }}
        transition={{ duration: 0.8, ease, delay: exiting ? 0.25 : 0 }}
      >
        <div className="grid-bg absolute inset-0 opacity-60" />
      </motion.div>
      <motion.div
        className="absolute inset-x-0 bottom-0 h-1/2 bg-bg"
        animate={{ y: exiting ? "100%" : 0 }}
        transition={{ duration: 0.8, ease, delay: exiting ? 0.25 : 0 }}
        onAnimationComplete={() => exiting && onFinish()}
      >
        <div className="absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-accent/20 to-transparent" />
      </motion.div>

      {/* Markaziy kontent */}
      <motion.div
        className="absolute inset-0 grid place-items-center px-6"
        animate={exiting ? { opacity: 0, scale: 0.92 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
      >
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-sm">
          <p className="mb-4 text-center text-sm font-bold text-accent2">
            &gt;_ portfolio<span className="caret" />
          </p>

          <Terminal title="boot.sh" className="shadow-2xl shadow-accent/20">
            <div className="space-y-1.5 p-5 text-[11px] leading-5">
              {STEPS.slice(0, steps).map((line, i) => (
                <motion.p key={line} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="text-white/55">
                  <span className="text-accent2">$</span> {line}
                  {i < steps - 1 || ready ? <span className="ml-2 text-ok">✓</span> : <span className="ml-2 animate-pulse text-white/30">…</span>}
                </motion.p>
              ))}
              {ready && (
                <motion.p initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="text-ok">
                  ✓ data loaded
                </motion.p>
              )}

              <div className="pt-3">
                <div className="h-1 overflow-hidden rounded-full bg-line">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-accent to-accent2 shadow-[0_0_12px_#7c6cf0]"
                    animate={{ width: `${progress}%` }}
                    transition={{ ease: "easeOut", duration: 0.3 }}
                  />
                </div>
                <p className="mt-2 text-right text-[10px] text-white/30">{Math.round(progress)}%</p>
              </div>
            </div>
          </Terminal>
        </motion.div>
      </motion.div>
    </div>
  );
}
