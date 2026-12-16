
export type ShipmentStatus =
    | "In Transit"
    | "Delayed"
    | "Delivered"
    | "At Risk";

export type RiskLevel = "Low" | "Medium" | "High";

export interface Shipment {
    id: string;
    origin: string;
    destination: string;
    carrier: string;
    status: ShipmentStatus;
    riskLevel: RiskLevel;
    estimatedDelivery: string;
    actualDelivery?: string;
    lastUpdated: string;
    progress: number;
    riskReason?: string;
    trackingEvents: {
        id: string;
        title: string;
        location: string;
        timestamp: string;
        completed: boolean;
    }[];
}
