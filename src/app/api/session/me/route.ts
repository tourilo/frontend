//src/app/api/session/me/route.ts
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

export async function GET(req: NextRequest) {
    const access = req.cookies.get("accessToken")?.value;
    const refresh = req.cookies.get("refreshToken")?.value;

    if (!access) {
        return NextResponse.json<BackendError>(
            { error: { fa: "احراز هویت نشده‌اید", en: "Unauthenticated" } },
            { status: 401 }
        );
    }

    let me = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/users/profile`, {
        headers: { Authorization: `Bearer ${access}` },
    });

    if (me.status === 401 && refresh) {
        const r = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/users/refresh`, {
            method: "POST",
            headers: { Authorization: `Bearer ${refresh}` },
        });

        if (!r.ok) {
            const res = NextResponse.json<BackendError>(
                { error: { fa: "نشست شما منقضی شده است", en: "Session expired" } },
                { status: 401 }
            );
            res.cookies.delete("accessToken");
            res.cookies.delete("refreshToken");
            return res;
        }

        const { access_token: newAccess } = (await r.json()) as { access_token: string };

        const resHdr = new Headers();
        const res = NextResponse.next({ headers: resHdr });
        res.cookies.set("accessToken", newAccess, cookieOpts);

        me = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/users/profile`, {
            headers: { Authorization: `Bearer ${newAccess}` },
        });

        if (!me.ok) {
            res.cookies.delete("accessToken");
            res.cookies.delete("refreshToken");
            return forwardError(me);
        }

        const user = await me.json();
        return NextResponse.json({ user }, { headers: res.headers });
    }

    if (!me.ok) return forwardError(me);

    const user = await me.json();
    return NextResponse.json({ user });
}
