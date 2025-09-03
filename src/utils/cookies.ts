// src/utils/cookies.ts
import type { NextRequest, NextResponse } from "next/server";

export function isHttps(req: NextRequest): boolean {
    if (req.nextUrl.protocol === "https:") return true;
    const xfProto = req.headers.get("x-forwarded-proto");
    return xfProto?.split(",")[0]?.trim() === "https";
}

function parseEnvInt(val: string | undefined, fallback: number): number {
    const n = Number(val);
    return Number.isFinite(n) ? n : fallback;
}

const ACCESS_MAX_AGE = parseEnvInt(process.env.JWT_ACCESS_TOKEN_EXPIRES, 900);
const REFRESH_MAX_AGE = parseEnvInt(process.env.JWT_REFRESH_TOKEN_EXPIRES, 60 * 60 * 24 * 30);

export function cookieBase(req: NextRequest) {
    const https = isHttps(req);
    const sameSite = (https ? "none" : "lax") as "none" | "lax";
    const domain = process.env.COOKIE_DOMAIN?.trim() || undefined;

    return {
        httpOnly: true as const,
        path: "/" as const,
        sameSite,
        secure: https,
        domain,
    };
}

export function setAccessCookie(
    req: NextRequest,
    res: NextResponse,
    token: string,
    maxAgeSec: number = ACCESS_MAX_AGE
) {
    res.cookies.set("accessToken", token, { ...cookieBase(req), maxAge: maxAgeSec });
    return res;
}

export function setRefreshCookie(
    req: NextRequest,
    res: NextResponse,
    token: string,
    maxAgeSec: number = REFRESH_MAX_AGE
) {
    res.cookies.set("refreshToken", token, { ...cookieBase(req), maxAge: maxAgeSec });
    return res;
}

export function setAuthCookies(
    req: NextRequest,
    res: NextResponse,
    tokens: { access: string; refresh: string },
    opts?: { accessMaxAgeSec?: number; refreshMaxAgeSec?: number }
) {
    setAccessCookie(req, res, tokens.access, opts?.accessMaxAgeSec ?? ACCESS_MAX_AGE);
    setRefreshCookie(req, res, tokens.refresh, opts?.refreshMaxAgeSec ?? REFRESH_MAX_AGE);
    return res;
}

/** حذف مستقیم کوکی */
export function clearCookie(_req: NextRequest, res: NextResponse, name: string) {
    res.cookies.delete(name);
    return res;
}

export function clearAccessCookie(req: NextRequest, res: NextResponse) {
    return clearCookie(req, res, "accessToken");
}

export function clearRefreshCookie(req: NextRequest, res: NextResponse) {
    return clearCookie(req, res, "refreshToken");
}

export function clearAuthCookies(req: NextRequest, res: NextResponse) {
    clearAccessCookie(req, res);
    clearRefreshCookie(req, res);
    return res;
}
