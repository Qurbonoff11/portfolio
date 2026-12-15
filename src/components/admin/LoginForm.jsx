import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";

const ERRORS = {
  "auth/invalid-credential": "Parol noto'g'ri.",
  "auth/invalid-email": "Email formati noto'g'ri.",
  "auth/too-many-requests": "Juda ko'p urinish. Birozdan keyin qayta urinib ko'ring.",
};

export default function LoginForm({ onLogin }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    const code = await onLogin(password);
    setBusy(false);
    if (code) { setError(ERRORS[code] || "Kirishda xatolik. Qayta urinib ko'ring."); setPassword(""); }
  };

  return (
    <div className="grid min-h-screen place-items-center px-4">
      <motion.form
        onSubmit={submit}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm rounded-lg border border-line bg-panel p-6"
      >
        <p className="text-xs text-white/40">$ sudo admin --login</p>
        <input type="password" autoFocus required value={password} placeholder="parol" onChange={(e) => { setPassword(e.target.value); setError(""); }} className="input mt-5" />
        <AnimatePresence>
          {error && (
            <motion.p initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: [0, -6, 6, 0] }} exit={{ opacity: 0 }} className="mt-2 text-[11px] text-red-400">
              {error}
            </motion.p>
          )}
        </AnimatePresence>
        <button disabled={busy} className="mt-5 w-full rounded bg-accent py-2.5 text-xs font-medium text-white disabled:opacity-60">
          {busy ? "Tekshirilmoqda..." : "Kirish"}
        </button>
        <Link to="/" className="mt-4 block text-center text-[11px] text-white/30 hover:text-accent2">← saytga qaytish</Link>
      </motion.form>
    </div>
  );
}
