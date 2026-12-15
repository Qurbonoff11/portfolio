import { useEffect, useState } from "react";
import { fetchApprovedMessages } from "../firebase/messagesService";

/** Tasdiqlangan fikrlar (xato bo'lsa jimgina bo'sh ro'yxat) */
export default function useApprovedMessages() {
  const [list, setList] = useState([]);
  useEffect(() => {
    let alive = true;
    fetchApprovedMessages().then((m) => alive && setList(m)).catch(() => {});
    return () => { alive = false; };
  }, []);
  return list;
}
