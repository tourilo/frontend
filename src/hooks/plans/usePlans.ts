import { useMutation, useQuery, useQueryClient, UseQueryOptions } from "@tanstack/react-query";
import type {
    GeneratePlanQueued,
    PlanTaskStatus,
    GetPlansParams,
    GetUserPlansParams,
    PagedResponse,
    Plan,
    UpdatePlanPayload,
} from "@/types/types";
import {
    deletePlan,
    generatePlan,
    generatePlanQueued,
    getPlanTask,
    getPlanById,
    getPlans,
    getPlansWithLikes,
    getMyPlans,
    updatePlan,
} from "@/api/plans/planService";

// لیست‌ها
export function usePlans(params: GetPlansParams) {
    return useQuery<PagedResponse<Plan>, Error>({
        queryKey: ["plans", params],
        queryFn: () => getPlans(params),
    });
}

// جزئیات پلن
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

// پلن‌های من
export function useMyPlans(params: GetUserPlansParams) {
    return useQuery<PagedResponse<Plan>, Error>({
        queryKey: ["my-plans", params],
        queryFn: () => getMyPlans(params),
    });
}

// پلن‌ها با لایک
export function usePlansWithLikes(params: GetUserPlansParams) {
    return useQuery<PagedResponse<Plan>, Error>({
        queryKey: ["plans-with-likes", params],
        queryFn: () => getPlansWithLikes(params),
    });
}

// --- جدید: فقط ساخت صف (task_id)
export function useGeneratePlanQueued() {
    return useMutation<GeneratePlanQueued, Error, void>({
        mutationFn: () => generatePlanQueued(),
    });
}

// --- جدید: وضعیت تسک (برای پولینگ via react-query)
type UsePlanTaskOptions = Omit<
    UseQueryOptions<PlanTaskStatus, Error, PlanTaskStatus, ["plan-task", string | undefined]>,
    "queryKey" | "queryFn"
    >;
export function usePlanTask(taskId?: string, options?: UsePlanTaskOptions) {
    const { enabled, ...rest } = options ?? {};
    return useQuery<PlanTaskStatus, Error, PlanTaskStatus, ["plan-task", string | undefined]>({
        queryKey: ["plan-task", taskId],
        queryFn: () => getPlanTask(taskId as string),
        enabled: !!taskId && (enabled ?? true),
        ...rest,
    });
}

// --- سازگار با قبل: ساخت و برگرداندن id (پولینگ داخلی در سرویس)
export function useGeneratePlan() {
    const qc = useQueryClient();
    return useMutation<string, Error, void>({
        mutationFn: () => generatePlan(), // <- این یکی در سرویس پولینگ می‌کند و id می‌دهد
        onSuccess: async (id) => {
            // invalidate لیست‌ها
            qc.invalidateQueries({ queryKey: ["my-plans"] });
            qc.invalidateQueries({ queryKey: ["plans"] });
            qc.invalidateQueries({ queryKey: ["plans-with-likes"] });
            // warm-up جزئیات پلن
            await qc.prefetchQuery({
                queryKey: ["plan", id],
                queryFn: () => getPlanById(id),
            });
        },
    });
}

// CRUD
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
