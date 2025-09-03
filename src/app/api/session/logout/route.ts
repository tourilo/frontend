//src/app/api/session/logout/route.ts
import { NextRequest, NextResponse } from "next/server";
import {clearAuthCookies} from "@/utils/cookies";

export async function POST(req: NextRequest) {
    const refresh = req.cookies.get("refreshToken")?.value;

    if (refresh) {
        await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/users/logout`, {
            method: "POST",
            headers: { Authorization: `Bearer ${refresh}` },
        }).catch(() => {});
    }

    const res = NextResponse.json({ ok: true });
    clearAuthCookies(req, res);
    return res;
}
