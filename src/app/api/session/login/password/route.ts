// src/app/api/session/login/password/route.ts
import { NextRequest, NextResponse } from "next/server";
import { setAuthCookies, clearAuthCookies } from "@/utils/cookies";

export const runtime = "edge";

type BackendError = {
    error?: { fa?: string; en?: string };
} & Record<string, unknown>;

async function forwardError(resp: Response) {
    let body: unknown = null;
    try {
        body = await resp.json();
    } catch {
        body = null;
    }

    const payload: BackendError =
        body && typeof body === "object"
            ? (body as Record<string, unknown>)
            : { error: { fa: "خطای ناشناخته", en: "Unknown error" } };

    return NextResponse.json<BackendError>(payload, { status: resp.status });
}

export async function POST(req: NextRequest) {
    const body = await req.json();


    const resp = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/users/login`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
        cache: "no-store",
    });

    if (!resp.ok) {
        return forwardError(resp);
    }

    const { access_token, refresh_token } = (await resp.json()) as {
        access_token: string;
        refresh_token: string;
    };


    const me = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/users/profile`, {
        headers: { Authorization: `Bearer ${access_token}` },
        cache: "no-store",
    });

    if (!me.ok) {
        const err = await forwardError(me);
        clearAuthCookies(req, err);
        return err;
    }

    const user = await me.json();


    const res = NextResponse.json({ ok: true, user });
    setAuthCookies(req, res, { access: access_token, refresh: refresh_token });
    res.headers.set("Cache-Control", "no-store");
    return res;
}
