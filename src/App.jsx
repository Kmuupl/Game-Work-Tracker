import { useState, useEffect } from "react";
import CompanyList from "./components/CompanyList";
import ApplicationsList from "./components/ApplicationsList";
import StatsDashboard from "./components/StatsDashboard";
import defaultCompanies from "./data/companies";
import {
  loadCompanies,
  saveCompanies,
  loadApplications,
  saveApplications,
} from "./utils/storage";
import "./App.css";

function App() {
  const [companies, setCompanies] = useState(() => {
    return loadCompanies() || defaultCompanies;
  });
  const [applications, setApplications] = useState(loadApplications);
  const [tab, setTab] = useState("companies");

  const handleDeleteApplication = (id) => {
    const updated = applications.filter(app => app.id !== id);
    setApplications(updated);
  };

  useEffect(() => {
    saveCompanies(companies);
  }, [companies]);

  useEffect(() => {
    saveApplications(applications);
  }, [applications]);

  const handleResetCompanies = () => {
    if (window.confirm("Reset all company statuses to 'Not checked'?")) {
      setCompanies(defaultCompanies.map((c) => ({ ...c, status: "no" })));
    }
  };

  return (
    <div className="app">
      <header>
        <h1>Mini ATS</h1>
        <p className="subtitle">Job Search Control System</p>
        <nav className="tabs">
          <button
            className={tab === "companies" ? "active" : ""}
            onClick={() => setTab("companies")}
          >
            🏢 Daily Scan
          </button>
          <button
            className={tab === "applications" ? "active" : ""}
            onClick={() => setTab("applications")}
          >
            📬 Applications
          </button>
        </nav>
      </header>

      {tab === "companies" ? (
        <>
          <CompanyList companies={companies} onUpdate={setCompanies} />
          <button className="reset-btn" onClick={handleResetCompanies}>
            🔄 Reset Companies
          </button>
        </>
      ) : (
        <>
          <StatsDashboard applications={applications} />
          <ApplicationsList
            applications={applications}
            onUpdate={setApplications}
            onDelete={handleDeleteApplication}
            companies={companies}
          />
        </>
      )}

      <footer style={{ textAlign: "center", marginTop: "2rem", opacity: "0.7" }}>
        <div className="pixel-art"></div>
        <p style={{ fontSize: "0.75rem", color: "#888", marginTop: "0.5rem" }}>
          Job Hunt Simulator MVP
        </p>
      </footer>
    </div>
  );
}

export default App;