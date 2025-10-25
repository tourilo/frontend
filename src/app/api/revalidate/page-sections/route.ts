import { NextRequest, NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';
import {pageSectionsTag} from "@/utils/tags";

export async function POST(req: NextRequest) {

    const { title } = (await req.json().catch(() => ({}))) as { title?: string };

    const tag = pageSectionsTag(title);
    revalidateTag(tag);

    return NextResponse.json({ ok: true, tag, now: Date.now() });
}
