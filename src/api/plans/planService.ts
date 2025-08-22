import type {
    GeneratePlanQueued,
    PlanTaskStatus,
    GetPlansParams,
    GetUserPlansParams,
    PagedResponse,
    Plan,
    UpdatePlanPayload,
} from "@/types/types";
import apiClient from "@/lib/apiClient";


export async function getPlans(params: GetPlansParams = {}): Promise<PagedResponse<Plan>> {
    const { data } = await apiClient.get<PagedResponse<Plan>>("/plans", { params });
    return data;
}

export async function getPlanById(id: string): Promise<Plan> {
    const { data } = await apiClient.get<Plan>(`/plans/${id}`);
    return data;
}

export async function getMyPlans(params: GetUserPlansParams = {}): Promise<PagedResponse<Plan>> {
    const { data } = await apiClient.get<PagedResponse<Plan>>("/plans/my-plans", { params });
    return data;
}

export async function getPlansWithLikes(
    params: GetUserPlansParams = {}
): Promise<PagedResponse<Plan>> {
    const { data } = await apiClient.get<PagedResponse<Plan>>("/plans/with-likes", { params });
    return data;
}


export async function generatePlanQueued(): Promise<GeneratePlanQueued> {
    const { data } = await apiClient.post<GeneratePlanQueued>("/plans/generate-plan");
    return data;
}


export async function getPlanTask(taskId: string): Promise<PlanTaskStatus> {
    const { data } = await apiClient.get<PlanTaskStatus>(`/plans/tasks/${taskId}`);
    return data;
}

// --- به‌روزرسانی: convenience قدیمی که مستقیماً id برمی‌گرداند (پولینگ داخلی)
export async function generatePlan(opts?: {
    pollIntervalMs?: number; // پیش‌فرض 3s
    timeoutMs?: number;      // پیش‌فرض 3min
}): Promise<string> {
    const pollIntervalMs = opts?.pollIntervalMs ?? 3000;
    const timeoutMs = opts?.timeoutMs ?? 3 * 60 * 1000;

    const queued = await generatePlanQueued(); // { status:'queued', task_id }
    const taskId = queued.task_id;

    const start = Date.now();

    while (true) {
        const state = await getPlanTask(taskId);
        if (state.status === "done" && "response" in state && state.response?.id) {
            return state.response.id;
        }
        if (Date.now() - start > timeoutMs) {
            throw new Error("Timeout while waiting for plan generation.");
        }
        await new Promise((r) => setTimeout(r, pollIntervalMs));
    }
}

export async function updatePlan(id: string, payload: UpdatePlanPayload): Promise<Plan> {
    const { data } = await apiClient.put<Plan>(`/plans/${id}`, payload);
    return data;
}

export async function deletePlan(id: string): Promise<void> {
    await apiClient.delete(`/plans/${id}`);
}
