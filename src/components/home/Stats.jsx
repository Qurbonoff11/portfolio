import { useRef } from "react";
import { useInView } from "motion/react";
import useCounter from "../../hooks/useCounter";

function Stat({ value, label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const shown = useCounter(value, inView);
  return (
    <div ref={ref} className="py-8 text-center">
      <div className="text-3xl font-medium text-accent2">{shown}</div>
      <div className="mt-2 text-[11px] text-white/35">{label}</div>
    </div>
  );
}

export default function Stats({ stats }) {
  return (
    <div className="relative border-b border-line">
      <div className="mx-auto grid max-w-6xl grid-cols-2 divide-line md:grid-cols-4 md:divide-x">
        {stats.map((s, i) => <Stat key={i} {...s} />)}
      </div>
    </div>
  );
}
