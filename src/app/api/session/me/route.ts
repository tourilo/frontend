// src/app/api/session/me/route.ts
import { NextRequest, NextResponse } from "next/server";
import { setAccessCookie, clearAuthCookies } from "@/utils/cookies";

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

    const res = NextResponse.json<BackendError>(payload, { status: resp.status });
    res.headers.set("Cache-Control", "no-store");
    return res;
}

export async function GET(req: NextRequest) {
    const access = req.cookies.get("accessToken")?.value;
    const refresh = req.cookies.get("refreshToken")?.value;

    if (!access) {
        const res = NextResponse.json<BackendError>(
            { error: { fa: "احراز هویت نشده‌اید", en: "Unauthenticated" } },
            { status: 401 }
        );
        res.headers.set("Cache-Control", "no-store");
        return res;
    }

    // تلاش با access فعلی
    let me = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/users/profile`, {
        headers: { Authorization: `Bearer ${access}` },
        cache: "no-store",
    });

    // اگر access منقضی شده و refresh داریم
    if (me.status === 401 && refresh) {
        const r = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/users/refresh`, {
            method: "POST",
            headers: { Authorization: `Bearer ${refresh}` },
            cache: "no-store",
        });

        if (!r.ok) {
            const res = NextResponse.json<BackendError>(
                { error: { fa: "نشست شما منقضی شده است", en: "Session expired" } },
                { status: 401 }
            );
            clearAuthCookies(req, res);
            res.headers.set("Cache-Control", "no-store");
            return res;
        }

        const { access_token: newAccess } = (await r.json()) as { access_token: string };

        // دوباره پروفایل با access جدید
        me = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/users/profile`, {
            headers: { Authorization: `Bearer ${newAccess}` },
            cache: "no-store",
        });

        if (!me.ok) {
            const errRes = await forwardError(me);
            clearAuthCookies(req, errRes);
            return errRes;
        }

        const user = await me.json();
        const res = NextResponse.json({ user });
        setAccessCookie(req, res, newAccess);
        res.headers.set("Cache-Control", "no-store");
        return res;
    }


    if (!me.ok) return forwardError(me);

    const user = await me.json();
    const res = NextResponse.json({ user });
    res.headers.set("Cache-Control", "no-store");
    return res;
}
