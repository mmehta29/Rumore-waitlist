"use client";
import { useMemo } from "react";

// tiny deterministic PRNG so SSR === client
function lcg(seed: number) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return () => (s = (s * 16807) % 2147483647) / 2147483647;
}
function seedFromString(str: string) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) h = (h ^ str.charCodeAt(i)) * 16777619;
    return Math.abs(h);
}

type Star = {
    id: number;
    left: number;
    top: number;
    size: number;
    opacity: number;
    delay: number;
    duration: number;
};

export default function Stars({ count = 120, seed = "rumore-stars-v1" }: { count?: number; seed?: string }) {
    const rand = useMemo(() => lcg(seedFromString(seed)), [seed]);

    const stars: Star[] = useMemo(() => {
        const r = rand;
        return Array.from({ length: count }, (_, i) => ({
            id: i,
            left: r() * 100,
            top: r() * 100,
            size: r() * 1.6 + 0.4,
            opacity: r() * 0.6 + 0.2,
            delay: r() * 8,
            duration: 6 + r() * 6,
        }));
    }, [count, rand]);

    return (
        <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
            {stars.map((s) => (
                <span
                    key={s.id}
                    className="absolute block rounded-full bg-white"
                    style={{
                        left: `${s.left}%`,
                        top: `${s.top}%`,
                        width: `${s.size}px`,
                        height: `${s.size}px`,
                        opacity: s.opacity,
                        animation: `twinkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
                    }}
                />
            ))}
            <style jsx global>{`
        @keyframes twinkle {
          0%,
          100% {
            opacity: 0.25;
            transform: scale(1);
          }
          50% {
            opacity: 0.9;
            transform: scale(1.2);
          }
        }
      `}</style>
        </div>
    );
}
