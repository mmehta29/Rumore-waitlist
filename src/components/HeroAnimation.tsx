"use client";

import { motion } from "framer-motion";

export default function HeroAnimation() {
    return (
        <div className="relative mx-auto mt-16 grid place-items-center">
            <motion.div
                className="relative h-40 w-40"
                initial={{ scale: 0.95, rotate: 0 }}
                animate={{ scale: 1, rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            >
                <div className="absolute inset-0 rounded-2xl border border-white/20" />
                <div className="absolute inset-3 rounded-2xl border border-white/30" />
                <div className="absolute inset-6 rounded-2xl border border-white/50" />
            </motion.div>
        </div>
    );
}
