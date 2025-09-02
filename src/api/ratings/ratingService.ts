// src/api/ratings/ratingService.ts
import apiClient from "@/lib/apiClient";
import type {
    CreateRatingDto,
    DeleteRatingDto,
    RatingSummary,
    RatingEntityType,
} from "@/types/types";

const BASE = "/ratings";


export async function createOrUpdateRating(payload: CreateRatingDto): Promise<void> {
    await apiClient.post(BASE, payload);
}

export async function getTourRatingSummary(tourId: string): Promise<RatingSummary> {
    const { data } = await apiClient.get<RatingSummary>(`${BASE}/tour/${tourId}`);
    return data;
}


export async function getPlanRatingSummary(planId: string): Promise<RatingSummary> {
    const { data } = await apiClient.get<RatingSummary>(`${BASE}/plan/${planId}`);
    return data;
}


export async function getRatingSummary(
    entity_type: RatingEntityType,
    entity_id: string
): Promise<RatingSummary> {
    return entity_type === "tour"
        ? getTourRatingSummary(entity_id)
        : getPlanRatingSummary(entity_id);
}


export async function deleteRating(payload: DeleteRatingDto): Promise<void> {
    await apiClient.delete(BASE, { data: payload });
}
