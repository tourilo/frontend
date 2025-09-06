// src/api/wp/wpService.ts
import axios from "axios";

export type EditorsChoiceItem = {
    id: number;
    title: string;
    excerpt: string;
    link: string;
    date: string;
    image: string | null;
    author: string | null;
};

export type EditorsChoiceResponse = {
    content: EditorsChoiceItem[];
    pageable: {
        page: number;
        page_size: number;
        total_items: number;
        total_pages: number;
        has_prev: boolean;
        has_next: boolean;
    };
    meta: { category: { id: number; slug: string; name: string } };
};


export async function getEditorsChoice(params?: { page?: number; per_page?: number; slug?: string }) {
    const { data } = await axios.get<EditorsChoiceResponse>("/api/wp/posts", {
        baseURL: "",
        params: { page: params?.page ?? 1, per_page: params?.per_page ?? 10, slug: params?.slug ?? "editors-choice" },
    });
    return data;
}
