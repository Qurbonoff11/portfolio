import { motion } from "motion/react";
import Reveal from "../common/Reveal";
import SectionHeading from "../common/SectionHeading";
import Tag from "../common/Tag";
import { splitTags } from "../../utils/text";

export default function Projects({ projects }) {
  return (
    <section id="projects">
      <SectionHeading n="02">Featured Projects</SectionHeading>
      <div className="grid gap-4 md:grid-cols-3">
        {projects.map((pr, i) => (
          <Reveal key={i} delay={i * 0.08}>
            <motion.a
              href={pr.url}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -6, borderColor: "#7c6cf0" }}
              className="flex h-full flex-col rounded-lg border border-line bg-panel p-5"
            >
              <div className="flex justify-between text-xs">
                <span className="text-white/80">▭ {pr.name}</span>
                <span className="text-[10px] text-white/30">Public</span>
              </div>
              <p className="mt-4 flex-1 text-[11px] leading-5 text-white/50">{pr.desc}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">{splitTags(pr.tags).map((t) => <Tag key={t}>{t}</Tag>)}</div>
              <div className="mt-5 flex gap-4 text-[10px] text-white/40">
                <span><span className="mr-1 text-accent">●</span>{pr.lang}</span>
                <span>★ {pr.stars}</span>
                <span>⑂ {pr.forks}</span>
              </div>
            </motion.a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
