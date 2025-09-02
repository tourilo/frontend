// src/api/comments/commentService.ts
import apiClient from "@/lib/apiClient";
import type {
    Comment,
    CreateCommentDto,
    GetCommentsParams,
    PagedResponse,
} from "@/types/types";

const BASE = "/comment";

/** Create */
export async function createComment(payload: CreateCommentDto): Promise<void> {
    await apiClient.post(BASE, payload);
}

/** List (admin) => /comment?page&page_size&entity_type&entity_id */
export async function getComments(
    params: GetCommentsParams = {}
): Promise<PagedResponse<Comment>> {
    const { data } = await apiClient.get<PagedResponse<Comment>>(BASE, { params });
    return data;
}

/** List valid => /comment/valid?... (برای نمایش عمومی/کلاینت) */
export async function getValidComments(
    params: Required<Pick<GetCommentsParams, "entity_id" | "entity_type">> &
        Pick<GetCommentsParams, "page" | "page_size">
): Promise<PagedResponse<Comment>> {
    const { data } = await apiClient.get<PagedResponse<Comment>>(`${BASE}/valid`, {
        params,
    });
    return data;
}

/** Get one => /comment/:id */
export async function getComment(id: string): Promise<Comment> {
    const { data } = await apiClient.get<Comment>(`${BASE}/${id}`);
    return data;
}

/** Verify => /comment/:id/verify  (PUT { validate: boolean }) */
export async function verifyComment(
    id: string,
    validate: boolean
): Promise<void> {
    await apiClient.put(`${BASE}/${id}/verify`, { validate });
}

/** Delete => /comment/:id */
export async function deleteComment(id: string): Promise<void> {
    await apiClient.delete(`${BASE}/${id}`);
}
