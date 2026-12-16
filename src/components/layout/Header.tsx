
import { Bell, Search } from "lucide-react";

export default function Header() {
    return (
        <header className="topbar">
            <div className="breadcrumb">
                Workspace <span>/</span> Overview
            </div>

            <div className="header-actions">
                <div className="header-search">
                    <Search size={16} />
                    <span>Search anything...</span>
                    <kbd>⌘ K</kbd>
                </div>

                <button className="icon-button" aria-label="Notifications">
                    <Bell size={19} />
                    <span className="notification-dot" />
                </button>
            </div>
        </header>
    );
}
