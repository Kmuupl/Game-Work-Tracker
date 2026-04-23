import { useState } from "react";
import "./CompanyList.css";

const statusLabels = {
    no: "❌ Not checked",
    yes: "✅ Checked",
    applied: "📤 Applied",
    responded: "💬 Responded",
};

const nextStatus = {
    no: "yes",
    yes: "applied",
    applied: "responded",
    responded: "no",
};

export default function CompanyList({ companies, onUpdate }) {
    const handleCycle = (id) => {
        onUpdate((prev) =>
            prev.map((c) =>
                c.id === id ? { ...c, status: nextStatus[c.status] } : c
            )
        );
    };

    return (
        <div className="company-list">
            <h2>🎯 Daily Market Scan</h2>
            <ul>
                {companies.map((c) => (
                    <li key={c.id} className="company-item">
                        <span className="company-name">{c.name}</span>
                        <button
                            title="Click to cycle: Not checked → Checked → Applied → Responded"
                            className={`status-btn status-${c.status}`}
                            onClick={() => handleCycle(c.id)}
                        >
                            {statusLabels[c.status]}
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}