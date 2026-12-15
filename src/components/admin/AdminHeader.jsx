import { useRef } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";

export default function AdminHeader({ email, dirty, saving, message, onSave, onExport, onImport, onReset, onLogout }) {
  const fileRef = useRef(null);
  const btn = "rounded border border-line px-3 py-1.5 hover:border-accent";

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 className="text-lg font-bold text-accent2">&gt;_ admin</h1>
        <p className="text-[10px] text-white/30">{email}</p>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-[11px]">
        <AnimatePresence>
          {message && (
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-ok">
              {message}
            </motion.span>
          )}
        </AnimatePresence>
        {dirty && <span className="text-amber-400">● saqlanmagan o'zgarishlar</span>}

        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={onSave}
          disabled={!dirty || saving}
          className="rounded bg-accent px-3 py-1.5 font-medium text-white disabled:opacity-40"
        >
          {saving ? "Saqlanmoqda..." : "Saqlash"}
        </motion.button>
        <button onClick={onExport} className={btn}>export</button>
        <button onClick={() => fileRef.current.click()} className={btn}>import</button>
        <input ref={fileRef} type="file" accept="application/json" hidden onChange={onImport} />
        <button onClick={onReset} className={`${btn} text-red-400/80`}>reset</button>
        <Link to="/" className={btn}>saytni ko'rish</Link>
        <button onClick={onLogout} className="px-2 text-white/40 hover:text-white">chiqish</button>
      </div>
    </div>
  );
}
