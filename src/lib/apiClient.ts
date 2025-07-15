import axios from "axios";
import { useAuthStore } from "@/store/authStore";
import { refreshToken as refreshTokenApi } from "@/api/users/userService";

const apiClient = axios.create({
    baseURL: process.env.NEXT_PUBLIC_BACKEND_URL,
});

let isRefreshing = false;
let queue: Array<(token: string) => void> = [];

apiClient.interceptors.request.use((config) => {
    const { accessToken } = useAuthStore.getState();
    if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
    return config;
});

apiClient.interceptors.response.use(
    (res) => res,
    async (err) => {
        const { response, config } = err;
        if (!response || response.status !== 401 || config._retry) {
            return Promise.reject(err);
        }

        // 401 ⇒ سعی برای رفرش
        config._retry = true;
        const store = useAuthStore.getState();

        // اگر هم‌زمان چند درخواست 401 شد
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
        } catch (refreshErr) {
            store.clearTokens();
            if (typeof window !== "undefined") window.location.href = "/sign-in";
            return Promise.reject(refreshErr);
        } finally {
            isRefreshing = false;
        }
    }
);

export default apiClient;
