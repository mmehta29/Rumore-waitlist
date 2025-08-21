"use client";
import { useEffect, useState } from "react";

export default function Spotlight() {
    const [pos, setPos] = useState({ x: 50, y: 50 });
    useEffect(() => {
        const onMove = (e: MouseEvent) => {
            setPos({ x: (e.clientX / innerWidth) * 100, y: (e.clientY / innerHeight) * 100 });
        };
        addEventListener("mousemove", onMove, { passive: true });
        return () => removeEventListener("mousemove", onMove);
    }, []);
    return (
        <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 transition-[background] duration-100"
            style={{
                background: `radial-gradient(600px circle at ${pos.x}% ${pos.y}%, rgba(138,92,255,0.18), transparent 60%)`,
            }}
        />
    );
}
