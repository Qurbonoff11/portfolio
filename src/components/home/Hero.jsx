import { useMemo } from "react";
import { motion } from "motion/react";
import Terminal from "../common/Terminal";
import useTyping from "../../hooks/useTyping";
import { splitTags } from "../../utils/text";

export default function Hero({ profile: p, skills }) {
  const typed = useTyping(`"${p.name}"`, 110, 700);

  const json = useMemo(() => {
    const top = skills.flatMap((g) => splitTags(g.items).slice(0, 1)).slice(0, 3);
    return JSON.stringify({ name: p.fullName, role: p.role, location: p.location, skills: top }, null, 2);
  }, [p, skills]);

  return (
    <header id="about" className="relative border-b border-line">
      <div className="grid-bg absolute inset-0" />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-accent/25 to-transparent" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-2">
        <div>
          {p.available && (
            <p className="mb-6 flex items-center gap-2 text-[11px] text-ok">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute h-full w-full animate-ping rounded-full bg-ok" />
                <span className="h-1.5 w-1.5 rounded-full bg-ok" />
              </span>
              open to work
            </p>
          )}
          <h1 className="text-4xl font-bold leading-tight text-white/90 md:text-5xl">
            <span className="text-accent2">const</span> developer <span className="text-white/60">=</span>
            <br />
            <span className="caret">{typed}</span>
          </h1>
          <p className="mt-6 text-xs text-white/35">// {p.tagline}</p>
          <p className="mt-4 max-w-md text-xs leading-6 text-white/55">{p.bio}</p>
          <div className="mt-8 flex gap-3 text-xs">
            <motion.a whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} href="#projects" className="rounded bg-accent px-4 py-2.5 font-medium text-white">
              $ view --projects
            </motion.a>
            <motion.a whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} href="#contact" className="rounded border border-line px-4 py-2.5">
              $ contact --email
            </motion.a>
          </div>
        </div>

        <motion.div initial={{ opacity: 0, x: 40, rotate: 1.5 }} animate={{ opacity: 1, x: 0, rotate: 0 }} transition={{ delay: 0.4, duration: 0.8 }}>
          <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
            <Terminal title={`${p.name.toLowerCase()}@dev:~`} className="shadow-2xl shadow-accent/20">
              <div className="p-5 text-[11px] leading-5">
                <p className="text-white/50">$ cat about.json</p>
                <pre className="mt-3 whitespace-pre-wrap text-accent2/90">{json}</pre>
                <p className="caret mt-3 text-white/50">$ </p>
              </div>
            </Terminal>
          </motion.div>
        </motion.div>
      </div>
    </header>
  );
}
