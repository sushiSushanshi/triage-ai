import React, { useEffect, useCallback } from "react";
import { IncidentResponse, Severity } from "../types/incident";
import { IncidentApiService } from "../services/incidentService";
import { useIncident } from "../context/IncidentContext";
import IncidentCard from "./IncidentCard";
import "./IncidentList.css";

// Component following Single Responsibility Principle - only handles incident listing
const IncidentList: React.FC = () => {
  const { state, dispatch } = useIncident();
  const { incidents, loading, error, selectedSeverity, newIncidentId } = state;

  const loadIncidents = useCallback(async () => {
    dispatch({ type: "SET_LOADING", payload: true });
    dispatch({ type: "SET_ERROR", payload: null });

    try {
      let fetchedIncidents: IncidentResponse[];

      if (selectedSeverity) {
        fetchedIncidents = await IncidentApiService.getIncidentsBySeverity(
          selectedSeverity
        );
      } else {
        fetchedIncidents = await IncidentApiService.getAllIncidents();
      }

      dispatch({ type: "SET_INCIDENTS", payload: fetchedIncidents });
    } catch (error) {
      dispatch({
        type: "SET_ERROR",
        payload: "Failed to load incidents. Please try again.",
      });
    }
  }, [selectedSeverity, dispatch]);

  // Load incidents on component mount
  useEffect(() => {
    loadIncidents();
  }, [loadIncidents]);

  // Handle severity filter change
  const handleSeverityFilter = (severity: Severity | null) => {
    dispatch({ type: "SET_SELECTED_SEVERITY", payload: severity });
  };

  // Get severity color for styling
  const getSeverityColor = (severity: Severity): string => {
    switch (severity) {
      case Severity.CRITICAL:
        return "#dc3545";
      case Severity.HIGH:
        return "#fd7e14";
      case Severity.MEDIUM:
        return "#ffc107";
      case Severity.LOW:
        return "#28a745";
      default:
        return "#6c757d";
    }
  };

  if (loading) {
    return (
      <div className="incident-list-container">
        <div className="loading">Loading incidents...</div>
      </div>
    );
  }

  return (
    <div className="incident-list-container">
      <div className="incident-list-header">
        <h2>Incident Dashboard</h2>

        {/* Severity Filter */}
        <div className="severity-filters">
          <span className="filter-label">Filter by Severity:</span>
          <button
            onClick={() => handleSeverityFilter(null)}
            className={`filter-button ${
              selectedSeverity === null ? "active" : ""
            }`}
          >
            All
          </button>
          {Object.values(Severity).map((severity) => (
            <button
              key={severity}
              onClick={() => handleSeverityFilter(severity)}
              className={`filter-button ${
                selectedSeverity === severity ? "active" : ""
              }`}
              style={{
                borderColor: getSeverityColor(severity),
                color:
                  selectedSeverity === severity
                    ? "white"
                    : getSeverityColor(severity),
                backgroundColor:
                  selectedSeverity === severity
                    ? getSeverityColor(severity)
                    : "white",
              }}
            >
              {severity}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="error-message">
          <span className="error-text">{error}</span>
          <button onClick={loadIncidents} className="retry-button">
            Retry
          </button>
        </div>
      )}

      <div className="incidents-grid">
        {incidents.length > 0 ? (
          incidents.map((incident) => (
            <IncidentCard
              key={incident.id}
              incident={incident}
              isNew={incident.id === newIncidentId}
            />
          ))
        ) : (
          <div className="no-incidents">
            {selectedSeverity
              ? `No incidents found with ${selectedSeverity} severity.`
              : "No incidents reported yet."}
          </div>
        )}
      </div>
    </div>
  );
};

export default IncidentList;
