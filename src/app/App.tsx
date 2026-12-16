
import {
    Package,
    Truck,
    AlertTriangle,
    CheckCircle2,
    Activity,
} from "lucide-react";

import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";
import MetricCard from "../components/ui/MetricCard";

import ShipmentTable from "../features/shipments/components/ShipmentTable";
import ShipmentDetails from "../features/shipments/components/ShipmentDetails";
import { useShipments } from "../features/shipments/hooks/useShipments";

import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
} from "recharts";

const COLORS = ["#2563eb", "#d97706", "#dc2626", "#16a34a"];

export default function App() {
    const {
        shipments,
        metrics,
        search,
        setSearch,
        statusFilter,
        setStatusFilter,
        selectedShipment,
        setSelectedShipment,
        updateStatus,
        loading,
        error,
        reload,
    } = useShipments();

    const chartData = [
        { name: "In Transit", value: metrics.inTransit },
        { name: "At Risk", value: metrics.atRisk },
        { name: "Delayed", value: metrics.delayed },
        { name: "Delivered", value: metrics.delivered },
    ];

    function handleResolve(id: string) {
        updateStatus(id, "Delivered");
        setSelectedShipment(null);
    }

    if (loading) {
        return (
            <div className="panel state-panel" role="status">
                <div className="loader" />
                <strong>Loading shipments...</strong>
                <p>Please wait while we retrieve shipment data.</p>
            </div>
        )
    }

    if (error) {
        return (
            <div className="panel state-panel" role="alert">
                <AlertTriangle size={28} color="#dc2626" />
                <strong>Unable to load shipments</strong>
                <p>{error}</p>
                <button className="primary-button" onClick={reload}>
                    Try again
                </button>
            </div>
        )
    }

    return (
        <div className="app-layout">
            <Sidebar />

            <main className="main-content">
                <Header />

                <div className="dashboard-content">
                    <div className="page-heading">
                        <div>
                            <h1>Overview</h1>
                            <p>
                                Monitor shipment operations and identify potential
                                delivery disruptions.
                            </p>
                        </div>

                        <div className="live-indicator">
                            <span />
                            Demo data
                        </div>
                    </div>

                    <section className="metrics-grid">
                        <MetricCard
                            title="Total Shipments"
                            value={metrics.total}
                            description="All tracked shipments"
                            icon={<Package size={19} />}
                            tone="blue"
                        />

                        <MetricCard
                            title="In Transit"
                            value={metrics.inTransit}
                            description="Currently moving"
                            icon={<Truck size={19} />}
                            tone="purple"
                        />

                        <MetricCard
                            title="At Risk"
                            value={metrics.atRisk}
                            description="Require attention"
                            icon={<AlertTriangle size={19} />}
                            tone="orange"
                        />

                        <MetricCard
                            title="Delayed"
                            value={metrics.delayed}
                            description="Past estimated delivery"
                            icon={<Activity size={19} />}
                            tone="red"
                        />
                    </section>

                    <section className="analytics-grid">
                        <div className="panel chart-panel">
                            <div className="panel-heading">
                                <div>
                                    <h3>Shipment Distribution</h3>
                                    <p>Current shipment status breakdown</p>
                                </div>
                            </div>

                            <div className="chart-container">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={chartData}
                                            dataKey="value"
                                            nameKey="name"
                                            innerRadius={65}
                                            outerRadius={95}
                                            paddingAngle={4}
                                        >
                                            {chartData.map((entry, index) => (
                                                <Cell
                                                    key={entry.name}
                                                    fill={COLORS[index]}
                                                />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>

                            <div className="chart-legend">
                                {chartData.map((item, index) => (
                                    <div key={item.name}>
                                        <span
                                            className="legend-dot"
                                            style={{ background: COLORS[index] }}
                                        />
                                        {item.name}
                                        <strong>{item.value}</strong>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="panel delivery-panel">
                            <div className="panel-heading">
                                <div>
                                    <h3>Delivery Performance</h3>
                                    <p>Shipment completion overview</p>
                                </div>
                            </div>

                            <div className="delivery-summary">
                                <div className="delivery-icon">
                                    <CheckCircle2 size={25} />
                                </div>
                                <div>
                                    <h2>{metrics.delivered}</h2>
                                    <p>Successfully delivered</p>
                                </div>
                            </div>

                            <div className="delivery-progress">
                                <div>
                                    <span>Completed shipments</span>
                                    <strong>
                                        {metrics.total
                                            ? Math.round(
                                                (metrics.delivered / metrics.total) * 100
                                            )
                                            : 0}%
                                    </strong>
                                </div>
                                <div className="progress-track">
                                    <div
                                        className="progress-fill"
                                        style={{
                                            width: `${metrics.total
                                                ? (metrics.delivered / metrics.total) * 100
                                                : 0
                                                }%`,
                                        }}
                                    />
                                </div>
                            </div>

                            <div className="delivery-note">
                                <span>Operational snapshot</span>
                                <strong>{metrics.total} shipments tracked</strong>
                            </div>
                        </div>
                    </section>

                    <ShipmentTable
                        shipments={shipments}
                        search={search}
                        onSearchChange={setSearch}
                        statusFilter={statusFilter}
                        onStatusChange={setStatusFilter}
                        onSelect={setSelectedShipment}
                    />
                </div>
            </main>

            <ShipmentDetails
                shipment={selectedShipment}
                onClose={() => setSelectedShipment(null)}
                onResolve={handleResolve}
            />
        </div>
    );
}

