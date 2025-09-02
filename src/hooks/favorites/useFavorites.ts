// src/hooks/favorites/useFavorites.ts
"use client";

import {
    useMutation,
    useQuery,
    useQueryClient,
    type QueryKey,
} from "@tanstack/react-query";
import type {
    FavoriteToggleDto,
    GetFavoritesParams,
    PagedResponse,
    Tour,
    Plan,
} from "@/types/types";
import {
    toggleFavorite,
    getFavoriteTours,
    getFavoritePlans,
} from "@/api/favorites/favoriteService";

/** موجودیت قابل لایک (تور/پلن) با فیلدهای اختیاری برای شمارش لایک */
type LikableEntity = (Tour | Plan) & {
    id: string;
    is_liked?: boolean;
    likes_count?: number;
};

/* ----------------------------- Type Guards ----------------------------- */

function isEntity(x: unknown): x is LikableEntity {
    return typeof x === "object" && x !== null && "id" in x;
}

function isEntityArray(x: unknown): x is LikableEntity[] {
    return Array.isArray(x) && x.every(isEntity);
}

function isPagedEntity(x: unknown): x is PagedResponse<LikableEntity> {
    if (typeof x !== "object" || x === null) return false;
    const content = (x as { content?: unknown }).content;
    return Array.isArray(content);
}

/* ----------------------------- Helpers ----------------------------- */

/** اعمال تغییر لایک روی یک آیتم (و به‌روزرسانی امن likes_count در صورت وجود) */
function applyLike<E extends LikableEntity>(item: E, id: string, like: boolean): E {
    if (item.id !== id) return item;
    const next: LikableEntity = { ...item, is_liked: like };
    if (typeof item.likes_count === "number") {
        const delta = like ? 1 : -1;
        const newCount = Math.max(0, item.likes_count + delta);
        next.likes_count = newCount;
    }
    return next as E;
}

/** تشخیص اینکه کلید، مربوط به داده‌های لایک/فهرست/جزئیات است یا نه */
function isRelatedKey(key: QueryKey): boolean {
    if (!Array.isArray(key)) return false;
    const root = typeof key[0] === "string" ? key[0] : "";
    return (
        root === "tours" ||
        root === "plans" ||
        root === "tours-with-likes" ||
        root === "plans-with-likes" ||
        root === "favorite-tours" ||
        root === "favorite-plans" ||
        root === "tour" ||
        root === "plan"
    );
}

/** تلاش برای پَچ‌کردن هر شکل از کش (لیست صفحه‌بندی‌شده، آرایه ساده، جزئیات) */
function patchQueryData(
    qc: ReturnType<typeof useQueryClient>,
    key: QueryKey,
    id: string,
    like: boolean
): void {
    const prev = qc.getQueryData(key) as unknown;

    if (isPagedEntity(prev)) {
        const next: PagedResponse<LikableEntity> = {
            ...prev,
            content: prev.content.map((it) => applyLike(it, id, like)),
        };
        qc.setQueryData(key, next);
        return;
    }

    if (isEntityArray(prev)) {
        const next = prev.map((it) => applyLike(it, id, like));
        qc.setQueryData(key, next);
        return;
    }

    if (isEntity(prev) && prev.id === id) {
        qc.setQueryData(key, applyLike(prev, id, like));
    }
}

/* ----------------------------- Mutations & Queries ----------------------------- */

/**
 * لایک/آن‌لایک با:
 * - آپدیت خوش‌بینانه‌ی تمام کش‌های مرتبط
 * - رول‌بک در صورت خطا
 * - invalidate جامع بعد از اتمام
 */
export function useToggleFavorite() {
    const qc = useQueryClient();

    return useMutation<
        void,
        Error,
        FavoriteToggleDto,
        { snapshots: Array<{ key: QueryKey; data: unknown }> }
        >({
        mutationFn: (dto) => toggleFavorite(dto),

        // Optimistic Update
        onMutate: async ({ id, like }) => {
            // متوقف کردن ریکوئست‌های در حال اجرا روی کوئری‌های مرتبط
            await qc.cancelQueries({
                predicate: (q) => isRelatedKey(q.queryKey),
            });

            // گرفتن اسنپ‌شات برای رول‌بک
            const snapshots: Array<{ key: QueryKey; data: unknown }> = [];

            // تمام کوئری‌های موجود در کش را بررسی و پچ کن
            qc.getQueryCache()
                .getAll()
                .forEach((q) => {
                    const key = q.queryKey;
                    if (!isRelatedKey(key)) return;
                    const data = q.state.data as unknown;
                    if (typeof data === "undefined") return;
                    snapshots.push({ key, data });
                    patchQueryData(qc, key, id, like);
                });

            // جزئیات خاص (tour/plan, id) را نیز صراحتاً پچ کن
            ([
                ["tour", id] as QueryKey,
                ["plan", id] as QueryKey,
            ] as QueryKey[]).forEach((key) => {
                const data = qc.getQueryData(key);
                if (typeof data !== "undefined") {
                    snapshots.push({ key, data });
                    patchQueryData(qc, key, id, like);
                }
            });

            return { snapshots };
        },

        // Rollback on error
        onError: (_err, _vars, ctx) => {
            ctx?.snapshots?.forEach(({ key, data }) => qc.setQueryData(key, data));
        },

        // Invalidate on settle (موفق/ناموفق)
        onSettled: (_data, _err, vars) => {
            // invalidate جامع برای همه کلیدهای مرتبط
            qc.invalidateQueries({ predicate: (q) => isRelatedKey(q.queryKey) });
            // و جزئیات همان آیتم
            qc.invalidateQueries({ queryKey: ["tour", vars.id] });
            qc.invalidateQueries({ queryKey: ["plan", vars.id] });
        },
    });
}

/** فهرست تورهای علاقه‌مندی */
export function useFavoriteTours(params: GetFavoritesParams) {
    return useQuery<PagedResponse<Tour>, Error>({
        queryKey: ["favorite-tours", params],
        queryFn: () => getFavoriteTours(params),
    });
}

/** فهرست پلن‌های علاقه‌مندی */
export function useFavoritePlans(params: GetFavoritesParams) {
    return useQuery<PagedResponse<Plan>, Error>({
        queryKey: ["favorite-plans", params],
        queryFn: () => getFavoritePlans(params),
    });
}
