"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, easeOut } from "framer-motion";

export default function InitialLoadOverlay() {
    const [visible, setVisible] = useState(true);
    const prefersReducedMotion = useReducedMotion();

    useEffect(() => {
        const handleLoaded = () => setVisible(false);
        if (document.readyState === "complete") {
            requestAnimationFrame(handleLoaded);
        } else {
            window.addEventListener("load", handleLoaded);
            return () => window.removeEventListener("load", handleLoaded);
        }
    }, []);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    key="overlay"
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{
                        duration: prefersReducedMotion ? 0 : 0.6,
                        ease: easeOut, // <— changed
                    }}
                    className="fixed inset-0 z-[9999] grid place-items-center bg-black text-white"
                    aria-label="Loading"
                >
                    {/* Your animation component here */}
                </motion.div>
            )}
        </AnimatePresence>
    );
}
