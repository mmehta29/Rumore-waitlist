"use client";
import { motion, useReducedMotion, easeInOut } from "framer-motion";

export default function HeroAurora({ className = "" }: { className?: string }) {
    const prefersReducedMotion = useReducedMotion();

    const float = (d = 12) => ({
        transition: {
            duration: prefersReducedMotion ? 0 : d,
            repeat: Infinity,
            repeatType: "mirror" as const,
            ease: easeInOut, // <— changed
        },
    });

    return (
        <div className={`relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 ${className}`}>
            <div className="pointer-events-none absolute inset-0 opacity-[0.04] [background:radial-gradient(circle_at_10%_-10%,white_0%,transparent_40%),radial-gradient(circle_at_110%_120%,white_0%,transparent_50%)]" />
            <div className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(60%_60%_at_50%_40%,black,transparent)]">
                <motion.div
                    className="absolute -top-32 left-1/3 h-64 w-64 rounded-full bg-fuchsia-500/30 blur-3xl mix-blend-screen"
                    animate={{ x: [0, 50, -30, 0], y: [0, -20, 25, 0] }}
                    {...float(12)}
                />
                <motion.div
                    className="absolute top-10 left-10 h-64 w-64 rounded-full bg-indigo-500/25 blur-3xl mix-blend-screen"
                    animate={{ x: [0, -40, 20, 0], y: [0, 30, -15, 0] }}
                    {...float(10)}
                />
                <motion.div
                    className="absolute -bottom-24 right-0 h-64 w-64 rounded-full bg-emerald-500/25 blur-3xl mix-blend-screen"
                    animate={{ x: [0, 20, -40, 0], y: [0, -15, 30, 0] }}
                    {...float(14)}
                />
            </div>

            <div className="relative grid place-items-center px-8 py-24 text-center">
                <h1 className="text-4xl font-semibold tracking-tight">Rumore Waitlist</h1>
                <p className="mt-3 max-w-xl text-white/70">Be first in line.</p>
            </div>
        </div>
    );
}
