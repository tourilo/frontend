//src/api/examination/examinationService.ts
import apiClient from "@/lib/apiClient";
import type {
    CreateExamPayload,
    UpdateExamPayload,
    GetExamsResponse,
    Examination,
} from "@/types/types";


export const createExam = async (payload: CreateExamPayload): Promise<Examination> => {
    const { data } = await apiClient.post("/examination", payload);
    return data;
};


export interface GetExamsParams {
    page?: number;
    page_size?: number;
    title?: string;
}
export const getExams = async (params: GetExamsParams): Promise<GetExamsResponse> => {
    const { data } = await apiClient.get("/examination", { params });
    return data;
};


export const getExam = async (id: string): Promise<Examination> => {
    const { data } = await apiClient.get(`/examination/${id}`);
    return data;
};


export const updateExam = async (
    id: string,
    payload: UpdateExamPayload
): Promise<Examination> => {
    const { data } = await apiClient.put(`/examination/${id}`, payload);
    return data;
};

export const deleteExam = async (id: string): Promise<void> => {
    await apiClient.delete(`/examination/${id}`);
};

export const setDefaultExam = async (id: string): Promise<void> => {
    await apiClient.put(`/examination/default-examination/${id}`);
};

export const getDefaultExam = async (): Promise<Examination> => {
    const { data } = await apiClient.get("/examination/get-default-examination");
    return data;
};
