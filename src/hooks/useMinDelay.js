import { useEffect, useState } from "react";

/** ms o'tgandan keyin true bo'ladi (loader juda tez yo'qolib qolmasligi uchun) */
export default function useMinDelay(ms) {
  const [passed, setPassed] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setPassed(true), ms);
    return () => clearTimeout(t);
  }, [ms]);
  return passed;
}
