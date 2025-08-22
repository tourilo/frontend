"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { CreateTourDto, GetToursParams, PagedResponse, Tour, UpdateTourDto } from "@/types/types";
import {
    createTour,
    deleteTour,
    getTourById,
    getTours,
    getToursWithLikes,
    updateTour,
} from "@/api/tours/tourService";

export function useCreateTour() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (payload: CreateTourDto) => createTour(payload),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["tours"] });
            qc.invalidateQueries({ queryKey: ["tours-with-likes"] });
        },
    });
}


export function useTours(params: GetToursParams, enabled: boolean = true) {
    return useQuery<PagedResponse<Tour>, Error>({
        queryKey: ["tours", params],
        queryFn: () => getTours(params),
        enabled,
    });
}

/** نسخه‌ی لاگین با لایک‌ها */
export function useToursWithLikes(params: GetToursParams, enabled: boolean = true) {
    return useQuery<PagedResponse<Tour>, Error>({
        queryKey: ["tours-with-likes", params],
        queryFn: () => getToursWithLikes(params),
        enabled,
    });
}

export function useTour(id?: string) {
    return useQuery<Tour, Error>({
        queryKey: ["tour", id],
        queryFn: () => getTourById(id as string),
        enabled: !!id,
    });
}

// --- Update
export function useUpdateTour() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({ id, body }: { id: string; body: UpdateTourDto }) => updateTour(id, body),
        onSuccess: (_data, variables) => {
            qc.invalidateQueries({ queryKey: ["tours"] });
            qc.invalidateQueries({ queryKey: ["tours-with-likes"] });
            qc.invalidateQueries({ queryKey: ["tour", variables.id] });
        },
    });
}


export function useDeleteTour() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (id: string) => deleteTour(id),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["tours"] });
            qc.invalidateQueries({ queryKey: ["tours-with-likes"] });
        },
    });
}
