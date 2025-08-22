// src/hooks/favorites/useFavorites.ts
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { FavoriteToggleDto, GetFavoritesParams, PagedResponse, Tour, Plan } from "@/types/types";
import { toggleFavorite, getFavoriteTours, getFavoritePlans } from "@/api/favorites/favoriteService";

export function useToggleFavorite() {
    const qc = useQueryClient();
    return useMutation<void, Error, FavoriteToggleDto>({
        mutationFn: (dto) => toggleFavorite(dto),
        onSuccess: (_data, vars) => {
            qc.invalidateQueries({ queryKey: ["tours-with-likes"] });
            qc.invalidateQueries({ queryKey: ["plans-with-likes"] });
            qc.invalidateQueries({ queryKey: ["favorite-tours"] });
            qc.invalidateQueries({ queryKey: ["favorite-plans"] });

            qc.invalidateQueries({ queryKey: ["tour", vars.id] });
            qc.invalidateQueries({ queryKey: ["plan", vars.id] });
        },
    });
}

export function useFavoriteTours(params: GetFavoritesParams) {
    return useQuery<PagedResponse<Tour>, Error>({
        queryKey: ["favorite-tours", params],
        queryFn: () => getFavoriteTours(params),
    });
}

export function useFavoritePlans(params: GetFavoritesParams) {
    return useQuery<PagedResponse<Plan>, Error>({
        queryKey: ["favorite-plans", params],
        queryFn: () => getFavoritePlans(params),
    });
}
