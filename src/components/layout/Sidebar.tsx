
import {
    LayoutDashboard,
    Package,
    Truck,
    MapPin,
    Settings,
    HelpCircle,
} from "lucide-react";

const navigation = [
    { label: "Overview", icon: LayoutDashboard },
    { label: "Shipments", icon: Package },
    { label: "Carriers", icon: Truck },
    { label: "Locations", icon: MapPin },
];

export default function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="brand">
                <div className="brand-icon">
                    <Package size={22} />
                </div>
                <span>RoutePulse</span>
            </div>

            <div className="nav-section">
                <p className="nav-heading">WORKSPACE</p>

                {navigation.map(({ label, icon: Icon }, index) => (
                    <button
                        key={label}
                        className={`nav-item ${index === 0 ? "active" : ""}`}
                    >
                        <Icon size={18} />
                        <span>{label}</span>
                    </button>
                ))}
            </div>

            <div className="sidebar-bottom">
                <button className="nav-item">
                    <HelpCircle size={18} />
                    <span>Help & Support</span>
                </button>
                <button className="nav-item">
                    <Settings size={18} />
                    <span>Settings</span>
                </button>

                <div className="user-profile">
                    <div className="avatar">JD</div>
                    <div>
                        <strong>John Doe</strong>
                        <small>Operations Manager</small>
                    </div>
                </div>
            </div>
        </aside>
    );
}
