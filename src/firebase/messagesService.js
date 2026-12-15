import {
  addDoc, collection, deleteDoc, doc, getDocs, onSnapshot, query, serverTimestamp, updateDoc, where,
} from "firebase/firestore";
import { db } from "./config";

const col = () => collection(db, "messages");

const toMs = (t) => (t?.toMillis ? t.toMillis() : Date.now());
const mapDoc = (d) => ({ id: d.id, ...d.data(), createdMs: toMs(d.data().createdAt) });

/** Tashrif buyuruvchi yuboradi: approved=false bo'lib tushadi (rules shuni majburlaydi). */
export function submitMessage({ name, role, text }) {
  if (!db) return Promise.reject(new Error("no-db"));
  return addDoc(col(), { name, role, text, approved: false, createdAt: serverTimestamp() });
}

/** Saytda ko'rinadigan, tasdiqlangan xabarlar (eskisi birinchi). */
export async function fetchApprovedMessages() {
  if (!db) return [];
  const snap = await getDocs(query(col(), where("approved", "==", true)));
  return snap.docs.map(mapDoc).sort((a, b) => a.createdMs - b.createdMs);
}

/** Admin: hamma xabarlar, jonli. Kutilayotganlar birinchi, keyin yangisi birinchi. */
export function subscribeMessages(onData, onError) {
  return onSnapshot(
    col(),
    (snap) =>
      onData(
        snap.docs.map(mapDoc).sort((a, b) => Number(a.approved) - Number(b.approved) || b.createdMs - a.createdMs)
      ),
    onError
  );
}

export const setMessageApproved = (id, approved) => updateDoc(doc(db, "messages", id), { approved });
export const deleteMessage = (id) => deleteDoc(doc(db, "messages", id));
