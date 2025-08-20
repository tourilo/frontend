import {useMutation, useQuery, useQueryClient, UseQueryOptions} from "@tanstack/react-query";
import {
    createDestination,
    getDestinations,
    getDestinationById,
    updateDestination,
    deleteDestination, getBestDestinations,
} from "@/api/destination/destinationService";
import type {
    CreateDestinationDto,
    UpdateDestinationDto,
    GetDestinationsParams,
    GetDestinationsResponse,
    Destination,
} from "@/types/types";


export function useDestinations(params: GetDestinationsParams = {}) {
    return useQuery<GetDestinationsResponse, Error>({
        queryKey: ["destinations", params],
        queryFn: () => getDestinations(params),
    });
}

export function useDestination(id?: string) {
    return useQuery<Destination, Error>({
        queryKey: ["destination", id],
        queryFn: () => getDestinationById(id as string),
        enabled: !!id,
    });
}

export function useCreateDestination() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (body: CreateDestinationDto) => createDestination(body),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["destinations"] });
        },
    });
}

export function useUpdateDestination() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({ id, body }: { id: string; body: UpdateDestinationDto }) =>
            updateDestination(id, body),
        onSuccess: (_data, variables) => {
            qc.invalidateQueries({ queryKey: ["destinations"] });
            qc.invalidateQueries({ queryKey: ["destination", variables.id] });
        },
    });
}

export function useDeleteDestination() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (id: string) => deleteDestination(id),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["destinations"] });
        },
    });
}

export function useBestDestinations(
    options?: Omit<UseQueryOptions<Destination[], Error>, "queryKey" | "queryFn">
) {
    return useQuery<Destination[], Error>({
        queryKey: ["destinations", "best"],
        queryFn: getBestDestinations,
        staleTime: 5 * 60 * 1000,
        ...options,
    });
}