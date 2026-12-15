import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useData } from "../context/DataContext";
import { ACTIONS } from "../context/portfolioReducer";
import useAuth from "../hooks/useAuth";
import useAdminMessages from "../hooks/useAdminMessages";
import LoginForm from "../components/admin/LoginForm";
import AdminHeader from "../components/admin/AdminHeader";
import AdminTabs from "../components/admin/AdminTabs";
import ProfileEditor from "../components/admin/ProfileEditor";
import ListEditor from "../components/admin/ListEditor";
import MessagesPanel from "../components/admin/MessagesPanel";

function Notice({ children }) {
  return <div className="grid min-h-screen place-items-center px-6 text-center text-xs text-white/50">{children}</div>;
}

export default function Admin() {
  const { user, ready, login, logout, configured } = useAuth();
  const { data, dispatch, status, dirty, saving, save } = useData();
  const { messages, error: messagesError } = useAdminMessages(Boolean(user));
  const pending = messages.filter((m) => !m.approved).length;
  const [tab, setTab] = useState("profile");
  const [message, setMessage] = useState("");

  const flash = (text) => { setMessage(text); setTimeout(() => setMessage(""), 2500); };

  // Saqlanmagan o'zgarish bilan sahifani yopishdan ogohlantirish
  useEffect(() => {
    if (!dirty) return;
    const warn = (e) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const handleSave = async () => flash((await save()) ? "Saqlandi ✓" : "Saqlab bo'lmadi (ruxsatni tekshiring)");

  const handleExport = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    Object.assign(document.createElement("a"), { href: url, download: "portfolio-data.json" }).click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    file.text().then((t) => {
      try { dispatch({ type: ACTIONS.LOAD, data: JSON.parse(t) }); flash("Yuklandi — Saqlash tugmasini bosing"); }
      catch { flash("Fayl noto'g'ri formatda"); }
    });
    e.target.value = "";
  };

  const handleReset = () => {
    if (window.confirm("Hamma ma'lumot boshlang'ich holatga qaytadi (saqlamaguncha Firestore o'zgarmaydi). Davom etasizmi?")) {
      dispatch({ type: ACTIONS.RESET });
    }
  };

  if (!configured || !import.meta.env.VITE_ADMIN_EMAIL) return <Notice>Firebase sozlanmagan. <br />.env faylga VITE_FIREBASE_* va VITE_ADMIN_EMAIL qiymatlarini kiriting.</Notice>;
  if (!ready) return <Notice>Tekshirilmoqda...</Notice>;
  if (!user) return <LoginForm onLogin={login} />;
  if (status === "loading") return <Notice>Ma'lumot yuklanmoqda...</Notice>;
  if (status === "error") return <Notice>Ma'lumotni o'qib bo'lmadi. Firestore rules va internetni tekshiring.</Notice>;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <AdminHeader
        email={user.email}
        dirty={dirty}
        saving={saving}
        message={message}
        onSave={handleSave}
        onExport={handleExport}
        onImport={handleImport}
        onReset={handleReset}
        onLogout={logout}
      />
      <AdminTabs active={tab} onChange={setTab} badges={{ messages: pending }} />
      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
          {tab === "profile" && <ProfileEditor />}
          {tab === "messages" && <MessagesPanel messages={messages} error={messagesError} />}
          {tab !== "profile" && tab !== "messages" && <ListEditor section={tab} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
