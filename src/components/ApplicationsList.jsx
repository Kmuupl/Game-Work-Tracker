import { useState } from "react";
import "./ApplicationsList.css";

const STATUSES = ["Applied", "Ignored", "Responded", "Interview", "Offer", "Rejected"];

const statusColors = {
    Applied: "#a0c4ff",
    Ignored: "#ddd",
    Responded: "#ffe0a3",
    Interview: "#c3b1e1",
    Offer: "#b8e6b8",
    Rejected: "#f4a7a7",
};

export default function ApplicationsList({ applications, onUpdate, onDelete, companies }) {
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({
        company: companies.length > 0 ? companies[0].name : "",
        role: "",
        date: new Date().toISOString().slice(0, 10),
        status: "Applied",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.company || !form.role) return;
        const newApp = {
            id: Date.now(),
            company: form.company,
            role: form.role,
            date: form.date,
            status: form.status,
        };
        onUpdate([...applications, newApp]);
        setForm({
            company: companies.length > 0 ? companies[0].name : "",
            role: "",
            date: new Date().toISOString().slice(0, 10),
            status: "Applied",
        });
        setShowForm(false);
    };

    const handleStatusChange = (id, newStatus) => {
        onUpdate(applications.map((app) => (app.id === id ? { ...app, status: newStatus } : app)));
    };

    return (
        <div className="applications-list">
            <h2>📬 My Applications</h2>
            <button className="add-btn" onClick={() => setShowForm(!showForm)}>
                {showForm ? "− Cancel" : "+ Add Application"}
            </button>

            {showForm && (
                <form className="app-form" onSubmit={handleSubmit}>
                    <select
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                    >
                        {companies.map((c) => (
                            <option key={c.id} value={c.name}>
                                {c.name}
                            </option>
                        ))}
                    </select>
                    <input
                        placeholder="Role / Position"
                        value={form.role}
                        onChange={(e) => setForm({ ...form, role: e.target.value })}
                    />
                    <input
                        type="date"
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                    />
                    <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                        {STATUSES.map((s) => (
                            <option key={s} value={s}>{s}</option>
                        ))}
                    </select>
                    <button type="submit">Add</button>
                </form>
            )}

            <ul>
                {applications.map((app) => (
                    <li key={app.id} className="app-item">
                        <div className="app-info">
                            <strong>{app.company}</strong> — {app.role} <br />
                            <small>{app.date}</small>
                        </div>
                        <select
                            value={app.status}
                            onChange={(e) => handleStatusChange(app.id, e.target.value)}
                            style={{ backgroundColor: statusColors[app.status] || "#eee" }}
                        >
                            {STATUSES.map((s) => (
                                <option key={s} value={s}>{s}</option>
                            ))}
                        </select>
                        <button
                            onClick={() => onDelete(app.id)}
                            style={{ background: "none", border: "none", cursor: "pointer", color: "#aaa", fontSize: "1rem" }}
                        >
                            ×
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}