// src/lib/apiClient.ts
import axios, { AxiosError, AxiosRequestConfig } from "axios";
import { toastError } from "@/utils/toast";
import { useAuthStore } from "@/store/authStore";

type BackendError = {
    error?: { fa?: string; en?: string };
    message?: string;
} & Record<string, unknown>;

type RetriableConfig = AxiosRequestConfig & { _retry?: boolean };

const apiClient = axios.create({ baseURL: "/api/proxy" });

apiClient.interceptors.response.use(
    (res) => res,
    async (err: unknown) => {
        const axiosErr = err as AxiosError<BackendError>;
        const response = axiosErr.response;
        const status = response?.status;
        const cfg = (axiosErr.config ?? {}) as RetriableConfig;

        if (axiosErr.code === "ERR_CANCELED") return Promise.reject(axiosErr);


        if (status === 401 && !cfg._retry) {
            cfg._retry = true;
            try {
                const resp = await fetch("/api/refresh", { method: "GET", credentials: "include" });
                if (!resp.ok) throw new Error("refresh-failed");
                return apiClient(cfg);
            } catch {
                useAuthStore.getState().setUser(null);
                if (typeof window !== "undefined") window.location.href = "/auth";
                return Promise.reject(axiosErr);
            }
        }


        if (status && status !== 401) {
            const faMsg =
                response?.data?.error?.fa ??
                "خطای ناشناخته‌ای رخ داد";
            toastError(faMsg);
        }

        return Promise.reject(axiosErr);
    }
);

export default apiClient;
