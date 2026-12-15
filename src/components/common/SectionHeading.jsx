import { motion } from "motion/react";
import Reveal from "./Reveal";

export default function SectionHeading({ n, children }) {
  return (
    <Reveal>
      <div className="mb-10 flex items-center gap-4">
        <span className="text-xs text-white/30">{n}.</span>
        <h2 className="text-xl font-bold text-accent2">{children}</h2>
        <motion.span
          className="h-px flex-1 origin-left bg-line"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        />
      </div>
    </Reveal>
  );
}
