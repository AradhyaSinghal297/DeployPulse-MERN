
import { useState } from "react";
import { X, Rocket, Plus, Trash2 } from "lucide-react";
import { createRelease } from "../services/api";

const CreateReleaseModal = ({ onClose, onCreated }) => {
  const [formData, setFormData] = useState({
    applicationName: "",
    version: "",
    environment: "Development",
    description: "",
    checklist: [
      { task: "Code review completed", completed: false },
      { task: "Unit tests passed", completed: false },
      { task: "Deployment approval received", completed: false }
    ]
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleChecklistChange = (index, field, value) => {
    const updatedChecklist = [...formData.checklist];

    updatedChecklist[index] = {
      ...updatedChecklist[index],
      [field]: value
    };

    setFormData((prev) => ({
      ...prev,
      checklist: updatedChecklist
    }));
  };

  const addChecklistItem = () => {
    setFormData((prev) => ({
      ...prev,
      checklist: [
        ...prev.checklist,
        { task: "", completed: false }
      ]
    }));
  };

  const removeChecklistItem = (index) => {
    setFormData((prev) => ({
      ...prev,
      checklist: prev.checklist.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const validChecklist = formData.checklist.filter(
      (item) => item.task.trim() !== ""
    );

    const completedTasks = validChecklist.filter(
      (item) => item.completed
    ).length;

    const readinessScore = validChecklist.length
      ? Math.round((completedTasks / validChecklist.length) * 100)
      : 0;

    const releaseData = {
      ...formData,
      checklist: validChecklist,
      readinessScore
    };

    try {
      setLoading(true);

      await createRelease(releaseData);

      onCreated();
      onClose();

    } catch (err) {
      setError(err.message || "Unable to create release.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "11px 12px",
    border: "1px solid #DCE2EA",
    borderRadius: "7px",
    outline: "none",
    fontSize: "13px",
    color: "#172033",
    background: "#FFFFFF"
  };

  const labelStyle = {
    display: "block",
    fontSize: "12px",
    fontWeight: "700",
    color: "#334155",
    marginBottom: "8px"
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(15, 23, 42, 0.45)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        zIndex: 1000
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: "590px",
          maxHeight: "90vh",
          overflowY: "auto",
          background: "#FFFFFF",
          borderRadius: "12px",
          boxShadow: "0 20px 60px rgba(15, 23, 42, 0.18)"
        }}
      >
        {/* Header */}
        <div style={{
          padding: "22px 25px",
          borderBottom: "1px solid #E6EAF0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "12px"
          }}>
            <div style={{
              background: "#F0EEFF",
              color: "#5146E5",
              padding: "10px",
              borderRadius: "8px"
            }}>
              <Rocket size={20} />
            </div>

            <div>
              <h2 style={{ fontSize: "17px", fontWeight: "700" }}>
                Create new release
              </h2>

              <p style={{
                color: "#94A3B8",
                fontSize: "11px",
                marginTop: "4px"
              }}>
                Configure a new application release.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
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

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div style={{
            padding: "24px 25px",
            display: "flex",
            flexDirection: "column",
            gap: "19px"
          }}>
            {/* Application Name */}
            <div>
              <label style={labelStyle}>
                Application name *
              </label>

              <input
                name="applicationName"
                value={formData.applicationName}
                onChange={handleChange}
                placeholder="e.g. Payment Service"
                style={inputStyle}
                required
              />
            </div>

            {/* Version and Environment */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "15px"
            }}>
              <div>
                <label style={labelStyle}>
                  Version *
                </label>

                <input
                  name="version"
                  value={formData.version}
                  onChange={handleChange}
                  placeholder="e.g. 1.0.0"
                  style={inputStyle}
                  required
                />
              </div>

              <div>
                <label style={labelStyle}>
                  Environment *
                </label>

                <select
                  name="environment"
                  value={formData.environment}
                  onChange={handleChange}
                  style={inputStyle}
                >
                  <option value="Development">Development</option>
                  <option value="Staging">Staging</option>
                  <option value="Production">Production</option>
                </select>
              </div>
            </div>

            {/* Description */}
            <div>
              <label style={labelStyle}>
                Release description
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe the changes included in this release..."
                rows={3}
                style={{
                  ...inputStyle,
                  resize: "vertical"
                }}
              />
            </div>

            {/* Checklist */}
            <div>
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "12px"
              }}>
                <div>
                  <label style={{ ...labelStyle, marginBottom: "4px" }}>
                    Deployment checklist
                  </label>

                  <p style={{
                    fontSize: "11px",
                    color: "#94A3B8"
                  }}>
                    Track the tasks completed before deployment.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={addChecklistItem}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "5px",
                    background: "#F0EEFF",
                    color: "#5146E5",
                    border: "none",
                    padding: "7px 10px",
                    borderRadius: "6px",
                    fontSize: "11px",
                    fontWeight: "700"
                  }}
                >
                  <Plus size={14} />
                  Add task
                </button>
              </div>

              <div style={{
                display: "flex",
                flexDirection: "column",
                gap: "9px"
              }}>
                {formData.checklist.map((item, index) => (
                  <div
                    key={index}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "9px"
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={item.completed}
                      onChange={(e) =>
                        handleChecklistChange(
                          index,
                          "completed",
                          e.target.checked
                        )
                      }
                    />

                    <input
                      value={item.task}
                      onChange={(e) =>
                        handleChecklistChange(
                          index,
                          "task",
                          e.target.value
                        )
                      }
                      placeholder="Enter checklist task"
                      style={{
                        ...inputStyle,
                        flex: 1,
                        padding: "9px 10px"
                      }}
                    />

                    <button
                      type="button"
                      onClick={() => removeChecklistItem(index)}
                      title="Remove task"
                      style={{
                        border: "none",
                        background: "transparent",
                        color: "#94A3B8"
                      }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Error */}
            {error && (
              <p style={{
                color: "#DC4545",
                background: "#FDECEC",
                padding: "11px",
                borderRadius: "6px",
                fontSize: "12px"
              }}>
                {error}
              </p>
            )}
          </div>

          {/* Footer */}
          <div style={{
            padding: "17px 25px",
            borderTop: "1px solid #E6EAF0",
            display: "flex",
            justifyContent: "flex-end",
            gap: "10px"
          }}>
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              style={{
                padding: "10px 16px",
                background: "#FFFFFF",
                border: "1px solid #DCE2EA",
                borderRadius: "7px",
                color: "#475569",
                fontSize: "12px",
                fontWeight: "600"
              }}
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              style={{
                padding: "10px 17px",
                background: "#5146E5",
                border: "none",
                borderRadius: "7px",
                color: "#FFFFFF",
                fontSize: "12px",
                fontWeight: "600",
                opacity: loading ? 0.7 : 1
              }}
            >
              {loading ? "Creating..." : "Create release"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateReleaseModal;
