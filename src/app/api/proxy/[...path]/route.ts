// app/api/proxy/[...path]/route.ts
import { NextRequest } from "next/server";

export const runtime = "nodejs";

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

    const headers = new Headers();
    req.headers.forEach((value, key) => {
        const k = key.toLowerCase();
        if (k === "host" || k === "content-length" || k === "connection") return;
        headers.set(key, value);
    });

    const access = req.cookies.get("accessToken")?.value;
    if (access) headers.set("Authorization", `Bearer ${access}`);

    const init: RequestInit & { duplex?: "half" } = { method, headers };

    if (method !== "GET") {
        const ct = req.headers.get("content-type")?.toLowerCase() ?? "";
        const isMultipart = ct.startsWith("multipart/form-data");

        if (isMultipart) {
            init.body = req.body;
            init.duplex = "half";
        } else {

            const raw = await req.text();
            init.body = raw;
        }
    }

    const resp = await fetch(url, init);

    const outHeaders = new Headers(resp.headers);
    return new Response(resp.body, { status: resp.status, headers: outHeaders });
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
