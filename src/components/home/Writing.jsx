import { motion } from "motion/react";
import Reveal from "../common/Reveal";
import SectionHeading from "../common/SectionHeading";
import Tag from "../common/Tag";

export default function Writing({ posts }) {
  return (
    <section>
      <SectionHeading n="06">Writing</SectionHeading>
      <div className="grid gap-4 md:grid-cols-3">
        {posts.map((b, i) => (
          <Reveal key={i} delay={i * 0.08}>
            <motion.article whileHover={{ y: -5 }} className="h-full rounded-lg border border-line bg-panel p-5">
              <Tag>{b.tag}</Tag>
              <h3 className="mt-4 text-sm font-bold leading-5 text-white/90">{b.title}</h3>
              <p className="mt-6 text-[10px] text-white/30">{b.date} · {b.read}</p>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
