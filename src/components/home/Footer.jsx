import { Link } from "react-router-dom";

export default function Footer({ profile }) {
  return (
    <footer className="border-t border-line py-8 text-center text-[11px] text-white/30">
      <span>&gt;_ {profile.name.toLowerCase()} — {profile.footer}</span>
      {/* Yashirin admin havolasi */}
      <Link to="/admin" className="ml-1 opacity-0 select-none" aria-label="admin">·</Link>
    </footer>
  );
}
