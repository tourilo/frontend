import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
    createQuestion,
    getQuestions,
    getQuestion,
    updateQuestion,
    getQuestionTypes, GetQuestionsParams,
} from "@/api/questions/questionService";

import {
    CreateQuestionPayload,
    UpdateQuestionPayload,
    GetQuestionsResponse,
    Question,
    QuestionTypesResponse,
} from "@/types/types";

export function useCreateQuestion() {
    const qc = useQueryClient();

    return useMutation<Question, Error, CreateQuestionPayload>({
        mutationFn: createQuestion,
        onSuccess: () => qc.invalidateQueries({ queryKey: ["questions"] }),
    });
}


export function useQuestions(params: GetQuestionsParams) {
    return useQuery<GetQuestionsResponse, Error>({
        queryKey: ["questions", params],
        queryFn: () => getQuestions(params),
    });
}


export function useQuestion(id: string) {
    return useQuery<Question, Error>({
        queryKey: ["question", id],
        queryFn: () => getQuestion(id),
        enabled: !!id,
    });
}

export function useUpdateQuestion(id: string) {
    const qc = useQueryClient();

    return useMutation<Question, Error, UpdateQuestionPayload>({
        mutationFn: (payload) => updateQuestion(id, payload),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["question", id] });
            qc.invalidateQueries({ queryKey: ["questions"] });
        },
    });
}

export function useQuestionTypes() {
    return useQuery<QuestionTypesResponse, Error>({
        queryKey: ["question-types"],
        queryFn: getQuestionTypes,
        staleTime: 24 * 60 * 60 * 1000,
    });
}
