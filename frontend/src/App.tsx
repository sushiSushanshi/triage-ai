import React from "react";
import { IncidentProvider } from "./context/IncidentContext";
import IncidentForm from "./components/IncidentForm";
import IncidentList from "./components/IncidentList";
import "./App.css";

// Main App component following Single Responsibility Principle
function App() {
  return (
    <IncidentProvider>
      <div className="App">
        <header className="App-header">
          <h1>🚨 AI-Powered Incident Triage Assistant</h1>
          <p>Intelligent incident reporting and categorization system</p>
        </header>

        <main className="App-main">
          <div className="app-content">
            <section className="form-section">
              <IncidentForm />
            </section>

            <section className="dashboard-section">
              <IncidentList />
            </section>
          </div>
        </main>

        <footer className="App-footer">
          <p>&copy; 2025 ITSM Triage Assistant - Powered by AI</p>
        </footer>
      </div>
    </IncidentProvider>
  );
}

export default App;
