import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "./config";

const docRef = () => doc(db, "portfolio", "main");

/** Firestore'dan portfolio ma'lumotini oladi (yo'q bo'lsa null). */
export async function fetchPortfolio() {
  if (!db) return null;
  const snap = await getDoc(docRef());
  return snap.exists() ? snap.data() : null;
}

/** Portfolio ma'lumotini saqlaydi (faqat admin yoza oladi — rules orqali). */
export function savePortfolio(data) {
  return setDoc(docRef(), data);
}

/** GitHub Actions yozgan contribution ma'lumoti (yo'q bo'lsa null). */
export async function fetchContributionsDoc() {
  if (!db) return null;
  const snap = await getDoc(doc(db, "portfolio", "contributions"));
  return snap.exists() ? snap.data() : null;
}
