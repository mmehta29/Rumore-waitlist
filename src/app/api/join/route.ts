// app/api/join/route.ts
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { email } = await req.json();
        if (typeof email !== "string") {
            return NextResponse.json({ status: "invalid" }, { status: 400 });
        }

        const url = process.env.SCRIPT_URL;
        if (!url) return NextResponse.json({ status: "error" }, { status: 500 });

        // Use x-www-form-urlencoded to avoid preflight; Apps Script reads e.parameter.email
        const body = new URLSearchParams({ email }).toString();

        const res = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
            body,
            cache: "no-store",
        });

        // Apps Script returns {status: 'ok' | 'duplicate' | 'invalid' | 'error'}
        const data = await res.json().catch(() => ({ status: "error" }));
        return NextResponse.json(data);
    } catch {
        return NextResponse.json({ status: "error" }, { status: 500 });
    }
}
