"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Magnetic from "./Magnetic";

const isEdu = (e: string) => /^[^@\s]+@[^@\s]+\.edu$/i.test(e.trim());

export default function WaitlistForm() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function onSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError(null);

        const clean = email.trim().toLowerCase();
        if (!isEdu(clean)) {
            setError("Only .edu email addresses are accepted.");
            return;
        }

        setLoading(true);
        try {
            const res = await fetch("/api/join", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: clean }),
            });

            const data = await res.json();

            if (data.status === "ok") {
                router.push("/thanks"); // success → redirect
                return;
            }
            if (data.status === "duplicate") {
                setError("Looks like you’re already on the list with this email.");
            } else if (data.status === "invalid") {
                setError("Only .edu email addresses are accepted.");
            } else {
                setError("Network error. Please try again.");
            }
        } catch {
            setError("Network error. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <form onSubmit={onSubmit} className="group">
            <div className="flex flex-col gap-3 sm:flex-row">
                <input
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your .edu email"
                    required
                    aria-invalid={!!error}
                    aria-describedby={error ? "email-error" : undefined}
                    className="h-12 w-full flex-1 rounded-xl border border-white/15 bg-white/10 px-4 text-sm text-white
                     placeholder-white/50 outline-none transition focus:border-white/30 focus:bg-white/15
                     focus:shadow-[0_0_0_6px_rgba(138,92,255,0.15)]"
                />

                <Magnetic>
                    <button
                        type="submit"
                        disabled={loading}
                        className="h-12 rounded-xl bg-white px-6 text-sm font-semibold text-black
                       transition active:scale-[0.98] hover:shadow-[0_8px_30px_rgba(255,255,255,0.25)]
                       disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? "Joining..." : "Step Inside.."}
                    </button>
                </Magnetic>
            </div>

            {/* Error shown *below* the card */}
            {error && (
                <p id="email-error" aria-live="polite" className="mt-2 text-sm text-rose-400">
                    {error}
                </p>
            )}
        </form>
    );
}
