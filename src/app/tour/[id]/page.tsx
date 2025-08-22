// src/app/tour/[id]/page.tsx
import React from "react";
import TourDetailShell from "@/components/tours/TourDetailShell";

type PageProps = {
    params: Promise<{ id: string }>;
    searchParams?: Promise<{ callbackUrl?: string }>;
};

export default async function TourDetailPage({ params, searchParams }: PageProps) {
    const { id } = await params;
    const sp = (await searchParams) ?? {};
    const callbackUrl = sp.callbackUrl ?? "/destinations";

    return <TourDetailShell id={id} callbackUrl={callbackUrl} />;
}
