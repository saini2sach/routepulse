
import { useCallback, useEffect, useMemo, useState } from "react";
import { getShipments } from "../services/shipmentService";
import type {
    Shipment,
    ShipmentStatus,
} from "../types/shipment.types";

export function useShipments() {
    const [shipments, setShipments] = useState<Shipment[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");

    const [selectedShipment, setSelectedShipment] =
        useState<Shipment | null>(null);

    const loadShipments = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            const data = await getShipments();
            setShipments(data);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Something went wrong"
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void loadShipments();
    }, [loadShipments]);

    const filteredShipments = useMemo(() => {
        return shipments.filter((shipment) => {
            const query = search.toLowerCase();

            const matchesSearch =
                shipment.id.toLowerCase().includes(query) ||
                shipment.origin.toLowerCase().includes(query) ||
                shipment.destination.toLowerCase().includes(query) ||
                shipment.carrier.toLowerCase().includes(query);

            const matchesStatus =
                statusFilter === "All" ||
                shipment.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [shipments, search, statusFilter]);

    const metrics = useMemo(() => ({
        total: shipments.length,
        inTransit: shipments.filter(
            (s) => s.status === "In Transit"
        ).length,
        atRisk: shipments.filter(
            (s) => s.status === "At Risk"
        ).length,
        delayed: shipments.filter(
            (s) => s.status === "Delayed"
        ).length,
        delivered: shipments.filter(
            (s) => s.status === "Delivered"
        ).length,
    }), [shipments]);

    const updateStatus = useCallback((
        id: string,
        status: ShipmentStatus
    ) => {
        setShipments((previous) =>
            previous.map((shipment) =>
                shipment.id === id
                    ? {
                        ...shipment,
                        status,
                        progress: status === "Delivered"
                            ? 100
                            : shipment.progress,
                        actualDelivery: status === "Delivered"
                            ? new Date().toISOString().slice(0, 10)
                            : shipment.actualDelivery,
                    }
                    : shipment
            )
        );

        setSelectedShipment((previous) =>
            previous?.id === id
                ? {
                    ...previous,
                    status,
                    progress: status === "Delivered"
                        ? 100
                        : previous.progress,
                    actualDelivery: status === "Delivered"
                        ? new Date().toISOString().slice(0, 10)
                        : previous.actualDelivery,
                }
                : previous
        );
    }, []);

    return {
        shipments: filteredShipments,
        metrics,
        loading,
        error,
        reload: loadShipments,
        search,
        setSearch,
        statusFilter,
        setStatusFilter,
        selectedShipment,
        setSelectedShipment,
        updateStatus,
    };
}
