// middleware.ts (Edge Runtime)
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";
import { setAccessCookie, clearAuthCookies } from "@/utils/cookies";

const PUBLIC_FILE = /\.(.*)$/i;
export const config = {
    matcher: ["/dashboard/:path*", "/auth", "/auth/:path*", "/questionnaires/:path*"],
};

const backend = process.env.NEXT_PUBLIC_BACKEND_URL!;
const jwtSecret = process.env.JWT_SECRET!;

function redirectSelf(req: NextRequest) {
    const url = req.nextUrl.clone();
    if (!url.searchParams.has("_rt")) url.searchParams.set("_rt", "1");
    const res = NextResponse.redirect(url);
    res.headers.set("Cache-Control", "no-store");
    return res;
}

function redirectToAuth(req: NextRequest) {
    const res = NextResponse.redirect(new URL("/auth", req.url));
    clearAuthCookies(req, res);
    return res;
}

async function tryRefreshAccess(refreshToken: string): Promise<string | null> {
    try {
        const r = await fetch(`${backend}/users/refresh`, {
            method: "POST",
            headers: { Authorization: `Bearer ${refreshToken}` },
            cache: "no-store",
        });
        if (!r.ok) return null;
        const data = (await r.json()) as { access_token?: string };
        return data.access_token ?? null;
    } catch {
        return null;
    }
}

export async function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;

    if (PUBLIC_FILE.test(pathname)) return NextResponse.next();

    const access = req.cookies.get("accessToken")?.value;
    const refresh = req.cookies.get("refreshToken")?.value;


    if (pathname === "/auth" || pathname.startsWith("/auth/")) {
        if (access) {
            try {
                await jwtVerify(access, new TextEncoder().encode(jwtSecret));
                return NextResponse.next();
            } catch {
                if (refresh) {
                    const newAccess = await tryRefreshAccess(refresh);
                    if (newAccess) {
                        const res = NextResponse.next();
                        setAccessCookie(req, res, newAccess);
                        return res;
                    }
                }
            }
        }
        return NextResponse.next();
    }

    const isProtected =
        pathname.startsWith("/dashboard") || pathname.startsWith("/questionnaires");
    if (!isProtected) return NextResponse.next();

    if (!access) {
        if (refresh) {
            const newAccess = await tryRefreshAccess(refresh);
            if (newAccess) {
                const res = redirectSelf(req);
                setAccessCookie(req, res, newAccess);
                return res;
            }
        }
        return redirectToAuth(req);
    }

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
                const res = redirectSelf(req);
                setAccessCookie(req, res, newAccess);
                return res;
            }
        }
        return redirectToAuth(req);
    }
}
