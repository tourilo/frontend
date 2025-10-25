//src/api/pageSection/pageSectionService.ts
import apiClient from "@/lib/apiClient";
import type {
    PageSection,
    PageSectionListQuery,
    GetPageSectionsResponse,
    CreatePageSectionPayload,
    UpdatePageSectionPayload,
} from "@/types/types";
import {pageSectionsTag} from "@/utils/tags";


export const getPageSections = async (
    params: PageSectionListQuery
): Promise<GetPageSectionsResponse> => {
    const { data } = await apiClient.get("/page-section", { params });
    return data;
};

// POST /page-section
export const createPageSection = async (
    payload: CreatePageSectionPayload
): Promise<PageSection> => {
    const { data } = await apiClient.post("/page-section", payload);
    return data;
};

// PUT /page-section/:id
export const updatePageSection = async (
    id: string,
    payload: UpdatePageSectionPayload
): Promise<PageSection> => {
    const { data } = await apiClient.put(`/page-section/${id}`, payload);
    return data;
};

export async function getPageSectionsSSR(
    params: PageSectionListQuery
): Promise<GetPageSectionsResponse> {
    const base = process.env.NEXT_PUBLIC_BACKEND_URL!;
    const qs = new URLSearchParams({
        ...(params.title ? { title: params.title } : {}),
        page: String(params.page ?? 1),
        page_size: String(params.page_size ?? 10),
    }).toString();

    const res = await fetch(`${base}/page-section?${qs}`, {
        headers: { Accept: 'application/json' },
        next: { tags: [pageSectionsTag(params.title)] },
    });

    if (!res.ok) throw new Error(`Failed to fetch page sections: ${res.status}`);
    return (await res.json()) as GetPageSectionsResponse;
}