
import { X, AlertTriangle, CalendarDays, User, Clock } from "lucide-react";

const IncidentDetailsModal = ({ incident, onClose }) => {
  const severityColors = {
    Low: { color: "#16845B", background: "#EAF7F0" },
    Medium: { color: "#C47B16", background: "#FFF5E5" },
    High: { color: "#DC4545", background: "#FDECEC" },
    Critical: { color: "#991B1B", background: "#FEE2E2" }
  };

  const statusColors = {
    Open: { color: "#DC4545", background: "#FDECEC" },
    Investigating: { color: "#C47B16", background: "#FFF5E5" },
    Resolved: { color: "#16845B", background: "#EAF7F0" }
  };

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  const badgeStyle = (colors) => ({
    color: colors?.color || "#64748B",
    background: colors?.background || "#F1F5F9",
    padding: "6px 10px",
    borderRadius: "6px",
    fontSize: "11px",
    fontWeight: "700"
  });

  const sectionStyle = {
    border: "1px solid #E6EAF0",
    borderRadius: "8px",
    padding: "15px",
    marginBottom: "14px"
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(15, 23, 42, 0.45)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        zIndex: 1100
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: "550px",
          maxHeight: "90vh",
          overflowY: "auto",
          background: "#FFFFFF",
          borderRadius: "12px",
          padding: "25px",
          boxShadow: "0 20px 60px rgba(0,0,0,0.15)"
        }}
      >
        {/* Header */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "22px"
        }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "12px"
          }}>
            <div style={{
              width: "40px",
              height: "40px",
              borderRadius: "9px",
              background: "#FDECEC",
              color: "#DC4545",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <AlertTriangle size={20} />
            </div>

            <div>
              <h2 style={{ fontSize: "18px", fontWeight: "800" }}>
                Incident Details
              </h2>
              <p style={{
                fontSize: "11px",
                color: "#64748B",
                marginTop: "4px"
              }}>
                Complete incident information
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            style={{
              border: "none",
              background: "transparent",
              color: "#64748B",
              cursor: "pointer"
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Incident Title */}
        <div style={{ marginBottom: "20px" }}>
          <h3 style={{
            fontSize: "20px",
            fontWeight: "800",
            color: "#172033"
          }}>
            {incident.title}
          </h3>

          <p style={{
            fontSize: "12px",
            color: "#64748B",
            marginTop: "6px"
          }}>
            {incident.applicationName}
          </p>
        </div>

        {/* Status and Severity */}
        <div style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          marginBottom: "20px"
        }}>
          <span style={badgeStyle(severityColors[incident.severity])}>
            {incident.severity} Severity
          </span>

          <span style={badgeStyle(statusColors[incident.status])}>
            {incident.status}
          </span>
        </div>

        {/* Description */}
        <div style={sectionStyle}>
          <h4 style={{
            fontSize: "12px",
            fontWeight: "700",
            marginBottom: "9px"
          }}>
            Incident Description
          </h4>

          <p style={{
            fontSize: "12px",
            lineHeight: "1.7",
            color: "#64748B",
            whiteSpace: "pre-wrap"
          }}>
            {incident.description || "No description provided."}
          </p>
        </div>

        {/* Assignment */}
        <div style={sectionStyle}>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "9px",
            marginBottom: "8px"
          }}>
            <User size={16} color="#5146E5" />
            <h4 style={{ fontSize: "12px", fontWeight: "700" }}>
              Assigned To
            </h4>
          </div>

          <p style={{
            fontSize: "12px",
            color: "#64748B"
          }}>
            {incident.assignedTo || "Unassigned"}
          </p>
        </div>

        {/* Resolution Notes */}
        <div style={sectionStyle}>
          <h4 style={{
            fontSize: "12px",
            fontWeight: "700",
            marginBottom: "9px"
          }}>
            Resolution Notes
          </h4>

          <p style={{
            fontSize: "12px",
            lineHeight: "1.7",
            color: "#64748B",
            whiteSpace: "pre-wrap"
          }}>
            {incident.resolution || "No resolution notes added yet."}
          </p>
        </div>

        {/* Timestamps */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "12px",
          marginBottom: "20px"
        }}>
          <div style={{
            background: "#F8FAFC",
            borderRadius: "8px",
            padding: "13px"
          }}>
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "7px",
              marginBottom: "7px"
            }}>
              <CalendarDays size={14} color="#64748B" />
              <span style={{
                fontSize: "10px",
                fontWeight: "700",
                color: "#64748B"
              }}>
                CREATED
              </span>
            </div>

            <p style={{ fontSize: "11px", color: "#172033" }}>
              {formatDate(incident.createdAt)}
            </p>
          </div>

          <div style={{
            background: "#F8FAFC",
            borderRadius: "8px",
            padding: "13px"
          }}>
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "7px",
              marginBottom: "7px"
            }}>
              <Clock size={14} color="#64748B" />
              <span style={{
                fontSize: "10px",
                fontWeight: "700",
                color: "#64748B"
              }}>
                LAST UPDATED
              </span>
            </div>

            <p style={{ fontSize: "11px", color: "#172033" }}>
              {formatDate(incident.updatedAt)}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          style={{
            width: "100%",
            padding: "11px",
            border: "none",
            borderRadius: "7px",
            background: "#5146E5",
            color: "#FFFFFF",
            fontSize: "12px",
            fontWeight: "600",
            cursor: "pointer"
          }}
        >
          Close Details
        </button>
      </div>
    </div>
  );
};

export default IncidentDetailsModal;
