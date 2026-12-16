
import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor, act } from "@testing-library/react";
import { useShipments } from "./useShipments";
import { mockShipments } from "../data/mockShipments";
import { getShipments } from "../services/shipmentService";

vi.mock("../services/shipmentService", () => ({
    getShipments: vi.fn(),
}));

describe("useShipments", () => {
    beforeEach(() => {
        vi.mocked(getShipments).mockReset();
        vi.mocked(getShipments).mockResolvedValue(mockShipments);
    });

    it("loads shipments successfully", async () => {
        const { result } = renderHook(() => useShipments());

        expect(result.current.loading).toBe(true);

        await waitFor(() => {
            expect(result.current.loading).toBe(false);
        });

        expect(result.current.shipments).toHaveLength(
            mockShipments.length
        );
    });

    it("filters shipments by search query", async () => {
        const { result } = renderHook(() => useShipments());

        await waitFor(() => {
            expect(result.current.loading).toBe(false);
        });

        act(() => {
            result.current.setSearch("SHP-2026-002");
        });

        expect(result.current.shipments).toHaveLength(1);
        expect(result.current.shipments[0].id).toBe(
            "SHP-2026-002"
        );
    });

    it("filters shipments by status", async () => {
        const { result } = renderHook(() => useShipments());

        await waitFor(() => {
            expect(result.current.loading).toBe(false);
        });

        act(() => {
            result.current.setStatusFilter("Delayed");
        });

        expect(
            result.current.shipments.every(
                (shipment) => shipment.status === "Delayed"
            )
        ).toBe(true);
    });

    it("updates shipment status and metrics", async () => {
        const { result } = renderHook(() => useShipments());

        await waitFor(() => {
            expect(result.current.loading).toBe(false);
        });

        const shipmentId = "SHP-2026-002";

        act(() => {
            result.current.updateStatus(shipmentId, "Delivered");
        });

        const updated = result.current.shipments.find(
            (shipment) => shipment.id === shipmentId
        );

        expect(updated?.status).toBe("Delivered");
        expect(updated?.progress).toBe(100);
        expect(updated?.actualDelivery).toBeDefined();
    });

    it("handles API failure", async () => {
        vi.mocked(getShipments).mockRejectedValue(
            new Error("Network error")
        );

        const { result } = renderHook(() => useShipments());

        await waitFor(() => {
            expect(result.current.loading).toBe(false);
        });

        expect(result.current.error).toBe("Network error");
        expect(result.current.shipments).toHaveLength(0);
    });
});
