import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

/** Ichidagi kontent o'zgarganda balandlik silliq animatsiya bilan o'zgaradi */
export default function AutoHeight({ children }) {
  const ref = useRef(null);
  const [height, setHeight] = useState("auto");

  useEffect(() => {
    const ro = new ResizeObserver(([entry]) => setHeight(entry.contentRect.height));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);

  return (
    <motion.div initial={false} animate={{ height }} transition={{ duration: 0.35, ease: "easeInOut" }} className="overflow-hidden">
      <div ref={ref}>{children}</div>
    </motion.div>
  );
}
