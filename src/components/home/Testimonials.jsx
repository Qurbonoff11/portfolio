import Reveal from "../common/Reveal";
import SectionHeading from "../common/SectionHeading";
import useApprovedMessages from "../../hooks/useApprovedMessages";
import { initials } from "../../utils/text";

export default function Testimonials({ testimonials }) {
  const approved = useApprovedMessages();
  const all = [...testimonials, ...approved.map(({ name, role, text }) => ({ name, role, text }))];

  return (
    <section>
      <SectionHeading n="05">What People Say</SectionHeading>
      <div className="grid gap-4 md:grid-cols-3">
        {all.map((t, i) => (
          <Reveal key={i} delay={(i % 3) * 0.08}>
            <div className="flex h-full flex-col rounded-lg border border-line bg-panel p-5">
              <span className="text-2xl leading-none text-accent">"</span>
              <p className="mt-2 flex-1 break-words text-xs leading-6 text-white/65">{t.text}</p>
              <div className="mt-5 flex items-center gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent/30 text-[10px] text-accent2">{initials(t.name)}</span>
                <div className="min-w-0">
                  <p className="truncate text-xs text-white/85">{t.name}</p>
                  {t.role && <p className="truncate text-[10px] text-white/30">{t.role}</p>}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
