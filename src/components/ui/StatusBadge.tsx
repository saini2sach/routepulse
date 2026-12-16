
import type { ShipmentStatus, RiskLevel } from
    "../../features/shipments/types/shipment.types";

type Props = {
    status?: ShipmentStatus;
    risk?: RiskLevel;
};

export default function StatusBadge({ status, risk }: Props) {
    const value = status ?? risk ?? "Low";

    const className = value.toLowerCase().replaceAll(" ", "-");

    return (
        <span className={`status-badge ${className}`}>
            <span className="status-dot" />
            {value}
        </span>
    );
}
