// src/app/api/session/login/password/route.ts
import { NextRequest, NextResponse } from "next/server";

// const isProd = process.env.NODE_ENV === "production";
const cookieOpts = { httpOnly: true, sameSite: "none" as const, secure: true, path: "/" };

type BackendError = {
    error?: { fa?: string; en?: string };
} & Record<string, unknown>;

async function forwardError(resp: Response) {
    let body: unknown = null;
    try { body = await resp.json(); } catch { body = null; }

    const payload: BackendError =
        body && typeof body === "object"
            ? (body as Record<string, unknown>)
            : { error: { fa: "خطای ناشناخته", en: "Unknown error" } };

    return NextResponse.json<BackendError>(payload, { status: resp.status });
}

export async function POST(req: NextRequest) {
    const body = await req.json(); // { username, password }

    const resp = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/users/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
    });

    if (!resp.ok) return forwardError(resp);

    const { access_token, refresh_token } = (await resp.json()) as {
        access_token: string;
        refresh_token: string;
    };

    const resWithCookies = NextResponse.json({ ok: true });
    resWithCookies.cookies.set("accessToken", access_token, cookieOpts);
    resWithCookies.cookies.set("refreshToken", refresh_token, cookieOpts);

    const me = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/users/profile`, {
        headers: { Authorization: `Bearer ${access_token}` },
    });

    if (!me.ok) return forwardError(me);

    const user = await me.json();
    return NextResponse.json({ user }, { headers: resWithCookies.headers });
}
