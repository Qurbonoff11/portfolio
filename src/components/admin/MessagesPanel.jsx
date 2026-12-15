import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { deleteMessage, setMessageApproved } from "../../firebase/messagesService";

const fmt = (ms) =>
  new Date(ms).toLocaleString("en-GB", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

function MessageCard({ m }) {
  const [busy, setBusy] = useState(false);

  const run = async (fn) => {
    setBusy(true);
    try { await fn(); } catch { window.alert("Amal bajarilmadi. Firestore rules va internetni tekshiring."); }
    setBusy(false);
  };

  const remove = () => {
    if (window.confirm(`"${m.name}" xabari butunlay o'chiriladi. Davom etasizmi?`)) run(() => deleteMessage(m.id));
  };

  const btn = "rounded border px-3 py-1.5 text-[11px] disabled:opacity-50";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -30 }}
      className={`rounded-lg border bg-panel p-4 ${m.approved ? "border-line" : "border-amber-400/40"}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-xs font-bold text-white/90">{m.name}</p>
          {m.role && <p className="text-[10px] text-white/40">{m.role}</p>}
        </div>
        <div className="text-right">
          <span className={`rounded px-2 py-0.5 text-[10px] ${m.approved ? "bg-ok/15 text-ok" : "bg-amber-400/15 text-amber-300"}`}>
            {m.approved ? "saytda ko'rinadi" : "kutilmoqda"}
          </span>
          <p className="mt-1 text-[10px] text-white/30">{fmt(m.createdMs)}</p>
        </div>
      </div>

      <p className="mt-3 whitespace-pre-wrap break-words text-xs leading-6 text-white/65">{m.text}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {m.approved ? (
          <button disabled={busy} onClick={() => run(() => setMessageApproved(m.id, false))} className={`${btn} border-line hover:border-accent`}>
            yashirish
          </button>
        ) : (
          <button disabled={busy} onClick={() => run(() => setMessageApproved(m.id, true))} className={`${btn} border-ok/50 text-ok hover:bg-ok/10`}>
            ✓ ruxsat berish
          </button>
        )}
        <button disabled={busy} onClick={remove} className={`${btn} border-red-400/40 text-red-400 hover:bg-red-400/10`}>
          o'chirish
        </button>
      </div>
    </motion.div>
  );
}

export default function MessagesPanel({ messages, error }) {
  if (error) {
    return <p className="rounded-lg border border-red-400/40 p-4 text-xs text-red-300">Xabarlarni o'qib bo'lmadi. Firestore rules'da <code>messages</code> qoidasi qo'shilganini tekshiring.</p>;
  }
  if (!messages.length) {
    return <p className="rounded-lg border border-dashed border-line p-8 text-center text-xs text-white/40">Hozircha xabarlar yo'q.</p>;
  }
  return (
    <div className="space-y-3">
      <AnimatePresence initial={false}>
        {messages.map((m) => <MessageCard key={m.id} m={m} />)}
      </AnimatePresence>
    </div>
  );
}
