import "./StatsDashboard.css";

export default function StatsDashboard({ applications }) {
    const total = applications.length;
    const applied = applications.filter((a) => a.status === "Applied").length;
    const ignored = applications.filter((a) => a.status === "Ignored").length;
    const responded = applications.filter((a) => a.status === "Responded").length;
    const interview = applications.filter((a) => a.status === "Interview").length;
    const offer = applications.filter((a) => a.status === "Offer").length;
    const rejected = applications.filter((a) => a.status === "Rejected").length;

    return (
        <div className="stats-dashboard">
            <h3>📊 Lifetime Stats (All Applications)</h3>
            <div className="stats-grid">
                <div className="stat"><span className="stat-number">{total}</span><span className="stat-label">Total</span></div>
                <div className="stat"><span className="stat-number">{ignored}</span><span className="stat-label">Ignored</span></div>
                <div className="stat"><span className="stat-number">{responded}</span><span className="stat-label">Responded</span></div>
                <div className="stat"><span className="stat-number">{interview}</span><span className="stat-label">Interview</span></div>
                <div className="stat"><span className="stat-number">{offer}</span><span className="stat-label">Offer</span></div>
                <div className="stat"><span className="stat-number">{rejected}</span><span className="stat-label">Rejected</span></div>
            </div>
        </div>
    );
}