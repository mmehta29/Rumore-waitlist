"use client";
import { useRef } from "react";

export default function Magnetic({ children }: { children: React.ReactNode }) {
    const ref = useRef<HTMLDivElement>(null);
    function onMove(e: React.MouseEvent) {
        const el = ref.current!;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.08;
        const y = (e.clientY - r.top - r.height / 2) * 0.1;
        el.style.transform = `translate(${x}px, ${y}px)`;
    }
    return (
        <div
            ref={ref}
            onMouseMove={onMove}
            onMouseLeave={() => (ref.current!.style.transform = "translate(0,0)")}
            className="transition-transform will-change-transform"
        >
            {children}
        </div>
    );
}
