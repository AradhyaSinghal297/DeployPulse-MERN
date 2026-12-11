
import { X, History, Rocket, Clock, CalendarDays } from "lucide-react";

const DeploymentHistoryModal = ({ release, onClose }) => {
  const history = [...(release.deploymentHistory || [])].reverse();

  const formatDate = (date) => {
    return new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  const statusStyle = {
    Successful: {
      color: "#16845B",
      background: "#EAF7F0"
    },
    Failed: {
      color: "#DC4545",
      background: "#FDECEC"
    }
  };

  return (
    <div style={{
      position: "fixed",
      inset: 0,
      background: "rgba(15, 23, 42, 0.45)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
      zIndex: 1000
    }}>
      <div style={{
        background: "#FFFFFF",
        width: "100%",
        maxWidth: "700px",
        maxHeight: "85vh",
        overflowY: "auto",
        borderRadius: "12px",
        padding: "25px",
        boxShadow: "0 20px 50px rgba(0,0,0,0.15)"
      }}>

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
              background: "#F0EEFF",
              padding: "10px",
              borderRadius: "8px"
            }}>
              <History size={20} color="#5146E5" />
            </div>

            <div>
              <h2 style={{
                fontSize: "18px",
                fontFamily: "Manrope, sans-serif"
              }}>
                Deployment History
              </h2>

              <p style={{
                color: "#64748B",
                fontSize: "12px",
                marginTop: "4px"
              }}>
                {release.applicationName} · v{release.version}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            style={{
              border: "none",
              background: "transparent",
              cursor: "pointer",
              color: "#64748B"
            }}
          >
            <X size={21} />
          </button>
        </div>

        {/* Deployment Count */}
        <div style={{
          background: "#F8FAFC",
          border: "1px solid #E6EAF0",
          borderRadius: "9px",
          padding: "15px",
          marginBottom: "20px",
          display: "flex",
          alignItems: "center",
          gap: "12px"
        }}>
          <Rocket size={19} color="#5146E5" />

          <div>
            <p style={{
              fontSize: "12px",
              color: "#64748B"
            }}>
              Total deployment attempts
            </p>

            <h3 style={{
              fontSize: "22px",
              marginTop: "3px"
            }}>
              {history.length}
            </h3>
          </div>
        </div>

        {/* History Records */}
        {history.length === 0 ? (
          <div style={{
            textAlign: "center",
            padding: "35px 15px",
            color: "#64748B"
          }}>
            <History size={30} color="#94A3B8" />

            <p style={{
              fontSize: "13px",
              fontWeight: "600",
              marginTop: "12px"
            }}>
              No deployment history available
            </p>

            <p style={{
              fontSize: "11px",
              marginTop: "5px"
            }}>
              Deployment records will appear here after execution.
            </p>
          </div>
        ) : (
          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px"
          }}>
            {history.map((item, index) => {
              const status = statusStyle[item.status] || statusStyle.Failed;

              return (
                <div
                  key={item._id || index}
                  style={{
                    border: "1px solid #E6EAF0",
                    borderRadius: "9px",
                    padding: "16px"
                  }}
                >
                  <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "10px"
                  }}>
                    <div>
                      <h4 style={{
                        fontSize: "13px",
                        fontWeight: "700"
                      }}>
                        Version {item.version}
                      </h4>

                      <p style={{
                        color: "#64748B",
                        fontSize: "11px",
                        marginTop: "5px"
                      }}>
                        {item.environment}
                      </p>
                    </div>

                    <span style={{
                      color: status.color,
                      background: status.background,
                      padding: "6px 10px",
                      borderRadius: "5px",
                      fontSize: "11px",
                      fontWeight: "700"
                    }}>
                      {item.status}
                    </span>
                  </div>

                  <div style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "18px",
                    marginTop: "15px",
                    color: "#64748B",
                    fontSize: "11px"
                  }}>
                    <span style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px"
                    }}>
                      <CalendarDays size={13} />
                      {formatDate(item.deployedAt)}
                    </span>

                    <span style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px"
                    }}>
                      <Clock size={13} />
                      {item.durationSeconds}s
                    </span>
                  </div>

                  <p style={{
                    marginTop: "13px",
                    paddingTop: "12px",
                    borderTop: "1px solid #F0F2F5",
                    color: "#64748B",
                    fontSize: "12px",
                    lineHeight: "1.6"
                  }}>
                    {item.details || "No additional deployment details."}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        {/* Footer */}
        <div style={{
          display: "flex",
          justifyContent: "flex-end",
          marginTop: "22px"
        }}>
          <button
            onClick={onClose}
            style={{
              padding: "9px 17px",
              background: "#5146E5",
              color: "#FFFFFF",
              border: "none",
              borderRadius: "6px",
              fontSize: "12px",
              fontWeight: "600",
              cursor: "pointer"
            }}
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};

export default DeploymentHistoryModal;
