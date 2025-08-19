// src/hooks/plans/usePlans.ts
import {useMutation, useQuery, useQueryClient, UseQueryOptions} from "@tanstack/react-query";
import type {
    GetPlansParams,
    GetUserPlansParams,
    PagedResponse,
    Plan,
    PlanWithLike,
    UpdatePlanPayload,
} from "@/types/types";
import {
    deletePlan,
    generatePlan,
    getPlanById,
    getPlans,
    getPlansWithLikes,
    getMyPlans,
    updatePlan,
} from "@/api/plans/planService";


export function usePlans(params: GetPlansParams) {
    return useQuery<PagedResponse<Plan>, Error>({
        queryKey: ["plans", params],
        queryFn: () => getPlans(params),
    });
}


type UsePlanOptions = Omit<
    UseQueryOptions<Plan, Error, Plan, ["plan", string | undefined]>,
    "queryKey" | "queryFn"
    >;

export function usePlan(id?: string, options?: UsePlanOptions) {
    const { enabled, ...rest } = options ?? {};
    return useQuery<Plan, Error, Plan, ["plan", string | undefined]>({
        queryKey: ["plan", id],
        queryFn: () => getPlanById(id as string),
        enabled: !!id && (enabled ?? true),
        ...rest,
    });
}


export function useMyPlans(params: GetUserPlansParams) {
    return useQuery<PagedResponse<Plan>, Error>({
        queryKey: ["my-plans", params],
        queryFn: () => getMyPlans(params),
    });
}


export function usePlansWithLikes(params: GetUserPlansParams) {
    return useQuery<PagedResponse<PlanWithLike>, Error>({
        queryKey: ["plans-with-likes", params],
        queryFn: () => getPlansWithLikes(params),
    });
}


export function useUpdatePlan() {
    const qc = useQueryClient();
    return useMutation<Plan, Error, { id: string; payload: UpdatePlanPayload }>({
        mutationFn: ({ id, payload }) => updatePlan(id, payload),
        onSuccess: (updated) => {
            qc.invalidateQueries({ queryKey: ["plans"] });
            qc.invalidateQueries({ queryKey: ["my-plans"] });
            qc.invalidateQueries({ queryKey: ["plans-with-likes"] });
            qc.setQueryData(["plan", updated.id], updated);
        },
    });
}

export function useGeneratePlan() {
    const qc = useQueryClient();
    return useMutation<string, Error, void>({
        mutationFn: () => generatePlan(),
        onSuccess: async (id) => {
            qc.invalidateQueries({ queryKey: ["my-plans"] });
            qc.invalidateQueries({ queryKey: ["plans"] });
            qc.invalidateQueries({ queryKey: ["plans-with-likes"] });

            await qc.prefetchQuery({
                queryKey: ["plan", id],
                queryFn: () => getPlanById(id),
            });
        },
    });
}

export function useDeletePlan() {
    const qc = useQueryClient();
    return useMutation<void, Error, string>({
        mutationFn: (id) => deletePlan(id),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["plans"] });
            qc.invalidateQueries({ queryKey: ["my-plans"] });
            qc.invalidateQueries({ queryKey: ["plans-with-likes"] });
        },
    });
}
