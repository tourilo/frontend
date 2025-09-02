//src/app/api/refresh/route.ts
import { NextRequest, NextResponse } from "next/server";

// const isProd = process.env.NODE_ENV === "production";
const cookieOpts = {
    httpOnly: true,
    sameSite: "none" as const,
    secure: true,
    path: "/",
};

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

export async function GET(req: NextRequest) {
    const refresh = req.cookies.get("refreshToken")?.value;
    const next = req.nextUrl.searchParams.get("next");

    if (!refresh) {
        const res = NextResponse.json<BackendError>(
            { error: { fa: "نشست شما منقضی شده است", en: "Session expired" } },
            { status: 401 }
        );
        res.cookies.delete("accessToken");
        res.cookies.delete("refreshToken");
        return res;
    }

    try {
        const resp = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/users/refresh`, {
            method: "POST",
            headers: { Authorization: `Bearer ${refresh}` },
        });
        if (!resp.ok) return forwardError(resp);

        const { access_token } = (await resp.json()) as { access_token: string };

        if (next) {
            const res = NextResponse.redirect(new URL(next, req.url));
            res.cookies.set("accessToken", access_token, cookieOpts);
            return res;
        }

        const res = NextResponse.json({ ok: true });
        res.cookies.set("accessToken", access_token, cookieOpts);
        return res;
    } catch {
        const res = NextResponse.json<BackendError>(
            { error: { fa: "نشست شما منقضی شده است", en: "Session expired" } },
            { status: 401 }
        );
        res.cookies.delete("accessToken");
        res.cookies.delete("refreshToken");
        return res;
    }
}
