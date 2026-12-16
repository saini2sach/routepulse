
import { X, MapPin, Truck, CalendarDays } from "lucide-react";
import type { Shipment } from "../types/shipment.types";
import StatusBadge from "../../../components/ui/StatusBadge";

type Props = {
    shipment: Shipment | null;
    onClose: () => void;
    onResolve: (id: string) => void;
};

export default function ShipmentDetails({
    shipment,
    onClose,
    onResolve,
}: Props) {
    if (!shipment) return null;

    return (
        <div className="drawer-backdrop" onClick={onClose}>
            <aside
                className="details-drawer"
                role="dialog"
                aria-modal="true"
                aria-labelledby="shipment-detail-title"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="drawer-header">
                    <div>
                        <span className="eyebrow">SHIPMENT DETAILS</span>
                        <h2 id="shipment-detail-title">{shipment.id}</h2>
                    </div>

                    <button
                        className="icon-button"
                        onClick={onClose}
                        aria-label="Close shipment details"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="drawer-section">
                    <h3>Current status</h3>
                    <div className="detail-badges">
                        <StatusBadge status={shipment.status} />
                        <StatusBadge risk={shipment.riskLevel} />
                    </div>
                    {shipment.riskReason && (
                        <div className="risk-message">
                            <strong>Risk identified</strong>
                            <p>{shipment.riskReason}</p>
                        </div>
                    )}
                </div>

                <div className="drawer-section">
                    <h3>Shipment information</h3>

                    <div className="detail-row">
                        <MapPin size={17} />
                        <div>
                            <small>Origin</small>
                            <strong>{shipment.origin}</strong>
                        </div>
                    </div>

                    <div className="detail-row">
                        <MapPin size={17} />
                        <div>
                            <small>Destination</small>
                            <strong>{shipment.destination}</strong>
                        </div>
                    </div>

                    <div className="detail-row">
                        <Truck size={17} />
                        <div>
                            <small>Carrier</small>
                            <strong>{shipment.carrier}</strong>
                        </div>
                    </div>

                    <div className="detail-row">
                        <CalendarDays size={17} />
                        <div>
                            <small>Estimated delivery</small>
                            <strong>{shipment.estimatedDelivery}</strong>
                        </div>
                    </div>
                </div>

                <div className="drawer-section">
                    <h3>Delivery progress</h3>
                    <div className="progress-track">
                        <div
                            className="progress-fill"
                            style={{ width: `${shipment.progress}%` }}
                        />
                    </div>
                    <strong>{shipment.progress}% completed</strong>
                </div>

                <div className="drawer-section">
                    <h3>Tracking timeline</h3>

                    {shipment.trackingEvents.length > 0 ? (
                        <div className="timeline">
                            {shipment.trackingEvents.map((event) => (
                                <div className="timeline-item" key={event.id}>
                                    <span
                                        className={`timeline-dot ${event.completed ? "completed" : ""
                                            }`}
                                    />
                                    <div>
                                        <strong>{event.title}</strong>
                                        <p>{event.location}</p>
                                        <small>
                                            {new Date(event.timestamp).toLocaleString()}
                                        </small>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="muted-text">
                            No tracking events available.
                        </p>
                    )}
                </div>

                {shipment.status !== "Delivered" && (
                    <div className="drawer-footer">
                        <button
                            className="primary-button"
                            onClick={() => onResolve(shipment.id)}
                        >
                            Mark as delivered
                        </button>
                    </div>
                )}
            </aside>
        </div>
    );
}
