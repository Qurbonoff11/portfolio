import { motion } from "motion/react";
import Reveal from "../common/Reveal";
import SectionHeading from "../common/SectionHeading";
import { splitTags } from "../../utils/text";

export default function TechStack({ skills }) {
  return (
    <section>
      <SectionHeading n="01">Tech Stack</SectionHeading>
      <div className="grid gap-4 md:grid-cols-3">
        {skills.map((g, i) => (
          <Reveal key={i} delay={i * 0.08}>
            <div className="h-full rounded-lg border border-line bg-panel p-5">
              <p className="mb-4 flex items-center gap-2 text-[11px] text-white/60">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" /> {g.group}
              </p>
              <div className="flex flex-wrap gap-2">
                {splitTags(g.items).map((t) => (
                  <motion.span
                    key={t}
                    whileHover={{ y: -3, scale: 1.05 }}
                    className="cursor-default rounded border border-line bg-bg px-2.5 py-1 text-[11px] hover:border-accent/50 hover:text-accent2"
                  >
                    {t}
                  </motion.span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
