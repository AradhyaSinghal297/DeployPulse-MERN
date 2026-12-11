
import { useState } from "react";
import { X, AlertTriangle } from "lucide-react";

const CreateIncidentModal = ({ onClose, onCreated }) => {
  const [formData, setFormData] = useState({
    title: "",
    applicationName: "",
    description: "",
    severity: "Medium",
    assignedTo: ""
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
        "http://localhost:5000/api/incidents",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            ...formData,
            assignedTo: formData.assignedTo || "Unassigned"
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to create incident");
      }

      await onCreated();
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
                Report an incident
              </h2>
              <p style={{
                fontSize: "11px",
                color: "#64748B",
                marginTop: "4px"
              }}>
                Create a new incident record.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            style={{
              border: "none",
              background: "transparent",
              color: "#64748B"
            }}
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "15px" }}>
            <label style={labelStyle}>Incident title *</label>
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. API response failure"
              style={inputStyle}
              required
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={labelStyle}>Application name *</label>
            <input
              name="applicationName"
              value={formData.applicationName}
              onChange={handleChange}
              placeholder="e.g. DeployPulse API"
              style={inputStyle}
              required
            />
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "12px",
            marginBottom: "15px"
          }}>
            <div>
              <label style={labelStyle}>Severity *</label>
              <select
                name="severity"
                value={formData.severity}
                onChange={handleChange}
                style={inputStyle}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>

            <div>
              <label style={labelStyle}>Assigned to</label>
              <input
                name="assignedTo"
                value={formData.assignedTo}
                onChange={handleChange}
                placeholder="Team or person"
                style={inputStyle}
              />
            </div>
          </div>

          <div style={{ marginBottom: "18px" }}>
            <label style={labelStyle}>Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe what happened..."
              rows={4}
              style={{
                ...inputStyle,
                resize: "vertical"
              }}
              required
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
                fontSize: "12px"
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
                opacity: saving ? 0.7 : 1
              }}
            >
              {saving ? "Creating..." : "Create Incident"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateIncidentModal;
