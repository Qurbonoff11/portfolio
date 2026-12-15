import { motion } from "motion/react";

const LINKS = ["about", "projects", "contact"];

export default function Navbar({ profile }) {
  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-30 border-b border-line bg-bg/80 backdrop-blur"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3 text-xs">
        <span className="font-bold text-accent2">&gt;_ {profile.name.toLowerCase()}</span>
        <div className="flex items-center gap-5 text-white/50">
          {LINKS.map((s) => (
            <a key={s} href={`#${s}`} className="transition-colors hover:text-accent2">~/{s}</a>
          ))}
          <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-accent2">gh</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-accent2">in</a>
        </div>
      </div>
    </motion.nav>
  );
}
