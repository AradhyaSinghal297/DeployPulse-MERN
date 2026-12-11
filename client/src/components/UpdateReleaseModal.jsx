
import { useState } from "react";
import { X, Rocket, CheckCircle2 } from "lucide-react";

const UpdateReleaseModal = ({ release, onClose, onUpdated }) => {
  const [status, setStatus] = useState(release.status || "Draft");

  const [checklist, setChecklist] = useState(
    release.checklist || []
  );

  const [error, setError] = useState("");
  const [pendingTasks, setPendingTasks] = useState([]);
  const [saving, setSaving] = useState(false);

  // Calculate readiness score
  const completedTasks = checklist.filter(
    (item) => item.completed
  ).length;

  const readinessScore = checklist.length
    ? Math.round((completedTasks / checklist.length) * 100)
    : 0;

  // Toggle checklist item
  const handleChecklistChange = (index) => {
    setChecklist((previous) =>
      previous.map((item, i) =>
        i === index
          ? { ...item, completed: !item.completed }
          : item
      )
    );

    setError("");
    setPendingTasks([]);
  };

  // Update release
  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setError("");
    setPendingTasks([]);

    try {
      const response = await fetch(
        `http://localhost:5000/api/releases/${release._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            status,
            checklist
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Unable to update release.");
        setPendingTasks(data.pendingTasks || []);
        return;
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
    marginBottom: "8px",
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
          maxWidth: "540px",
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
              background: "#F0EEFF",
              color: "#5146E5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <Rocket size={20} />
            </div>

            <div>
              <h2 style={{ fontSize: "18px", fontWeight: "800" }}>
                Update Release
              </h2>

              <p style={{
                fontSize: "11px",
                color: "#64748B",
                marginTop: "4px"
              }}>
                Manage deployment readiness and status.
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

        {/* Release Information */}
        <div style={{
          padding: "13px",
          background: "#F8FAFC",
          borderRadius: "8px",
          marginBottom: "20px"
        }}>
          <h3 style={{
            fontSize: "14px",
            fontWeight: "700"
          }}>
            {release.applicationName}
          </h3>

          <p style={{
            fontSize: "11px",
            color: "#64748B",
            marginTop: "5px"
          }}>
            Version {release.version} · {release.environment}
          </p>
        </div>

        <form onSubmit={handleSubmit}>

          {/* Checklist */}
          <div style={{ marginBottom: "22px" }}>
            <label style={labelStyle}>
              Deployment Checklist
            </label>

            {checklist.length === 0 ? (
              <p style={{
                fontSize: "12px",
                color: "#64748B"
              }}>
                No checklist items available for this release.
              </p>
            ) : (
              <div style={{
                border: "1px solid #E6EAF0",
                borderRadius: "8px",
                overflow: "hidden"
              }}>
                {checklist.map((item, index) => (
                  <label
                    key={index}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "13px",
                      borderBottom:
                        index !== checklist.length - 1
                          ? "1px solid #F0F2F5"
                          : "none",
                      cursor: "pointer"
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(item.completed)}
                      onChange={() => handleChecklistChange(index)}
                      style={{
                        width: "16px",
                        height: "16px",
                        accentColor: "#5146E5"
                      }}
                    />

                    <span style={{
                      flex: 1,
                      fontSize: "12px",
                      color: "#334155"
                    }}>
                      {item.task}
                    </span>

                    {item.completed && (
                      <CheckCircle2
                        size={16}
                        color="#16845B"
                      />
                    )}
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Readiness Score */}
          <div style={{
            padding: "15px",
            background: "#F8FAFC",
            borderRadius: "8px",
            marginBottom: "20px"
          }}>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "10px"
            }}>
              <span style={{
                fontSize: "12px",
                fontWeight: "600"
              }}>
                Deployment Readiness
              </span>

              <strong style={{
                fontSize: "14px",
                color: readinessScore === 100
                  ? "#16845B"
                  : "#C47B16"
              }}>
                {readinessScore}%
              </strong>
            </div>

            <div style={{
              height: "7px",
              background: "#E6EAF0",
              borderRadius: "10px",
              overflow: "hidden"
            }}>
              <div style={{
                width: `${readinessScore}%`,
                height: "100%",
                background: "#16845B",
                borderRadius: "10px",
                transition: "width 0.2s"
              }} />
            </div>

            <p style={{
              fontSize: "11px",
              color: "#64748B",
              marginTop: "9px"
            }}>
              {completedTasks} of {checklist.length} checks completed
            </p>
          </div>

          {/* Release Status */}
          <div style={{ marginBottom: "18px" }}>
            <label style={labelStyle}>
              Release Status
            </label>

            <select
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setError("");
                setPendingTasks([]);
              }}
              style={inputStyle}
            >
              <option value="Draft">Draft</option>
              <option value="Ready">Ready</option>
              <option value="Deployed">Deployed</option>
              <option value="Failed">Failed</option>
            </select>
          </div>

          {/* Backend Validation Error */}
          {error && (
            <div style={{
              padding: "12px",
              background: "#FDECEC",
              borderRadius: "7px",
              marginBottom: "15px"
            }}>
              <p style={{
                fontSize: "12px",
                color: "#DC4545",
                fontWeight: "600"
              }}>
                {error}
              </p>

              {pendingTasks.length > 0 && (
                <ul style={{
                  marginTop: "8px",
                  paddingLeft: "18px",
                  color: "#DC4545",
                  fontSize: "11px",
                  lineHeight: "1.8"
                }}>
                  {pendingTasks.map((task, index) => (
                    <li key={index}>{task}</li>
                  ))}
                </ul>
              )}
            </div>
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

export default UpdateReleaseModal;
