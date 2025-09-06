// src/app/api/wp/posts/route.ts
import { NextRequest, NextResponse } from "next/server";


const WP_BASE = "https://mag.tourilo.co/wp-json/wp/v2";

type WPCategory = { id: number; slug: string; name: string };
type WPFeatured = { source_url?: string };
type WPPost = {
    id: number;
    date_gmt: string;
    link: string;
    title: { rendered: string };
    excerpt?: { rendered?: string };
    _embedded?: {
        author?: Array<{ name?: string }>;
        "wp:featuredmedia"?: WPFeatured[];
    };
};

function stripHtml(html?: string) {
    if (!html) return "";
    return html.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
}

export async function GET(req: NextRequest) {
    const { searchParams } = req.nextUrl;
    const slug = searchParams.get("slug") || "editors-choice";
    const page = Number(searchParams.get("page") || "1");
    const per_page = Math.min(Number(searchParams.get("per_page") || "6"), 20);

    try {
        const catResp = await fetch(
            `${WP_BASE}/categories?slug=${encodeURIComponent(slug)}`,
            { cache: "force-cache", next: { revalidate: 600 } }
        );
        if (!catResp.ok) {
            return NextResponse.json(
                { error: { fa: "دسته‌بندی یافت نشد", en: "Category not found" } },
                { status: 404 }
            );
        }
        const cats = (await catResp.json()) as WPCategory[];
        const cat = cats?.[0];
        if (!cat?.id) {
            return NextResponse.json(
                { error: { fa: "دسته‌بندی یافت نشد", en: "Category not found" } },
                { status: 404 }
            );
        }

        const postsResp = await fetch(
            `${WP_BASE}/posts?_embed=1&categories=${cat.id}&page=${page}&per_page=${per_page}`,
            { cache: "force-cache", next: { revalidate: 300 } }
        );

        const total = Number(postsResp.headers.get("X-WP-Total") || "0");
        const totalPages = Number(postsResp.headers.get("X-WP-TotalPages") || "0");

        if (!postsResp.ok) {
            return NextResponse.json(
                { error: { fa: "خطا در دریافت پست‌ها", en: "Failed to fetch posts" } },
                { status: postsResp.status }
            );
        }

        const posts = (await postsResp.json()) as WPPost[];

        const simplified = posts.map((p) => {
            const media = p._embedded?.["wp:featuredmedia"]?.[0];
            const img = media?.source_url || null;
            const author = p._embedded?.author?.[0]?.name || null;

            return {
                id: p.id,
                title: stripHtml(p.title?.rendered),
                excerpt: stripHtml(p.excerpt?.rendered),
                link: p.link,
                date: p.date_gmt,
                image: img,
                author,
            };
        });

        return NextResponse.json(
            {
                content: simplified,
                pageable: {
                    page,
                    page_size: per_page,
                    total_items: total,
                    total_pages: totalPages,
                    has_prev: page > 1,
                    has_next: page < totalPages,
                },
                meta: { category: { id: cat.id, slug: cat.slug, name: cat.name } },
            },
            { headers: { "Cache-Control": "s-maxage=300, stale-while-revalidate=300" } }
        );
    } catch{
        return NextResponse.json(
            { error: { fa: "خطای سرور داخلی", en: "Internal server error" } },
            { status: 500 }
        );
    }
}
