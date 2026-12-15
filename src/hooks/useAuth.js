import { useCallback, useEffect, useState } from "react";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth, isFirebaseConfigured } from "../firebase/config";

const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL;

/** Firebase Auth holati: user, ready, login, logout */
export default function useAuth() {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(!isFirebaseConfigured);

  useEffect(() => {
    if (!auth) return;
    return onAuthStateChanged(auth, (u) => { setUser(u); setReady(true); });
  }, []);

  // Xato bo'lsa error code qaytaradi, muvaffaqiyatda null
  const login = useCallback(async (password) => {
    try {
      await signInWithEmailAndPassword(auth, ADMIN_EMAIL, password);
      return null;
    } catch (e) {
      return e.code || "unknown";
    }
  }, []);

  const logout = useCallback(() => signOut(auth), []);

  return { user, ready, login, logout, configured: isFirebaseConfigured };
}
