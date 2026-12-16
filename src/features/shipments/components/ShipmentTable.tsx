
import { useState } from "react";
import { Search, ArrowUpDown, Eye } from "lucide-react";
import type { Shipment } from "../types/shipment.types";
import StatusBadge from "../../../components/ui/StatusBadge";

type Props = {
    shipments: Shipment[];
    search: string;
    onSearchChange: (value: string) => void;
    statusFilter: string;
    onStatusChange: (value: string) => void;
    onSelect: (shipment: Shipment) => void;
};

export default function ShipmentTable({
    shipments,
    search,
    onSearchChange,
    statusFilter,
    onStatusChange,
    onSelect,
}: Props) {
    const [sortAsc, setSortAsc] = useState(true);

    const sortedShipments = [...shipments].sort((a, b) => {
        const comparison = a.estimatedDelivery.localeCompare(
            b.estimatedDelivery
        );

        return sortAsc ? comparison : -comparison;
    });

    return (
        <section className="panel shipment-panel">
            <div className="panel-heading">
                <div>
                    <h3>Shipment Overview</h3>
                    <p>Monitor and manage your active shipments.</p>
                </div>
                <span className="record-count">
                    {shipments.length} records
                </span>
            </div>

            <div className="table-toolbar">
                <div className="search-input">
                    <Search size={17} />
                    <input
                        value={search}
                        onChange={(e) => onSearchChange(e.target.value)}
                        placeholder="Search shipment, location or carrier..."
                        aria-label="Search shipments"
                    />
                </div>

                <select
                    value={statusFilter}
                    onChange={(e) => onStatusChange(e.target.value)}
                    aria-label="Filter by shipment status"
                >
                    <option value="All">All statuses</option>
                    <option value="In Transit">In Transit</option>
                    <option value="At Risk">At Risk</option>
                    <option value="Delayed">Delayed</option>
                    <option value="Delivered">Delivered</option>
                </select>
            </div>

            <div className="table-scroll">
                <table>
                    <thead>
                        <tr>
                            <th>Shipment ID</th>
                            <th>Route</th>
                            <th>Carrier</th>
                            <th>Status</th>
                            <th>Risk</th>
                            <th>
                                <button
                                    className="sort-button"
                                    onClick={() => setSortAsc(!sortAsc)}
                                >
                                    Delivery <ArrowUpDown size={13} />
                                </button>
                            </th>
                            <th></th>
                        </tr>
                    </thead>

                    <tbody>
                        {sortedShipments.map((shipment) => (
                            <tr key={shipment.id}>
                                <td>
                                    <strong>{shipment.id}</strong>
                                </td>
                                <td>
                                    <div className="route-cell">
                                        <span>{shipment.origin.split(",")[0]}</span>
                                        <span className="route-arrow">→</span>
                                        <span>{shipment.destination.split(",")[0]}</span>
                                    </div>
                                </td>
                                <td>{shipment.carrier}</td>
                                <td>
                                    <StatusBadge status={shipment.status} />
                                </td>
                                <td>
                                    <StatusBadge risk={shipment.riskLevel} />
                                </td>
                                <td>
                                    {new Date(
                                        shipment.estimatedDelivery + "T00:00:00"
                                    ).toLocaleDateString("en-IN", {
                                        day: "2-digit",
                                        month: "short",
                                        year: "numeric",
                                    })}
                                </td>
                                <td>
                                    <button
                                        className="view-button"
                                        onClick={() => onSelect(shipment)}
                                        aria-label={`View ${shipment.id}`}
                                    >
                                        <Eye size={17} />
                                    </button>
                                </td>
                            </tr>
                        ))}

                        {sortedShipments.length === 0 && (
                            <tr>
                                <td colSpan={7}>
                                    <div className="empty-state">
                                        <Search size={24} />
                                        <strong>No shipments found</strong>
                                        <span>Try changing your search or filters.</span>
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    );
}
