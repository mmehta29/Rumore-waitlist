// app/page.tsx
import Aurora from "@/components/Aurora";
import Stars from "@/components/Stars";
import WaitlistForm from "@/components/WaitlistForm";

export default function Page() {
  return (
    <main className="relative min-h-screen overflow-hidden text-white">
      {/* Background */}
      <Aurora />
      <Stars count={140} />

      {/* Hero */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 pt-28 pb-16 text-center sm:pt-32">
        <h1 className="mt-2 text-5xl font-extrabold leading-tight sm:text-6xl md:text-7xl">
          <span className="block bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
            Rumore.
          </span>
        </h1>

        {/* Kicker */}
        <p className="mt-4 text-lg font-semibold text-white/90 sm:text-xl">
          Your campus is not ready.
        </p>

        {/* Stacked subhead lines */}
        <div className="mx-auto mt-3 max-w-2xl space-y-2 text-sm text-white/70 sm:text-base">
          <p>Spooky has marked you. Await the signal.</p>
          <p>
            <span className="whitespace-nowrap"></span>
          </p>
          <p>
            {/* <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-white/75">
              Invite-only
            </span> */}
            {/* <span className="mx-2 text-white/30">•</span>
            <span className="italic">.edu required</span> */}
          </p>
        </div>

        {/* Glass form card */}
        <div className="mx-auto mt-8 w-full max-w-2xl rounded-2xl border border-white/10 bg-white/[0.04] p-3 backdrop-blur">
          <WaitlistForm />
        </div>

        {/* Chips (kept minimal) */}
        <div className="mx-auto mt-6 flex flex-wrap justify-center gap-2">
          {["ASU-first", "Invite-only", ".edu required"].map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#07070c] to-transparent" />
    </main>
  );
}
