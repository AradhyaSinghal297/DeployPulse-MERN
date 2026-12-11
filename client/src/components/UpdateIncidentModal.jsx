
import { useState } from "react";
import { X, ClipboardEdit } from "lucide-react";

const UpdateIncidentModal = ({ incident, onClose, onUpdated }) => {
  const [formData, setFormData] = useState({
    status: incident.status || "Open",
    assignedTo: incident.assignedTo || "",
    resolution: incident.resolution || ""
  });

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const response = await fetch(
        `http://localhost:5000/api/incidents/${incident._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            ...formData,
            assignedTo: formData.assignedTo.trim() || "Unassigned"
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update incident.");
      }

      await onUpdated();
      onClose();
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "11px 12px",
    border: "1px solid #E6EAF0",
    borderRadius: "7px",
    outline: "none",
    fontSize: "12px",
    background: "#FFFFFF",
    color: "#172033"
  };

  const labelStyle = {
    display: "block",
    fontSize: "12px",
    fontWeight: "600",
    marginBottom: "7px",
    color: "#334155"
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
        zIndex: 1000
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: "520px",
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
              background: "#F0EEFF",
              color: "#5146E5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <ClipboardEdit size={20} />
            </div>

            <div>
              <h2 style={{ fontSize: "18px", fontWeight: "800" }}>
                Update Incident
              </h2>

              <p style={{
                fontSize: "11px",
                color: "#64748B",
                marginTop: "4px"
              }}>
                Update status, ownership and resolution.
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

        {/* Incident Details */}
        <div style={{
          padding: "12px",
          background: "#F8FAFC",
          borderRadius: "7px",
          marginBottom: "18px"
        }}>
          <p style={{
            fontSize: "12px",
            fontWeight: "700",
            color: "#172033"
          }}>
            {incident.title}
          </p>

          <p style={{
            fontSize: "11px",
            color: "#64748B",
            marginTop: "5px"
          }}>
            {incident.applicationName} · {incident.severity} severity
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Status */}
          <div style={{ marginBottom: "16px" }}>
            <label style={labelStyle}>Incident Status *</label>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              style={inputStyle}
              required
            >
              <option value="Open">Open</option>
              <option value="Investigating">Investigating</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>

          {/* Assignment */}
          <div style={{ marginBottom: "16px" }}>
            <label style={labelStyle}>Assigned To</label>

            <input
              name="assignedTo"
              value={formData.assignedTo}
              onChange={handleChange}
              placeholder="Enter team or employee name"
              style={inputStyle}
            />
          </div>

          {/* Resolution */}
          <div style={{ marginBottom: "18px" }}>
            <label style={labelStyle}>Resolution Notes</label>

            <textarea
              name="resolution"
              value={formData.resolution}
              onChange={handleChange}
              placeholder="Describe how this incident was resolved..."
              rows={4}
              style={{
                ...inputStyle,
                resize: "vertical"
              }}
            />
          </div>

          {error && (
            <p style={{
              color: "#DC4545",
              fontSize: "12px",
              marginBottom: "12px"
            }}>
              {error}
            </p>
          )}

          {/* Actions */}
          <div style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: "10px"
          }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: "10px 15px",
                border: "1px solid #E6EAF0",
                borderRadius: "7px",
                background: "#FFFFFF",
                fontSize: "12px",
                cursor: "pointer"
              }}
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              style={{
                padding: "10px 16px",
                border: "none",
                borderRadius: "7px",
                background: "#5146E5",
                color: "#FFFFFF",
                fontSize: "12px",
                fontWeight: "600",
                cursor: "pointer",
                opacity: saving ? 0.7 : 1
              }}
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateIncidentModal;
