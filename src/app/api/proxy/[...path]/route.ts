// app/api/proxy/[...path]/route.ts
import { NextRequest } from "next/server";

const backend = process.env.NEXT_PUBLIC_BACKEND_URL!;

function buildTarget(req: NextRequest, path: string[]) {
    const qs = req.nextUrl.search || "";
    return `${backend}/${path.join("/")}${qs}`;
}

async function forward(
    req: NextRequest,
    method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE",
    path: string[],
) {
    const url = buildTarget(req, path);

    // ✅ بدون یونین: هدرها را صریح بساز
    const headers: Record<string, string> = {};
    const access = req.cookies.get("accessToken")?.value;
    if (access) headers.Authorization = `Bearer ${access}`;

    const init: RequestInit = { method, headers };

    if (method !== "GET") {
        const ct = req.headers.get("content-type");
        if (ct) headers["Content-Type"] = ct;
        init.body = await req.text();
    }

    const resp = await fetch(url, init);
    return new Response(resp.body, { status: resp.status, headers: resp.headers });
}

export async function GET(req: NextRequest, ctx: { params: Promise<{ path: string[] }> }) {
    const { path } = await ctx.params;
    return forward(req, "GET", path);
}
export async function POST(req: NextRequest, ctx: { params: Promise<{ path: string[] }> }) {
    const { path } = await ctx.params;
    return forward(req, "POST", path);
}
export async function PUT(req: NextRequest, ctx: { params: Promise<{ path: string[] }> }) {
    const { path } = await ctx.params;
    return forward(req, "PUT", path);
}
export async function PATCH(req: NextRequest, ctx: { params: Promise<{ path: string[] }> }) {
    const { path } = await ctx.params;
    return forward(req, "PATCH", path);
}
export async function DELETE(req: NextRequest, ctx: { params: Promise<{ path: string[] }> }) {
    const { path } = await ctx.params;
    return forward(req, "DELETE", path);
}
