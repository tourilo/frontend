// src/components/home/StartQuestionnaireButton.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import apiClient from "@/lib/apiClient";

type StartSection = { start_label?: string };
type Sections = { start?: StartSection };

type PageSectionItem = { sections?: Record<string, unknown> };
type GetPageSectionsResponse = { content?: PageSectionItem[] };

export default function StartQuestionnaireButton() {
    const [label, setLabel] = useState("شروع کن");

    useEffect(() => {
        let cancelled = false;
        (async () => {
            try {
                const { data } = await apiClient.get<GetPageSectionsResponse>("/page-section", {
                    params: { title: "home_page", page: 1, page_size: 1 },
                });

                const item = data?.content?.[0];
                const sections = (item?.sections ?? {}) as Sections; // بدون any
                const startLabel = sections.start?.start_label;

                if (!cancelled && typeof startLabel === "string" && startLabel.trim()) {
                    setLabel(startLabel);
                }
            } catch {
                // no-op
            }
        })();
        return () => {
            cancelled = true;
        };
    }, []);

    return (
        <Link
            href="/questionnaires/start"
            className="
        inline-flex items-center justify-center
        rounded-xl bg-main-blue text-white font-bold
        text-[0.9rem]
        px-5 md:px-10 py-3
        shadow-[0_6px_18px_rgba(0,110,220,0.15)]
        hover:opacity-95 transition
      "
        >
            {label}
        </Link>
    );
}
