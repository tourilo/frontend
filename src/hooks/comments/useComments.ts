// src/hooks/comments/useComments.ts
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
    Comment,
    CreateCommentDto,
    GetCommentsParams,
    PagedResponse,
} from "@/types/types";
import {
    createComment,
    deleteComment,
    getComment,
    getComments,
    getValidComments,
    verifyComment,
} from "@/api/comments/commentService";

const QK = {
    all: ["comments"] as const,
    list: (params?: GetCommentsParams) => ["comments", "list", params ?? {}] as const,
    valid: (params: {
        entity_id: string;
        entity_type: "tour" | "plan";
        page?: number;
        page_size?: number;
    }) => ["comments", "valid", params] as const,
    one: (id?: string) => ["comments", "one", id] as const,
};

// نوع پارامترهای بخش valid را از خود QK استخراج می‌کنیم تا تایپ دقیق داشته باشیم
type ValidParams = Parameters<typeof QK.valid>[0];

/** List (admin) */
export function useComments(params: GetCommentsParams = {}, enabled = true) {
    return useQuery<PagedResponse<Comment>, Error>({
        queryKey: QK.list(params),
        queryFn: () => getComments(params),
        enabled,
    });
}

/** List valid (public-facing) */
export function useValidComments(
    params: Required<Pick<GetCommentsParams, "entity_id" | "entity_type">> &
        Pick<GetCommentsParams, "page" | "page_size">,
    enabled = true
) {
    return useQuery<PagedResponse<Comment>, Error>({
        queryKey: QK.valid(params),
        queryFn: () => getValidComments(params),
        enabled: Boolean(params?.entity_id && params?.entity_type) && enabled,
    });
}

/** Get one */
export function useComment(id?: string, enabled = true) {
    return useQuery<Comment, Error>({
        queryKey: QK.one(id),
        queryFn: () => getComment(id as string),
        enabled: Boolean(id) && enabled,
    });
}

/** Create */
export function useCreateComment() {
    const qc = useQueryClient();
    return useMutation<void, Error, CreateCommentDto>({
        mutationFn: (body) => createComment(body),
        onSuccess: (_data, variables) => {
            // کل فضای comments را invalidate کن
            qc.invalidateQueries({ queryKey: QK.all });

            // invalidate ظریف‌تر فقط برای valid همان entity
            qc.invalidateQueries({
                predicate: (q) => {
                    const k = q.queryKey;
                    // انتظار داریم فرم کلیـد: ["comments", "valid", params]
                    if (
                        Array.isArray(k) &&
                        k[0] === "comments" &&
                        k[1] === "valid" &&
                        typeof k[2] === "object" &&
                        k[2] !== null
                    ) {
                        const p = k[2] as ValidParams;
                        return (
                            p.entity_id === variables.entity_id &&
                            p.entity_type === variables.entity_type
                        );
                    }
                    return false;
                },
            });
        },
    });
}

/** Verify */
export function useVerifyComment() {
    const qc = useQueryClient();
    return useMutation<void, Error, { id: string; validate: boolean }>({
        mutationFn: ({ id, validate }) => verifyComment(id, validate),
        onSuccess: (_d, { id }) => {
            qc.invalidateQueries({ queryKey: QK.one(id) });
            qc.invalidateQueries({ queryKey: QK.all });
        },
    });
}

/** Delete */
export function useDeleteComment() {
    const qc = useQueryClient();
    return useMutation<void, Error, string>({
        mutationFn: (id) => deleteComment(id),
        onSuccess: (_d, id) => {
            qc.invalidateQueries({ queryKey: QK.one(id) });
            qc.invalidateQueries({ queryKey: QK.all });
        },
    });
}
