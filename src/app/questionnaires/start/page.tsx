// src/app/questionnaires/start/page.tsx
import Image from "next/image";
import Link from "next/link";
import type { GetPageSectionsResponse, PageSection } from "@/types/types";
import { getPageSectionsSSR } from "@/api/pageSection/pageSectionService";

export default async function StartPage() {
    let sections: Record<string, unknown> = {};
    try {
        const res: GetPageSectionsResponse = await getPageSectionsSSR({
            title: "questionnaires",
            page: 1,
            page_size: 1,
        });
        const item: PageSection | undefined = res.content?.[0];
        sections = (item?.sections ?? {}) as Record<string, unknown>;
    } catch {
    }

    const isRec = (v: unknown): v is Record<string, unknown> =>
        typeof v === "object" && v !== null && !Array.isArray(v);
    const str = (v: unknown, fallback: string) =>
        typeof v === "string" && v.trim() ? v : fallback;


    const start = isRec(sections.start) ? sections.start : {};
    const title = str(start["start_title"], "دوست داری بهترین مقصدت رو پیدا کنی؟");
    const subtitle = str(
        start["start_subtitle"],
        "دکمه شروع رو بزن و به سوالات پاسخ بده."
    );

    return (
        <div className="flex flex-col items-center mt-16 min-h-screen text-center px-4">
            <Image src="/startImage.png" alt="start" width={200} height={200} priority />
            <h2 className="mt-6 text-lg font-bold">{title}</h2>
            <p className="text-gray-500 mt-2">{subtitle}</p>

            <Link
                href="/questionnaires/questions"
                className="text-[0.9rem] bg-main-blue hover:opacity-70 py-2 text-white mt-6 w-full max-w-xs rounded-xl font-bold"
            >
                شروع
            </Link>

            <Link
                href="/"
                className="text-[0.8rem] mt-3 w-full py-2 max-w-xs rounded-xl bg-gray-100 border-0 text-gray-600 hover:!bg-gray-200"
            >
                بعداً
            </Link>
        </div>
    );
}
