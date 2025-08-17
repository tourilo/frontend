import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
    createExam,
    getExams,
    getExam,
    updateExam,
    deleteExam, GetExamsParams, setDefaultExam, getDefaultExam,
} from "@/api/examination/examinationService";
import type {
    CreateExamPayload,
    UpdateExamPayload,
    GetExamsResponse,
    Examination,
} from "@/types/types";

export function useCreateExam() {
    const qc = useQueryClient();
    return useMutation<Examination, Error, CreateExamPayload>({
        mutationFn: createExam,
        onSuccess: () => qc.invalidateQueries({ queryKey: ["exams"] }),
    });
}


export function useExams(params: GetExamsParams) {
    return useQuery<GetExamsResponse, Error>({
        queryKey: ["exams", params],
        queryFn: () => getExams(params)
    });
}

export function useExam(id: string) {
    return useQuery<Examination, Error>({
        queryKey: ["exam", id],
        queryFn: () => getExam(id),
        enabled: !!id,
    });
}


export function useUpdateExam(id: string) {
    const qc = useQueryClient();
    return useMutation<Examination, Error, UpdateExamPayload>({
        mutationFn: (payload) => updateExam(id, payload),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["exam", id] });
            qc.invalidateQueries({ queryKey: ["exams"] });
        },
    });
}


export function useDeleteExam() {
    const qc = useQueryClient();
    return useMutation<void, Error, string>({
        mutationFn: deleteExam,
        onSuccess: () => qc.invalidateQueries({ queryKey: ["exams"] }),
    });
}

export function useSetDefaultExam() {
    const qc = useQueryClient();
    return useMutation<void, Error, string>({
        mutationFn: (id) => setDefaultExam(id),
        onSuccess: (_data, id) => {
            qc.invalidateQueries({ queryKey: ["exams"] });
            qc.invalidateQueries({ queryKey: ["exam", id] });
            qc.invalidateQueries({ queryKey: ["default-exam"] });
        },
    });
}

export function useDefaultExam() {
    return useQuery<Examination, Error>({
        queryKey: ["default-exam"],
        queryFn: getDefaultExam,
    });
}