
import { useEffect, useMemo, useState } from "react";
import {
  Rocket,
  CheckCircle,
  XCircle,
  Clock3,
  Search,
  Layers3,
  CalendarDays,
  Server,
  Activity,
  Eye,
  X
} from "lucide-react";

import { getReleases } from "../services/api";

const DeploymentDetails = () => {
  const [releases, setReleases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedDeployment, setSelectedDeployment] = useState(null);

  useEffect(() => {
    const fetchDeploymentData = async () => {
      try {
        const response = await getReleases();

        setReleases(
          Array.isArray(response) ? response : response.data || []
        );
      } catch (err) {
        setError(err.message || "Unable to load deployment history.");
      } finally {
        setLoading(false);
      }
    };

    fetchDeploymentData();
  }, []);

  // Convert nested deployment history into a single list
  const deployments = useMemo(() => {
    return releases.flatMap((release) =>
      (release.deploymentHistory || []).map((deployment) => ({
        ...deployment,
        applicationName: release.applicationName,
        releaseId: release._id,
        releaseVersion: release.version
      }))
    ).sort(
      (a, b) =>
        new Date(b.deployedAt).getTime() -
        new Date(a.deployedAt).getTime()
    );
  }, [releases]);

  const filteredDeployments = deployments.filter((deployment) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      deployment.applicationName?.toLowerCase().includes(searchText) ||
      deployment.version?.toLowerCase().includes(searchText) ||
      deployment.environment?.toLowerCase().includes(searchText);

    const matchesStatus =
      statusFilter === "All" || deployment.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const successfulCount = deployments.filter(
    (deployment) => deployment.status === "Successful"
  ).length;

  const failedCount = deployments.filter(
    (deployment) => deployment.status === "Failed"
  ).length;

  const totalDuration = deployments.reduce(
    (sum, deployment) =>
      sum + (Number(deployment.durationSeconds) || 0),
    0
  );

  const averageDuration = deployments.length
    ? (totalDuration / deployments.length).toFixed(2)
    : "0.00";

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return parsedDate.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  const panelStyle = {
    background: "#FFFFFF",
    border: "1px solid #E6EAF0",
    borderRadius: "10px",
    padding: "20px"
  };

  const statusStyle = (status) => ({
    display: "inline-flex",
    alignItems: "center",
    gap: "5px",
    padding: "5px 9px",
    borderRadius: "5px",
    fontSize: "11px",
    fontWeight: "700",
    color: status === "Successful" ? "#16845B" : "#DC4545",
    background: status === "Successful" ? "#EAF7F0" : "#FDECEC"
  });

  if (loading) {
    return <p style={{ color: "#64748B" }}>Loading deployment records...</p>;
  }

  if (error) {
    return (
      <div style={panelStyle}>
        <h3>Unable to load deployments</h3>
        <p style={{ color: "#DC4545", marginTop: "10px" }}>{error}</p>
      </div>
    );
  }

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "24px",
      color: "#172033"
    }}>

      {/* Page heading */}
      <section>
        <p style={{
          fontSize: "11px",
          fontWeight: "700",
          letterSpacing: "1px",
          color: "#94A3B8",
          marginBottom: "10px"
        }}>
          WORKSPACE / DEPLOYMENTS
        </p>

        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px"
        }}>
          <div>
            <h1 style={{
              fontFamily: "Manrope, sans-serif",
              fontSize: "27px",
              fontWeight: "800",
              letterSpacing: "-0.8px"
            }}>
              Deployment Details
            </h1>

            <p style={{
              color: "#64748B",
              fontSize: "13px",
              marginTop: "7px"
            }}>
              Monitor deployment attempts, execution results and history.
            </p>
          </div>

          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "7px",
            color: "#16845B",
            background: "#EAF7F0",
            padding: "9px 12px",
            borderRadius: "7px",
            fontSize: "11px",
            fontWeight: "700"
          }}>
            <Activity size={15} />
            History Connected
          </div>
        </div>
      </section>

      {/* Summary cards */}
      <section style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
        gap: "15px"
      }}>
        {[
          {
            title: "Total attempts",
            value: deployments.length,
            icon: Rocket,
            color: "#5146E5",
            background: "#F0EEFF"
          },
          {
            title: "Successful",
            value: successfulCount,
            icon: CheckCircle,
            color: "#16845B",
            background: "#EAF7F0"
          },
          {
            title: "Failed",
            value: failedCount,
            icon: XCircle,
            color: "#DC4545",
            background: "#FDECEC"
          },
          {
            title: "Average duration",
            value: `${averageDuration}s`,
            icon: Clock3,
            color: "#2476C7",
            background: "#EAF3FF"
          }
        ].map((metric) => {
          const Icon = metric.icon;

          return (
            <div key={metric.title} style={panelStyle}>
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
              }}>
                <span style={{
                  color: "#64748B",
                  fontSize: "12px",
                  fontWeight: "600"
                }}>
                  {metric.title}
                </span>

                <span style={{
                  background: metric.background,
                  color: metric.color,
                  padding: "9px",
                  borderRadius: "8px"
                }}>
                  <Icon size={18} />
                </span>
              </div>

              <h2 style={{
                fontFamily: "Manrope, sans-serif",
                fontSize: "27px",
                marginTop: "15px"
              }}>
                {metric.value}
              </h2>
            </div>
          );
        })}
      </section>

      {/* Deployment records */}
      <section style={panelStyle}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
          marginBottom: "20px"
        }}>
          <div>
            <h3 style={{ fontSize: "15px", fontWeight: "700" }}>
              All deployment attempts
            </h3>

            <p style={{
              color: "#94A3B8",
              fontSize: "11px",
              marginTop: "5px"
            }}>
              Complete records retrieved from deployment history
            </p>
          </div>

          <Layers3 size={20} color="#5146E5" />
        </div>

        {/* Search and filters */}
        <div style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          marginBottom: "18px"
        }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            border: "1px solid #E6EAF0",
            borderRadius: "7px",
            padding: "9px 12px",
            flex: 1,
            minWidth: "200px"
          }}>
            <Search size={16} color="#94A3B8" />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search application, version or environment..."
              style={{
                border: "none",
                outline: "none",
                width: "100%",
                fontSize: "12px",
                color: "#172033"
              }}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{
              border: "1px solid #E6EAF0",
              borderRadius: "7px",
              padding: "9px 12px",
              background: "#FFFFFF",
              color: "#64748B",
              fontSize: "12px"
            }}
          >
            <option value="All">All statuses</option>
            <option value="Successful">Successful</option>
            <option value="Failed">Failed</option>
          </select>
        </div>

        {filteredDeployments.length === 0 ? (
          <div style={{
            textAlign: "center",
            padding: "45px 15px",
            color: "#94A3B8"
          }}>
            <Rocket size={30} style={{ marginBottom: "12px" }} />

            <p style={{ fontSize: "13px", fontWeight: "600" }}>
              No deployment records found
            </p>

            <p style={{ fontSize: "11px", marginTop: "6px" }}>
              Try changing your search or status filter.
            </p>
          </div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{
              width: "100%",
              borderCollapse: "collapse",
              minWidth: "700px"
            }}>
              <thead>
                <tr style={{
                  background: "#F8FAFC",
                  textAlign: "left"
                }}>
                  {[
                    "APPLICATION",
                    "VERSION",
                    "ENVIRONMENT",
                    "STATUS",
                    "DEPLOYED AT",
                    "DURATION",
                    "ACTION"
                  ].map((heading) => (
                    <th key={heading} style={{
                      padding: "13px 12px",
                      fontSize: "10px",
                      color: "#64748B",
                      fontWeight: "700",
                      whiteSpace: "nowrap"
                    }}>
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {filteredDeployments.map((deployment, index) => (
                  <tr
                    key={deployment._id || `${deployment.releaseId}-${index}`}
                    style={{
                      borderTop: "1px solid #F0F2F5"
                    }}
                  >
                    <td style={{ padding: "15px 12px", fontSize: "12px", fontWeight: "600" }}>
                      {deployment.applicationName}
                    </td>

                    <td style={{ padding: "15px 12px", fontSize: "12px", color: "#64748B" }}>
                      v{deployment.version}
                    </td>

                    <td style={{ padding: "15px 12px", fontSize: "12px", color: "#64748B" }}>
                      {deployment.environment}
                    </td>

                    <td style={{ padding: "15px 12px" }}>
                      <span style={statusStyle(deployment.status)}>
                        {deployment.status === "Successful" ? (
                          <CheckCircle size={12} />
                        ) : (
                          <XCircle size={12} />
                        )}
                        {deployment.status}
                      </span>
                    </td>

                    <td style={{
                      padding: "15px 12px",
                      fontSize: "11px",
                      color: "#64748B",
                      whiteSpace: "nowrap"
                    }}>
                      {formatDate(deployment.deployedAt)}
                    </td>

                    <td style={{
                      padding: "15px 12px",
                      fontSize: "12px",
                      color: "#64748B"
                    }}>
                      {Number(deployment.durationSeconds || 0).toFixed(2)}s
                    </td>

                    <td style={{ padding: "15px 12px" }}>
                      <button
                        onClick={() => setSelectedDeployment(deployment)}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                          border: "none",
                          borderRadius: "6px",
                          background: "#F0EEFF",
                          color: "#5146E5",
                          padding: "8px 10px",
                          fontSize: "11px",
                          fontWeight: "700",
                          cursor: "pointer"
                        }}
                      >
                        <Eye size={13} />
                        Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Selected deployment details */}
      {selectedDeployment && (
        <div
          onClick={() => setSelectedDeployment(null)}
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
              background: "#FFFFFF",
              borderRadius: "12px",
              padding: "24px",
              width: "100%",
              maxWidth: "560px",
              maxHeight: "85vh",
              overflowY: "auto",
              boxShadow: "0 20px 60px rgba(0,0,0,0.15)"
            }}
          >
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "20px"
            }}>
              <div>
                <h2 style={{ fontSize: "18px", fontWeight: "800" }}>
                  Deployment information
                </h2>

                <p style={{
                  color: "#94A3B8",
                  fontSize: "11px",
                  marginTop: "5px"
                }}>
                  Complete deployment record
                </p>
              </div>

              <button
                onClick={() => setSelectedDeployment(null)}
                style={{
                  border: "none",
                  background: "transparent",
                  color: "#64748B",
                  cursor: "pointer"
                }}
              >
                <X size={21} />
              </button>
            </div>

            <div style={{ marginBottom: "18px" }}>
              <span style={{
                fontSize: "11px",
                color: "#94A3B8"
              }}>
                DEPLOYMENT RESULT
              </span>

              <div style={{ marginTop: "8px" }}>
                <span style={statusStyle(selectedDeployment.status)}>
                  {selectedDeployment.status}
                </span>
              </div>
            </div>

            {[
              {
                label: "Application",
                value: selectedDeployment.applicationName,
                icon: Layers3
              },
              {
                label: "Version",
                value: `v${selectedDeployment.version}`,
                icon: Rocket
              },
              {
                label: "Environment",
                value: selectedDeployment.environment,
                icon: Server
              },
              {
                label: "Deployment date",
                value: formatDate(selectedDeployment.deployedAt),
                icon: CalendarDays
              },
              {
                label: "Execution duration",
                value: `${Number(selectedDeployment.durationSeconds || 0).toFixed(2)} seconds`,
                icon: Clock3
              }
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.label} style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "13px 0",
                  borderTop: "1px solid #F0F2F5"
                }}>
                  <Icon size={17} color="#5146E5" />

                  <div>
                    <p style={{
                      color: "#94A3B8",
                      fontSize: "10px"
                    }}>
                      {item.label}
                    </p>

                    <p style={{
                      color: "#172033",
                      fontSize: "12px",
                      fontWeight: "600",
                      marginTop: "4px"
                    }}>
                      {item.value || "Not available"}
                    </p>
                  </div>
                </div>
              );
            })}

            <div style={{
              marginTop: "15px",
              background: selectedDeployment.status === "Failed"
                ? "#FDECEC"
                : "#EAF7F0",
              padding: "14px",
              borderRadius: "8px"
            }}>
              <p style={{
                fontSize: "11px",
                fontWeight: "700",
                color: selectedDeployment.status === "Failed"
                  ? "#DC4545"
                  : "#16845B"
              }}>
                Deployment details
              </p>

              <p style={{
                fontSize: "12px",
                color: "#475569",
                marginTop: "7px",
                lineHeight: "1.6"
              }}>
                {selectedDeployment.details || "No additional details recorded."}
              </p>
            </div>

            <button
              onClick={() => setSelectedDeployment(null)}
              style={{
                width: "100%",
                marginTop: "20px",
                border: "none",
                borderRadius: "7px",
                padding: "11px",
                background: "#5146E5",
                color: "#FFFFFF",
                fontWeight: "700",
                cursor: "pointer"
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default DeploymentDetails;
