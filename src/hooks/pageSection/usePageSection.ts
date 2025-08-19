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
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["page-sections"] });
        },
    });
}
