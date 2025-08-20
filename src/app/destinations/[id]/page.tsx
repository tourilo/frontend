// src/app/destinations/[id]/page.tsx
import DestinationDetailShell from "@/components/destinations/DestinationDetailShell";

type PageProps = {
    params: Promise<{ id: string }>;
    searchParams?: Promise<{ callbackUrl?: string }>;
};

export default async function DestinationDetailPage({ params, searchParams }: PageProps) {
    const { id } = await params;

    const sp = searchParams ? await searchParams : undefined;
    const callbackUrl = sp?.callbackUrl ?? "/destinations";

    return <DestinationDetailShell id={id} callbackUrl={callbackUrl} />;
}
