"use client";

import { useMutation } from "@tanstack/react-query";
import {
    uploadMedia,
    removeMediaByUrl,
} from "@/api/media/mediaService";
import type {
    MediaUploadResponse,
    MediaRemoveRequest,
    MediaRemoveResponse,
} from "@/types/types";


export function useUploadMedia() {
    return useMutation<MediaUploadResponse, Error, File>({
        mutationFn: uploadMedia,

    });
}

export function useRemoveMedia() {
    return useMutation<MediaRemoveResponse, Error, MediaRemoveRequest>({
        mutationFn: removeMediaByUrl,
    });
}
