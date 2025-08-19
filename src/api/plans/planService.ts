
import type {
    GeneratePlanResponse,
    GetPlansParams,
    GetUserPlansParams,
    PagedResponse,
    Plan,
    PlanWithLike,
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
): Promise<PagedResponse<PlanWithLike>> {
    const { data } = await apiClient.get<PagedResponse<PlanWithLike>>("/plans/with-likes", { params });
    return data;
}

export async function generatePlan(): Promise<string> {
    const { data } = await apiClient.post<GeneratePlanResponse>("/plans/generate-plan");
    return data.id;
}


export async function updatePlan(id: string, payload: UpdatePlanPayload): Promise<Plan> {
    const { data } = await apiClient.put<Plan>(`/plans/${id}`, payload);
    return data;
}


export async function deletePlan(id: string): Promise<void> {
    await apiClient.delete(`/plans/${id}`);
}
