import type { Metadata } from "next";
import "./globals.css";
import InitialLoadOverlay from "@/components/InitialLoadOverlay";
export const metadata: Metadata = {
  title: "Rumore — Waitlist",
  description: "Join the Rumore waitlist.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <InitialLoadOverlay />
        {children}
      </body>
    </html>
  );
}
