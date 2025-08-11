
"use client";
import { useEffect } from "react";
import { useAuthStore } from "@/store/authStore";

export default function ClearAuthOnAuthPages() {
    const setUser = useAuthStore(s => s.setUser);
    useEffect(() => { setUser(null); }, [setUser]);
    return null;
}
