// src/components/auth/SessionHydrator.tsx
"use client";

import { useEffect } from "react";
import { useHydrateUser } from "@/hooks/auth/useAuth";
import { useAuthStore } from "@/store/authStore";

export default function SessionHydrator() {
    const { data: user, status } = useHydrateUser();
    const setUser = useAuthStore((s) => s.setUser);

    useEffect(() => {
        if (status === "success" && user) {
            setUser(user);
        }
        if (status === "error") {
            setUser(null);
        }
    }, [status, user, setUser]);
    return null;
}
