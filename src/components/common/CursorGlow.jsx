import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

/** Sichqoncha ortidan yuruvchi yorug'lik */
export default function CursorGlow() {
  const x = useMotionValue(-300);
  const y = useMotionValue(-300);
  const sx = useSpring(x, { stiffness: 120, damping: 20 });
  const sy = useSpring(y, { stiffness: 120, damping: 20 });

  useEffect(() => {
    const move = (e) => { x.set(e.clientX - 200); y.set(e.clientY - 200); };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-0 h-[400px] w-[400px] rounded-full"
      style={{ x: sx, y: sy, background: "radial-gradient(circle, #7c6cf01f, transparent 65%)" }}
    />
  );
}
