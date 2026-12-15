import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Reveal from "../common/Reveal";
import Terminal from "../common/Terminal";
import AutoHeight from "../common/AutoHeight";
import { submitMessage } from "../../firebase/messagesService";

const EMPTY = { name: "", role: "", text: "", website: "" }; // website = honeypot (botlar uchun tuzoq)
const COOLDOWN_MS = 2 * 60 * 1000;
const LAST_KEY = "msg-last-sent";

const readLast = () => {
  try {
    return Number(localStorage.getItem(LAST_KEY) || 0);
  } catch {
    return 0;
  }
};
const writeLast = () => {
  try {
    localStorage.setItem(LAST_KEY, String(Date.now()));
  } catch {}
};

const view = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.18 },
};

function Idle({ onOpen }) {
  return (
    <motion.div key="idle" {...view} className="p-6">
      <h2 className="text-lg font-bold text-accent2">
        &gt; Let's Build Something
      </h2>
      <p className="mt-3 text-xs leading-6 text-white/50">
        Got a project idea or want to collaborate? I'm always open to
        interesting conversations.
      </p>
      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={onOpen}
        className="mt-6 rounded bg-accent px-4 py-2.5 text-xs font-medium text-white"
      >
        $ send --message
      </motion.button>
    </motion.div>
  );
}

function Sent({ onClose }) {
  return (
    <motion.div key="sent" {...view} className="p-6">
      <h2 className="text-lg font-bold text-ok">✓ Message sent</h2>
      <p className="mt-3 text-xs leading-6 text-white/50">
        Rahmat! Fikringiz admin tasdiqlagandan keyin "What People Say" bo'limida
        paydo bo'ladi.
      </p>
      <button
        onClick={onClose}
        className="mt-6 rounded border border-line px-4 py-2.5 text-xs hover:border-accent"
      >
        $ close
      </button>
    </motion.div>
  );
}

function Form({ form, setForm, sending, error, onSubmit, onCancel, email }) {
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  return (
    <motion.form
      key="form"
      {...view}
      onSubmit={onSubmit}
      className="space-y-4 p-6"
    >
      <h2 className="text-lg font-bold text-accent2">&gt; New message</h2>

      <label className="block">
        <span className="mb-1 block text-[10px] text-white/40">name *</span>
        <input
          className="input"
          required
          maxLength={60}
          value={form.name}
          onChange={set("name")}
          placeholder="Ismingiz"
          autoFocus
        />
      </label>
      <label className="block">
        <span className="mb-1 block text-[10px] text-white/40">
          role (ixtiyoriy)
        </span>
        <input
          className="input"
          maxLength={80}
          value={form.role}
          onChange={set("role")}
          placeholder="Masalan: Founder, Studio Loop"
        />
      </label>
      <label className="block">
        <span className="mb-1 flex justify-between text-[10px] text-white/40">
          <span>message * (kamida 10 belgi)</span>
          <span>{form.text.length}/500</span>
        </span>
        <textarea
          className="input resize-none"
          rows={4}
          required
          minLength={10}
          maxLength={500}
          value={form.text}
          onChange={set("text")}
          placeholder="Fikringiz yoki taklifingiz..."
        />
      </label>

      {/* Honeypot: odamga ko'rinmaydi */}
      <input
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
        value={form.website}
        onChange={set("website")}
      />

      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-[11px] text-red-400"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>

      <div className="flex flex-wrap items-center gap-3 text-xs">
        <motion.button
          whileTap={{ scale: 0.96 }}
          disabled={sending}
          className="rounded bg-accent px-4 py-2.5 font-medium text-white disabled:opacity-60"
        >
          {sending ? "$ sending..." : "$ submit --message"}
        </motion.button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded border border-line px-4 py-2.5 hover:border-accent"
        >
          esc
        </button>
        <a
          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto text-[10px] text-white/30 hover:text-accent2"
        >
          yoki email orqali →
        </a>
      </div>
    </motion.form>
  );
}

export default function Contact({ email }) {
  const [mode, setMode] = useState("idle"); // idle | form | sending | sent
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState("");

  const close = () => {
    setMode("idle");
    setError("");
  };

  const submit = async (e) => {
    e.preventDefault();
    if (form.website) {
      setMode("sent");
      return;
    } // bot: jimgina "yuborildi" deymiz
    if (Date.now() - readLast() < COOLDOWN_MS) {
      setError("Iltimos, bir necha daqiqadan keyin qayta yuboring.");
      return;
    }
    setMode("sending");
    setError("");
    try {
      await submitMessage({
        name: form.name.trim(),
        role: form.role.trim(),
        text: form.text.trim(),
      });
      writeLast();
      setForm(EMPTY);
      setMode("sent");
    } catch {
      setError("Yuborib bo'lmadi. Internetni tekshirib, qayta urinib ko'ring.");
      setMode("form");
    }
  };

  const current = mode === "idle" ? "idle" : mode === "sent" ? "sent" : "form";

  return (
    <section id="contact" className="mx-auto max-w-lg">
      <Reveal>
        <Terminal
          title={current === "idle" ? "contact" : "contact — new-message"}
        >
          <AutoHeight>
            <AnimatePresence mode="wait" initial={false}>
              {current === "idle" && <Idle onOpen={() => setMode("form")} />}
              {current === "form" && (
                <Form
                  form={form}
                  setForm={setForm}
                  sending={mode === "sending"}
                  error={error}
                  onSubmit={submit}
                  onCancel={close}
                  email={email}
                />
              )}
              {current === "sent" && <Sent onClose={close} />}
            </AnimatePresence>
          </AutoHeight>
        </Terminal>
      </Reveal>
    </section>
  );
}
