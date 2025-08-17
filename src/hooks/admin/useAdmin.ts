
"use client";

import { useMutation, useQuery, useQueryClient, keepPreviousData } from "@tanstack/react-query";
import {
    createAdmin,
    getAdmins,
    updateAdmin,
    deleteAdmin,
} from "@/api/users/userService";
import type { AdminListQuery, GetAdminResponse } from "@/types/types";
import type { UpdateAdminPayload } from "@/types/types";

export function useCreateAdmin() {
    const qc = useQueryClient();
    return useMutation<void, Error, { username: string; password: string }>({
        mutationFn: (vars) => createAdmin(vars),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["admins"] });
        },
    });
}

export function useGetAdmins(params: AdminListQuery) {
    return useQuery<GetAdminResponse, Error>({
        queryKey: ["admins", params],
        queryFn: () => getAdmins(params),
        placeholderData: keepPreviousData,
        staleTime: 60 * 1000,
    });
}

export function useUpdateAdmin() {
    const qc = useQueryClient();
    return useMutation<void, Error, UpdateAdminPayload>({
        mutationFn: updateAdmin,
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["admins"] });
        },
    });
}

export function useDeleteAdmin() {
    const qc = useQueryClient();
    return useMutation<void, Error, string>({
        mutationFn: (adminId) => deleteAdmin(adminId),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["admins"] });
        },
    });
}
