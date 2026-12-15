import { useEffect, useState } from "react";

// Custom hook: yozilish effekti
export default function useTyping(text, speed = 70, delay = 300) {
  const [out, setOut] = useState("");
  useEffect(() => {
    setOut("");
    let i = 0, id;
    const start = setTimeout(() => {
      id = setInterval(() => {
        i++;
        setOut(text.slice(0, i));
        if (i >= text.length) clearInterval(id);
      }, speed);
    }, delay);
    return () => { clearTimeout(start); clearInterval(id); };
  }, [text, speed, delay]);
  return out;
}
