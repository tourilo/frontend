import apiClient from "@/lib/apiClient";
import type { CreateTourDto, GetToursParams, PagedResponse, Tour, UpdateTourDto } from "@/types/types";

const BASE = "/tours";

const cleanParams = (obj: Record<string, unknown>) =>
    Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined && v !== null && v !== ""));

export async function createTour(payload: CreateTourDto): Promise<Tour> {
    const { data } = await apiClient.post<Tour>(BASE, payload);
    return data;
}


export async function getTours(params: GetToursParams): Promise<PagedResponse<Tour>> {
    const { data } = await apiClient.get<PagedResponse<Tour>>(BASE, {
        params: cleanParams(params),
    });
    return data;
}

export async function getToursWithLikes(params: GetToursParams): Promise<PagedResponse<Tour>> {
    const { data } = await apiClient.get<PagedResponse<Tour>>(`${BASE}/with-likes`, {
        params: cleanParams(params),
    });
    return data;
}


export async function getTourById(id: string): Promise<Tour> {
    const { data } = await apiClient.get<Tour>(`${BASE}/${id}`);
    return data;
}


export async function updateTour(id: string, payload: UpdateTourDto): Promise<Tour> {
    const { data } = await apiClient.put<Tour>(`${BASE}/${id}`, payload);
    return data;
}

export async function deleteTour(id: string): Promise<void> {
    await apiClient.delete(`${BASE}/${id}`);
}
