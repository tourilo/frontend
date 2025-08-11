// middleware.ts (Edge Runtime)
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const PUBLIC_FILE = /\.(.*)$/i;
export const config = { matcher: ["/dashboard/:path*", "/auth", "/auth/:path*"] };

const isProd = process.env.NODE_ENV === "production";
const backend = process.env.NEXT_PUBLIC_BACKEND_URL!;
const jwtSecret = process.env.JWT_SECRET!;

function redirectToAuth(req: NextRequest) {
    const res = NextResponse.redirect(new URL("/auth", req.url));
    res.cookies.delete("accessToken");
    res.cookies.delete("refreshToken");
    return res;
}

function roleHome(role?: string) {
    if (role === "admin") return "/dashboard/admin";
    if (role === "manager") return "/dashboard/manager";
    return "/dashboard/user";
}

async function tryRefreshAccess(refreshToken: string): Promise<string | null> {
    try {
        const r = await fetch(`${backend}/users/refresh`, {
            method: "POST",
            headers: { Authorization: `Bearer ${refreshToken}` },
        });
        if (!r.ok) return null;
        const data = (await r.json()) as { access_token?: string };
        return data.access_token ?? null;
    } catch {
        return null;
    }
}

function setAccessCookie(res: NextResponse, access: string) {
    res.cookies.set("accessToken", access, {
        httpOnly: true,
        sameSite: "lax",
        secure: isProd,
        path: "/",
    });
}

export async function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;
    if (PUBLIC_FILE.test(pathname)) return NextResponse.next();

    const access = req.cookies.get("accessToken")?.value;
    const refresh = req.cookies.get("refreshToken")?.value;

    // --- صفحات احراز هویت ---
    if (pathname === "/auth" || pathname.startsWith("/auth/")) {
        if (!access) return NextResponse.next();

        try {
            const { payload } = await jwtVerify(access, new TextEncoder().encode(jwtSecret));
            return NextResponse.redirect(new URL(roleHome(payload.role as string | undefined), req.url));
        } catch {
            if (refresh) {
                const newAccess = await tryRefreshAccess(refresh);
                if (newAccess) {
                    let role: string | undefined;
                    try {
                        const { payload } = await jwtVerify(newAccess, new TextEncoder().encode(jwtSecret));
                        role = payload.role as string | undefined;
                    } catch {
                        role = undefined;
                    }
                    const res = NextResponse.redirect(new URL(roleHome(role), req.url));
                    setAccessCookie(res, newAccess);
                    return res;
                }
            }
            return NextResponse.next();
        }
    }

    if (!pathname.startsWith("/dashboard")) return NextResponse.next();
    if (!access) return redirectToAuth(req);

    try {
        const { payload } = await jwtVerify(access, new TextEncoder().encode(jwtSecret));
        const role = payload.role as string | undefined;

        if (
            (pathname.startsWith("/dashboard/admin") && role !== "admin") ||
            (pathname.startsWith("/dashboard/manager") && role !== "manager") ||
            (pathname.startsWith("/dashboard/user") && role !== "user")
        ) {
            return NextResponse.rewrite(new URL("/denied", req.url));
        }

        const res = NextResponse.next();
        if (payload.sub) res.headers.set("x-user-id", String(payload.sub));
        return res;
    } catch {
        if (refresh) {
            const newAccess = await tryRefreshAccess(refresh);
            if (newAccess) {
                const res = NextResponse.next();
                setAccessCookie(res, newAccess);
                return res;
            }
        }
        return redirectToAuth(req);
    }
}
