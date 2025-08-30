import React, { useState, useEffect } from "react";
import { IncidentRequest } from "../types/incident";
import { IncidentApiService } from "../services/incidentService";
import { useIncident } from "../context/IncidentContext";
import "./IncidentForm.css";

// Props interface following Interface Segregation Principle
interface IncidentFormProps {
  onSuccess?: () => void;
}

// Component following Single Responsibility Principle - only handles form
const IncidentForm: React.FC<IncidentFormProps> = ({ onSuccess }) => {
  const { state, dispatch } = useIncident();

  // Form state
  const [formData, setFormData] = useState<IncidentRequest>({
    title: "",
    description: "",
    affectedService: "",
  });

  const [submitting, setSubmitting] = useState(false);

  // Auto-scroll to dashboard after success
  const scrollToDashboard = () => {
    const dashboardSection = document.querySelector(".dashboard-section");
    if (dashboardSection) {
      dashboardSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  // Auto-hide success message after 5 seconds
  useEffect(() => {
    if (state.successMessage) {
      const timer = setTimeout(() => {
        dispatch({ type: "CLEAR_NOTIFICATIONS" });
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [state.successMessage, dispatch]);

  // Handle input changes
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    dispatch({ type: "SET_ERROR", payload: null });
    dispatch({ type: "CLEAR_NOTIFICATIONS" });

    try {
      // Create incident via API
      const newIncident = await IncidentApiService.createIncident(formData);

      // Update context state
      dispatch({ type: "ADD_INCIDENT", payload: newIncident });

      // Reset form
      setFormData({ title: "", description: "", affectedService: "" });

      // Auto-scroll to dashboard after a short delay to show success message
      setTimeout(() => {
        scrollToDashboard();
      }, 500);

      // Call success callback
      onSuccess?.();
    } catch (error) {
      dispatch({
        type: "SET_ERROR",
        payload: "Failed to create incident. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="incident-form-container">
      <h2>Report New Incident</h2>

      {/* Success Message */}
      {state.successMessage && (
        <div className="success-message">
          <span className="success-icon">✅</span>
          {state.successMessage}
        </div>
      )}

      {/* Error Message */}
      {state.error && (
        <div className="error-message">
          <span className="error-icon">❌</span>
          {state.error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="incident-form">
        <div className="form-group">
          <label htmlFor="title">Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            required
            maxLength={255}
            placeholder="Brief description of the incident"
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            required
            maxLength={1000}
            rows={4}
            placeholder="Detailed description of the incident"
            className="form-textarea"
          />
        </div>

        <div className="form-group">
          <label htmlFor="affectedService">Affected Service *</label>
          <input
            type="text"
            id="affectedService"
            name="affectedService"
            value={formData.affectedService}
            onChange={handleInputChange}
            required
            maxLength={255}
            placeholder="e.g., Email Service, Database, Network"
            className="form-input"
          />
        </div>

        <button type="submit" disabled={submitting} className="submit-button">
          {submitting ? "Creating Incident..." : "Create Incident"}
        </button>
      </form>
    </div>
  );
};

export default IncidentForm;
