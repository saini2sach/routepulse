
import { mockShipments } from "../data/mockShipments";
import type { Shipment } from "../types/shipment.types";

const SIMULATE_ERROR = false;

export async function getShipments(): Promise<Shipment[]> {
    await new Promise((resolve) => setTimeout(resolve, 700));

    if (SIMULATE_ERROR) {
        throw new Error("Unable to load shipments. Please try again.");
    }

    return mockShipments;
}
