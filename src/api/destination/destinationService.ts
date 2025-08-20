
import type {
    CreateDestinationDto,
    UpdateDestinationDto,
    GetDestinationsParams,
    GetDestinationsResponse,
    Destination,
} from "@/types/types";
import apiClient from "@/lib/apiClient";

const BASE = "/destination";


export async function createDestination(body: CreateDestinationDto): Promise<Destination> {
    const { data } = await apiClient.post(BASE, body);
    return data;
}

// List (get all)
export async function getDestinations(params: GetDestinationsParams = {}): Promise<GetDestinationsResponse> {
    const { data } = await apiClient.get(BASE, { params });
    return data;
}

// Get one by ID
export async function getDestinationById(id: string): Promise<Destination> {
    const { data } = await apiClient.get(`${BASE}/${id}`);
    return data;
}

export const updateDestination = async (
    id: string,
    payload: UpdateDestinationDto
): Promise<Destination> => {
    const { data } = await apiClient.put(`${BASE}/${id}`, payload);
    return data;
};

// Delete
export async function deleteDestination(id: string): Promise<void> {
    await apiClient.delete(`${BASE}/${id}`);
}

export async function getBestDestinations(): Promise<Destination[]> {
    const { data } = await apiClient.get<Destination[]>(`${BASE}/best-destination`);
    return data;
}

