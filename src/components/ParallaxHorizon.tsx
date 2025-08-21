"use client";
import { useScroll, useTransform, motion } from "framer-motion";

export default function ParallaxHorizon() {
  const { scrollY } = useScroll();

  // numeric transforms
  const y = useTransform(scrollY, [0, 400], [0, 40]);
  const blurPx = useTransform(scrollY, [0, 400], [24, 10]);

  // convert number -> CSS string (typed)
  const filter = useTransform(blurPx, (b: number) => `blur(${b}px)`);

  return (
    <>
      <motion.div
        style={{ y, filter }}
        className="pointer-events-none absolute inset-0 -z-20"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(80% 55% at 50% 30%, rgba(138,92,255,0.25) 0%, transparent 60%)",
          }}
        />
      </motion.div>

      <motion.div
        style={{ y }}
        className="pointer-events-none absolute inset-x-0 bottom-[-20vh] -z-20"
      >
        <div className="h-[45vh] rounded-[50%] bg-black/80 blur-2xl" />
      </motion.div>
    </>
  );
}
