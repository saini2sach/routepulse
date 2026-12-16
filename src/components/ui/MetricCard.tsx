
import type { ReactNode } from "react";

type Props = {
    title: string;
    value: number;
    description: string;
    icon: ReactNode;
    tone: string;
};

export default function MetricCard({
    title,
    value,
    description,
    icon,
    tone,
}: Props) {
    return (
        <div className="metric-card">
            <div className="metric-top">
                <span>{title}</span>
                <div className={`metric-icon ${tone}`}>
                    {icon}
                </div>
            </div>

            <div className="metric-value">{value}</div>
            <p className="metric-description">{description}</p>
        </div>
    );
}
