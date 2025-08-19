"use client";

import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";
import {
    createAnswer,
    getLatestAnswers,
    getLatestAnswersByUser,
    getLatestAnswerByQuestion, finishExam,
} from "@/api/answers/answerService";
import type {
    CreateAnswerPayload,
    LatestAnswersResponse,
    LatestAnswerByQuestionResponse,
    AnswerEntity,
} from "@/types/types";


export function useLatestAnswers() {
    return useQuery<LatestAnswersResponse, Error>({
        queryKey: ["answers-latest"],
        queryFn: getLatestAnswers,
        staleTime: 30 * 1000,
    });
}


export function useLatestAnswersByUser(userId: string | undefined) {
    return useQuery<LatestAnswersResponse, Error>({
        queryKey: ["answers-latest-by-user", userId],
        queryFn: () => getLatestAnswersByUser(userId as string),
        enabled: !!userId,
        staleTime: 30 * 1000,
    });
}

// آخرین پاسخ برای یک سؤال مشخص
export function useLatestAnswerByQuestion(questionId: string | undefined) {
    return useQuery<LatestAnswerByQuestionResponse, Error>({
        queryKey: ["answers-latest-by-question", questionId],
        queryFn: () => getLatestAnswerByQuestion(questionId as string),
        enabled: !!questionId,
        staleTime: 30 * 1000,
    });
}

// ثبت پاسخ
export function useCreateAnswer() {
    const qc = useQueryClient();
    return useMutation<AnswerEntity, Error, CreateAnswerPayload>({
        mutationFn: createAnswer,
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["answers-latest"] });
            qc.invalidateQueries({
                predicate: (q) =>
                    Array.isArray(q.queryKey) &&
                    typeof q.queryKey[0] === "string" &&
                    (q.queryKey[0] === "answers-latest-by-user" ||
                        q.queryKey[0] === "answers-latest-by-question"),
            });
        },
    });
}

export function useFinishExam() {
    const qc = useQueryClient();
    return useMutation<void, Error, string>({
        mutationFn: finishExam,
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["answers-latest"] });
            qc.invalidateQueries({ queryKey: ["answers-latest-by-user"] });
            qc.invalidateQueries({ queryKey: ["answers-latest-by-question"] });
            qc.invalidateQueries({ queryKey: ["default-exam"] });
        },
    });
}


