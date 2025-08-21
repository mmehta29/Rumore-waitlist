"use client";
import { motion } from "framer-motion";

export default function Aurora() {
    const common = "absolute blur-3xl rounded-full opacity-40 -z-20";
    return (
        <>
            {/* Purple blob */}
            <motion.div
                className={`${common} w-[60vw] h-[60vw] top-[-20vh] left-[-20vw]`}
                style={{ background: "radial-gradient(50% 50% at 50% 50%, #8a5cff 0%, transparent 60%)" }}
                animate={{ x: [0, 20, -10, 0], y: [0, -10, 10, 0] }}
                transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            />
            {/* Blue blob */}
            <motion.div
                className={`${common} w-[55vw] h-[55vw] bottom-[-25vh] right-[-15vw]`}
                style={{ background: "radial-gradient(50% 50% at 50% 50%, #5cc4ff 0%, transparent 60%)" }}
                animate={{ x: [0, -15, 10, 0], y: [0, 12, -8, 0] }}
                transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            />
            {/* Soft vignette so content pops */}
            <div className="pointer-events-none absolute inset-0 -z-30 bg-gradient-to-b from-[#0b0b14] via-[#0b0b14]/70 to-[#1a1333]" />
        </>
    );
}
