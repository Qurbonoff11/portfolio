import Reveal from "../common/Reveal";
import SectionHeading from "../common/SectionHeading";
import Tag from "../common/Tag";
import { splitTags } from "../../utils/text";

export default function Experience({ experience }) {
  return (
    <section>
      <SectionHeading n="03">Experience</SectionHeading>
      <div className="relative space-y-10 border-l border-line pl-8">
        {experience.map((e, i) => (
          <Reveal key={i}>
            <span className="absolute -left-[5px] mt-1.5 h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_12px_#7c6cf0]" />
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-sm font-bold text-white/90">
                {e.title} <span className="font-normal text-accent2">@ {e.company}</span>
              </h3>
              <span className="text-[10px] text-white/30">{e.period}</span>
            </div>
            <p className="mt-2 max-w-3xl text-xs leading-6 text-white/50">{e.desc}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">{splitTags(e.tags).map((t) => <Tag key={t}>{t}</Tag>)}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
