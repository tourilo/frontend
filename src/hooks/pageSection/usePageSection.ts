//src/hooks/pageSection/usePageSection.ts
"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
    getPageSections,
    createPageSection,
    updatePageSection,
} from "@/api/pageSection/pageSectionService";
import type {
    PageSectionListQuery,
    GetPageSectionsResponse,
    PageSection,
    CreatePageSectionPayload,
    UpdatePageSectionPayload,
} from "@/types/types";


export function usePageSections(params: PageSectionListQuery) {
    return useQuery<GetPageSectionsResponse, Error>({
        queryKey: ["page-sections", params],
        queryFn: () => getPageSections(params),
        staleTime: 60_000,
    });
}


export function useCreatePageSection() {
    const qc = useQueryClient();
    return useMutation<PageSection, Error, CreatePageSectionPayload>({
        mutationFn: createPageSection,
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["page-sections"] });
        },
    });
}


export function useUpdatePageSection(id: string) {
    const qc = useQueryClient();
    return useMutation<PageSection, Error, UpdatePageSectionPayload>({
        mutationFn: (payload) => updatePageSection(id, payload),
        onSuccess: async (data, payload) => {
            qc.invalidateQueries({ queryKey: ["page-sections"] });
            const titleFromResponse = (data as PageSection)?.title;
            const titleFromPayload = (payload as UpdatePageSectionPayload)?.title;
            const title = titleFromResponse ?? titleFromPayload ?? undefined;

            try {
                await fetch("/api/revalidate/page-sections", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    credentials: "include",
                    body: JSON.stringify({ title }),
                });
            } catch {
            }
        },
    });
}
