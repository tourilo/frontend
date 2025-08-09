import apiClient from "@/lib/apiClient";
import {
    CreateQuestionPayload,
    UpdateQuestionPayload,
    GetQuestionsResponse,
    Question,
    QuestionTypesResponse,
} from "@/types/types";


export const createQuestion = async (payload: CreateQuestionPayload) => {
    const { data } = await apiClient.post<Question>("/questions", payload);
    return data;
};


export interface GetQuestionsParams {
    page?: number;
    page_size?: number;
    question_type?: string;
    question_title?: string;
}
export const getQuestions = async (
    params: GetQuestionsParams
): Promise<GetQuestionsResponse> => {
    const { data } = await apiClient.get("/questions", { params });
    return data;
};


export const getQuestion = async (id: string): Promise<Question> => {
    const { data } = await apiClient.get(`/questions/${id}`);
    return data;
};

export const updateQuestion = async (
    id: string,
    payload: UpdateQuestionPayload
): Promise<Question> => {
    const { data } = await apiClient.put(`/questions/${id}`, payload);
    return data;
};


export const getQuestionTypes = async (): Promise<QuestionTypesResponse> => {
    const { data } = await apiClient.get("/questions/question-types");
    return data;
};

export const deleteQuestion = async (id: string): Promise<void> => {
    await apiClient.delete(`/questions/${id}`);
};