// src/app/api/refresh/route.ts
import { NextRequest, NextResponse } from "next/server";
import { setAccessCookie, clearAuthCookies } from "@/utils/cookies";

export const runtime = "edge";

type BackendError = {
    error?: { fa?: string; en?: string };
} & Record<string, unknown>;

function jsonError(status: number, fa: string, en = "Error") {
    return NextResponse.json<BackendError>({ error: { fa, en } }, { status });
}

async function safeErrorBody(resp: Response): Promise<BackendError> {
    try {
        return (await resp.json()) as BackendError;
    } catch {
        return { error: { fa: "خطای ناشناخته", en: "Unknown error" } };
    }
}

function sanitizeNext(nextParam: string | null, req: NextRequest): URL | null {
    if (!nextParam) return null;
    try {
        const target = new URL(nextParam, req.url);
        const origin = new URL(req.url).origin;
        if (target.origin !== origin) return null;
        return target;
    } catch {
        return null;
    }
}

export async function GET(req: NextRequest) {
    const refresh = req.cookies.get("refreshToken")?.value;
    const nextUrl = sanitizeNext(req.nextUrl.searchParams.get("next"), req);

    if (!refresh) {
        const res = jsonError(401, "نشست شما منقضی شده است", "Session expired");
        clearAuthCookies(req, res);
        return res;
    }

    try {
        const resp = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/users/refresh`, {
            method: "POST",
            headers: { Authorization: `Bearer ${refresh}` },
            cache: "no-store",
        });

        if (!resp.ok) {
            const body = await safeErrorBody(resp);
            const res = NextResponse.json<BackendError>(body, { status: resp.status });
            if (resp.status === 401 || resp.status === 403) {
                clearAuthCookies(req, res);
            }
            return res;
        }

        const { access_token } = (await resp.json()) as { access_token: string };

        if (nextUrl) {
            const res = NextResponse.redirect(nextUrl);
            setAccessCookie(req, res, access_token);
            res.headers.set("Cache-Control", "no-store");
            return res;
        }

        const res = NextResponse.json({ ok: true });
        setAccessCookie(req, res, access_token);
        res.headers.set("Cache-Control", "no-store");
        return res;
    } catch {
        const res = jsonError(401, "نشست شما منقضی شده است", "Session expired");
        clearAuthCookies(req, res);
        return res;
    }
}
