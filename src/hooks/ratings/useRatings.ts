// src/hooks/ratings/useRatings.ts
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
    CreateRatingDto,
    DeleteRatingDto,
    RatingSummary,
    RatingEntityType,
} from "@/types/types";
import {
    createOrUpdateRating,
    deleteRating,
    getRatingSummary,
} from "@/api/ratings/ratingService";

const QK = {
    root: ["ratings"] as const,
    summary: (entity_type: RatingEntityType, entity_id?: string) =>
        ["ratings", "summary", entity_type, entity_id] as const,
};

export function useRatingSummary(
    entity_type: RatingEntityType,
    entity_id?: string,
    enabled: boolean = true
) {
    return useQuery<RatingSummary, Error>({
        queryKey: QK.summary(entity_type, entity_id),
        queryFn: () => getRatingSummary(entity_type, entity_id as string),
        enabled: Boolean(entity_id) && enabled,
    });
}


export function useRateMutation() {
    const qc = useQueryClient();
    return useMutation<void, Error, CreateRatingDto>({
        mutationFn: (body) => createOrUpdateRating(body),
        onSuccess: (_data, variables) => {
            qc.invalidateQueries({
                queryKey: QK.summary(variables.entity_type, variables.entity_id),
            });
        },
    });
}

export function useDeleteRating() {
    const qc = useQueryClient();
    return useMutation<void, Error, DeleteRatingDto>({
        mutationFn: (body) => deleteRating(body),
        onSuccess: (_data, variables) => {
            qc.invalidateQueries({
                queryKey: QK.summary(variables.entity_type, variables.entity_id),
            });
        },
    });
}
