// middleware.ts (Edge Runtime)
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify, errors as joseErrors } from "jose";

const PUBLIC_FILE = /\.(.*)$/i;
const DASH_PREFIX = "/dashboard";

export const config = { matcher: ["/dashboard/:path*"] };

function redirectToAuth(req: NextRequest) {
    const res = NextResponse.redirect(new URL("/auth", req.url));
    res.cookies.delete("accessToken");
    res.cookies.delete("refreshToken");
    return res;
}

export async function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;
    if (PUBLIC_FILE.test(pathname)) return NextResponse.next();
    if (!pathname.startsWith(DASH_PREFIX)) return NextResponse.next();

    const access = req.cookies.get("accessToken")?.value;
    const refresh = req.cookies.get("refreshToken")?.value;
    if (!access) return redirectToAuth(req);

    try {
        const secret = new TextEncoder().encode(process.env.NEXT_PUBLIC_JWT_SECRET!);
        const { payload } = await jwtVerify(access, secret);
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

    } catch (err: unknown) {
        const isJwtExpired =
            err instanceof joseErrors.JWTExpired ||
            (err instanceof Error &&
                "code" in err &&
                typeof (err as Record<string, unknown>).code === "string" &&
                (err as Record<string, unknown>).code === "ERR_JWT_EXPIRED");

        if (isJwtExpired && refresh) {
            try {
                const resp = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/users/refresh`, {
                    method: "POST",
                    headers: { Authorization: `Bearer ${refresh}` },
                });
                if (!resp.ok) throw new Error("Refresh failed");
                const { access_token: newAccess } = await resp.json();

                const res = NextResponse.next();
                res.cookies.set("accessToken", newAccess, {
                    httpOnly: true,
                    sameSite: "strict",
                    path: "/",
                });
                return res;
            } catch {
                return redirectToAuth(req);
            }
        }

        return redirectToAuth(req);
    }
}
