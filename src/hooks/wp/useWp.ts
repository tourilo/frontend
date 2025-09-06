// src/hooks/wp/useWp.ts
"use client";

import { useQuery } from "@tanstack/react-query";
import { getEditorsChoice, type EditorsChoiceResponse } from "@/api/wp/wpService";

const QK = {
    editorsChoice: (params?: { page?: number; per_page?: number; slug?: string }) =>
        ["wp", "editors-choice", params ?? {}] as const,
};

export function useEditorsChoice(params?: { page?: number; per_page?: number; slug?: string }, enabled = true) {
    return useQuery<EditorsChoiceResponse, Error>({
        queryKey: QK.editorsChoice(params),
        queryFn: () => getEditorsChoice(params),
        enabled,
    });
}
