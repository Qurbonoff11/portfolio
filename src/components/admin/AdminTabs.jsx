import { motion } from "motion/react";
import { TABS } from "./adminConfig";

export default function AdminTabs({ active, onChange, badges = {} }) {
  return (
    <div className="mb-6 flex flex-wrap gap-1 border-b border-line">
      {TABS.map(([key, label]) => (
        <button key={key} onClick={() => onChange(key)} className="relative px-3 py-2 text-xs text-white/50 hover:text-white">
          <span className={active === key ? "text-accent2" : ""}>{label}</span>
          {badges[key] > 0 && (
            <span className="ml-1.5 rounded-full bg-amber-400 px-1.5 py-0.5 text-[9px] font-bold text-black">{badges[key]}</span>
          )}
          {active === key && <motion.span layoutId="tab-underline" className="absolute inset-x-0 -bottom-px h-px bg-accent" />}
        </button>
      ))}
    </div>
  );
}
