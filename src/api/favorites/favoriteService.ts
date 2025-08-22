// src/api/favorites/favoriteService.ts
import apiClient from "@/lib/apiClient";
import type { FavoriteToggleDto, GetFavoritesParams, PagedResponse, Tour, Plan } from "@/types/types";

const BASE = "/users/favorites";

export async function toggleFavorite(body: FavoriteToggleDto): Promise<void> {
    await apiClient.put<void>(`${BASE}`, body);
}

export async function getFavoriteTours(params: GetFavoritesParams = {}): Promise<PagedResponse<Tour>> {
    const { data } = await apiClient.get<PagedResponse<Tour>>(`${BASE}/tours`, { params });
    return data;
}

export async function getFavoritePlans(params: GetFavoritesParams = {}): Promise<PagedResponse<Plan>> {
    const { data } = await apiClient.get<PagedResponse<Plan>>(`${BASE}/plans`, { params });
    return data;
}
