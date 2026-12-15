import { useEffect, useState } from "react";
import { subscribeMessages } from "../firebase/messagesService";
import { db } from "../firebase/config";

/** Admin uchun barcha xabarlar. enabled=false bo'lsa (login qilinmagan) ulanmaydi. */
export default function useAdminMessages(enabled) {
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!enabled || !db) return;
    setError(false);
    return subscribeMessages(setMessages, () => setError(true));
  }, [enabled]);

  return { messages, error };
}
