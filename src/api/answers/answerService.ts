import apiClient from "@/lib/apiClient";
import type {
    CreateAnswerPayload,
    AnswerEntity,
    LatestAnswersResponse,
    LatestAnswerByQuestionResponse,
} from "@/types/types";

// POST /answers
export const createAnswer = async (payload: CreateAnswerPayload): Promise<AnswerEntity> => {
    const { data } = await apiClient.post("/answers", payload);
    return data;
};

// GET /answers/latest  (by token/current user)
export const getLatestAnswers = async (): Promise<LatestAnswersResponse> => {
    const { data } = await apiClient.get("/answers/latest");
    return data;
};

// GET /answers/latest/:userId
export const getLatestAnswersByUser = async (userId: string): Promise<LatestAnswersResponse> => {
    const { data } = await apiClient.get(`/answers/latest/${userId}`);
    return data;
};

// GET /answers/latest/question/:questionId
export const getLatestAnswerByQuestion = async (
    questionId: string
): Promise<LatestAnswerByQuestionResponse> => {
    const { data } = await apiClient.get(`/answers/latest/question/${questionId}`);
    return data;
};

export const finishExam = async (examId: string): Promise<void> => {
    await apiClient.post(`/answers/finish-exam/${examId}`);
};
