
import type {
    MediaUploadResponse,
    MediaRemoveRequest,
    MediaRemoveResponse,
} from "@/types/types";
import apiClient from "@/lib/apiClient";

export async function uploadMedia(file: File): Promise<MediaUploadResponse> {
    const formData = new FormData();
    formData.append("file", file);

    const { data } = await apiClient.post<MediaUploadResponse>(
        "/media/ftp/upload",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
    );
    return data;
}

export async function removeMediaByUrl(
    payload: MediaRemoveRequest
): Promise<MediaRemoveResponse> {
    const { data } = await apiClient.delete<MediaRemoveResponse>(
        "/media/ftp/remove",
        { data: payload }
    );
    return data;
}
