import Aurora from "@/components/Aurora";
import Stars from "@/components/Stars";

export default function ThanksPage() {
    return (
        <main className="relative min-h-screen overflow-hidden text-white">
            <Aurora />
            <Stars count={120} />

            <div className="relative z-10 mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-6 text-center">
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur">
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-400/20">
                        {/* inline check icon (no extra libs) */}
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
                            className="text-emerald-300">
                            <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5"
                                strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>

                    <h1 className="bg-gradient-to-b from-white to-white/70 bg-clip-text text-3xl font-extrabold text-transparent sm:text-4xl">
                        You’re on the list!
                    </h1>

                    <p className="mt-3 max-w-md text-sm text-white/70 sm:text-base">
                        Thanks for joining the Rumore waitlist. Keep an eye on your inbox for early-access updates.
                    </p>

                    <a
                        href="/"
                        className="mt-6 inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black hover:bg-white/90"
                    >
                        Back to Home
                    </a>
                </div>
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#07070c] to-transparent" />
        </main>
    );
}
