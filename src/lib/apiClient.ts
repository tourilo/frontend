// lib/apiClient.ts
import axios from "axios";
import { useAuthStore } from "@/store/authStore";
import { refreshToken as refreshTokenApi } from "@/api/users/userService";
import {toastError} from "@/utils/toast";

const apiClient = axios.create({
    baseURL: process.env.NEXT_PUBLIC_BACKEND_URL,
    headers:{

    }
});

let isRefreshing = false;
let queue: Array<(token: string) => void> = [];


apiClient.interceptors.request.use((config) => {
    const { accessToken } = useAuthStore.getState();
    if (!config.headers?.Authorization && accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
});


apiClient.interceptors.response.use(
    (res) => res,
    async (err) => {
        const { response, config } = err;
        const status = response?.status;

        if (status && status !== 401) {
            const faMsg =
                response?.data?.error?.fa ??
                response?.data?.message ??
                err.message ??
                "خطای ناشناخته‌ای رخ داد";
            toastError(faMsg);
            return Promise.reject(err);
        }


        if (!response || config._retry) {
            return Promise.reject(err);
        }


        config._retry = true;
        const store = useAuthStore.getState();

        if (isRefreshing) {
            return new Promise((resolve) => {
                queue.push((token: string) => {
                    config.headers.Authorization = `Bearer ${token}`;
                    resolve(apiClient(config));
                });
            });
        }

        isRefreshing = true;
        try {
            const data = await refreshTokenApi(store.refreshToken!);
            store.setTokens(data.access_token, store.refreshToken!);

            queue.forEach((cb) => cb(data.access_token));
            queue = [];

            config.headers.Authorization = `Bearer ${data.access_token}`;
            return apiClient(config);
        } catch {
            store.clearTokens();
            toastError("نشست به پایان رسید؛ لطفاً دوباره وارد شوید");
            if (typeof window !== "undefined") window.location.href = "/auth";
            return Promise.reject(err);
        } finally {
            isRefreshing = false;
        }
    }
);

export default apiClient;
