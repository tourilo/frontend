// src/app/plans/[id]/page.tsx
import React from "react";
import PlanDetailShell from "@/components/plans/PlanDetailShell";


type PageProps = {
    params: Promise<{ id: string }>;
    searchParams?: Promise<{ callbackUrl?: string }>;
};

export default async function PlanDetailPage({ params, searchParams }: PageProps) {
    const { id } = await params;

    const sp = searchParams ? await searchParams : undefined;
    const callbackUrl = sp?.callbackUrl ?? "/dashboard/user/history";

    return <PlanDetailShell id={id} callbackUrl={callbackUrl} />;
}
