import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const PUBLIC_FILE = /\.(.*)$/i;
const DASH_PREFIX = "/dashboard";

export const config = {
    matcher: ["/dashboard/:path*"],
};

export async function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;


    if (PUBLIC_FILE.test(pathname)) return NextResponse.next();

    if (pathname.startsWith(DASH_PREFIX)) {
        const token = req.cookies.get("accessToken")?.value;
        if (!token) {
            return NextResponse.redirect(new URL("/auth", req.url));
        }
        try {
            const secret = new TextEncoder().encode(
                process.env.NEXT_PUBLIC_JWT_SECRET!
            );
            const { payload } = await jwtVerify(token, secret);
            const role = payload.role as string | undefined;

            if (
                (pathname.startsWith("/dashboard/admin")   && role !== "admin")   ||
                (pathname.startsWith("/dashboard/manager") && role !== "manager") ||
                (pathname.startsWith("/dashboard/user")    && role !== "user")
            ) {
                throw new Error("FORBIDDEN");
            }

            const headers = new Headers(req.headers);
            if (payload.sub) headers.set("x-user-id", payload.sub as string);

            return NextResponse.next({ request: { headers } });
        } catch {
            return NextResponse.redirect(new URL("/denied", req.url));
        }
    }

    return NextResponse.next();
}
