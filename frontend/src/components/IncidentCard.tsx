import React, { useEffect, useState } from "react";
import { IncidentResponse, Severity, Category } from "../types/incident";
import "./IncidentCard.css";

// Props interface following Interface Segregation Principle
interface IncidentCardProps {
  incident: IncidentResponse;
  isNew?: boolean;
}

// Component following Single Responsibility Principle - only displays incident card
const IncidentCard: React.FC<IncidentCardProps> = ({
  incident,
  isNew = false,
}) => {
  const [isHighlighted, setIsHighlighted] = useState(isNew);

  // Remove highlight after 3 seconds
  useEffect(() => {
    if (isNew) {
      const timer = setTimeout(() => {
        setIsHighlighted(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isNew]);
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

  // Get category icon
  const getCategoryIcon = (category: Category): string => {
    switch (category) {
      case Category.HARDWARE:
        return "🔧";
      case Category.SOFTWARE:
        return "💻";
      case Category.NETWORK:
        return "🌐";
      case Category.SECURITY:
        return "🔒";
      case Category.DATABASE:
        return "🗄️";
      case Category.APPLICATION:
        return "📱";
      case Category.USER_ACCESS:
        return "👤";
      case Category.PERFORMANCE:
        return "⚡";
      default:
        return "📋";
    }
  };

  // Format date
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  return (
    <div className={`incident-card ${isHighlighted ? "new-incident" : ""}`}>
      {isNew && (
        <div className="new-badge">
          <span className="new-icon">✨</span>
          NEW
        </div>
      )}
      <div className="incident-card-header">
        <div className="incident-title-row">
          <h3 className="incident-title">{incident.title}</h3>
          <span
            className="severity-badge"
            style={{ backgroundColor: getSeverityColor(incident.aiSeverity) }}
          >
            {incident.aiSeverity}
          </span>
        </div>

        <div className="incident-meta">
          <span className="incident-id">ID: {incident.id}</span>
          <span className="incident-date">
            {formatDate(incident.createdAt)}
          </span>
        </div>
      </div>

      <div className="incident-card-body">
        <div className="incident-service">
          <strong>Affected Service:</strong> {incident.affectedService}
        </div>

        <div className="incident-description">
          <strong>Description:</strong>
          <p>{incident.description}</p>
        </div>

        <div className="ai-analysis">
          <div className="ai-category">
            <span className="category-icon">
              {getCategoryIcon(incident.aiCategory)}
            </span>
            <span className="category-text">
              <strong>Category:</strong> {incident.aiCategory}
            </span>
          </div>

          <div className="ai-suggestion">
            <strong>AI Suggested Action:</strong>
            <p className="suggestion-text">{incident.aiSuggestedAction}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IncidentCard;
