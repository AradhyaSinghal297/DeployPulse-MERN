
import { useEffect, useState } from "react";

import {
  Rocket,
  Plus,
  Search,
  Package,
  CalendarDays,
  Pencil,
  History
} from "lucide-react";

import {
  getReleases,
  deployRelease
} from "../services/api";

import CreateReleaseModal from "../components/CreateReleaseModal";
import UpdateReleaseModal from "../components/UpdateReleaseModal";
import DeploymentHistoryModal from "../components/DeploymentHistoryModal";

const Releases = () => {
  const [releases, setReleases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedRelease, setSelectedRelease] = useState(null);
  const [historyRelease, setHistoryRelease] = useState(null);

  // Deployment states
  const [deployingId, setDeployingId] = useState(null);
  const [deploymentFeedback, setDeploymentFeedback] = useState("");

  // Fetch releases from backend
  const fetchReleases = async () => {
    try {
      setError("");

      const response = await getReleases();

      setReleases(
        Array.isArray(response) ? response : response.data || []
      );
    } catch (err) {
      setError(err.message || "Unable to load releases.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReleases();
  }, []);

  // Execute deployment with optional failure simulation
  const handleDeployment = async (release, simulateFailure = false) => {
    const action = simulateFailure
      ? "SIMULATE A FAILED DEPLOYMENT"
      : "deploy";

    const confirmed = window.confirm(
      `Are you sure you want to ${action} for ${release.applicationName} v${release.version} in ${release.environment}?`
    );

    if (!confirmed) {
      return;
    }

    try {
      setDeployingId(release._id);
      setDeploymentFeedback("");

      const response = await deployRelease(
        release._id,
        simulateFailure
      );

      setDeploymentFeedback(
        response.message || "Deployment completed."
      );

      await fetchReleases();

    } catch (err) {
      setDeploymentFeedback(
        err.message || "Deployment failed."
      );
    } finally {
      setDeployingId(null);
    }
  };

  // Release status colors
  const statusColors = {
    Draft: { color: "#64748B", background: "#F1F5F9" },
    Ready: { color: "#2476C7", background: "#EAF3FF" },
    Deployed: { color: "#16845B", background: "#EAF7F0" },
    Failed: { color: "#DC4545", background: "#FDECEC" }
  };

  // Search releases
  const filteredReleases = releases.filter((release) =>
    `${release.applicationName} ${release.version} ${release.environment} ${release.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const panelStyle = {
    background: "#FFFFFF",
    border: "1px solid #E6EAF0",
    borderRadius: "10px"
  };

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "24px"
    }}>

      {/* Heading */}
      <div>
        <p style={{
          fontSize: "11px",
          color: "#94A3B8",
          fontWeight: "700",
          letterSpacing: "1px",
          marginBottom: "10px"
        }}>
          WORKSPACE / RELEASES
        </p>

        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "15px"
        }}>
          <div>
            <h1 style={{
              fontFamily: "Manrope, sans-serif",
              fontSize: "27px",
              fontWeight: "800",
              letterSpacing: "-0.8px"
            }}>
              Release Management
            </h1>

            <p style={{
              color: "#64748B",
              fontSize: "13px",
              marginTop: "7px"
            }}>
              Track application versions and deployment readiness.
            </p>
          </div>

          {/* New Release Button */}
          <button
            onClick={() => setShowCreateModal(true)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "11px 15px",
              background: "#5146E5",
              color: "#FFFFFF",
              border: "none",
              borderRadius: "7px",
              fontSize: "12px",
              fontWeight: "600",
              cursor: "pointer"
            }}
          >
            <Plus size={16} />
            New Release
          </button>
        </div>
      </div>

      {/* Deployment Feedback */}
      {deploymentFeedback && (
        <div style={{
          padding: "12px 15px",
          borderRadius: "7px",
          background:
            deploymentFeedback.toLowerCase().includes("failed") ||
            deploymentFeedback.toLowerCase().includes("blocked")
              ? "#FDECEC"
              : "#EAF7F0",
          color:
            deploymentFeedback.toLowerCase().includes("failed") ||
            deploymentFeedback.toLowerCase().includes("blocked")
              ? "#DC4545"
              : "#16845B",
          fontSize: "12px",
          fontWeight: "600"
        }}>
          {deploymentFeedback}
        </div>
      )}

      {/* Summary Cards */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
        gap: "14px"
      }}>
        {[
          {
            label: "Total Releases",
            value: releases.length,
            icon: Package
          },
          {
            label: "Deployed",
            value: releases.filter(
              (r) => r.status === "Deployed"
            ).length,
            icon: Rocket
          },
          {
            label: "Ready",
            value: releases.filter(
              (r) => r.status === "Ready"
            ).length,
            icon: CalendarDays
          }
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.label} style={{
              ...panelStyle,
              padding: "19px"
            }}>
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
              }}>
                <span style={{
                  fontSize: "12px",
                  color: "#64748B"
                }}>
                  {item.label}
                </span>

                <Icon size={18} color="#5146E5" />
              </div>

              <h2 style={{
                fontSize: "27px",
                fontFamily: "Manrope, sans-serif",
                marginTop: "13px"
              }}>
                {item.value}
              </h2>
            </div>
          );
        })}
      </div>

      {/* Release Table */}
      <section style={{
        ...panelStyle,
        overflow: "hidden"
      }}>
        <div style={{
          padding: "20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "15px",
          flexWrap: "wrap"
        }}>
          <div>
            <h3 style={{ fontSize: "15px" }}>
              All releases
            </h3>

            <p style={{
              fontSize: "11px",
              color: "#94A3B8",
              marginTop: "5px"
            }}>
              Release records from your workspace database
            </p>
          </div>

          {/* Search */}
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            border: "1px solid #E6EAF0",
            borderRadius: "7px",
            padding: "9px 12px",
            minWidth: "210px"
          }}>
            <Search size={15} color="#94A3B8" />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search releases..."
              style={{
                border: "none",
                outline: "none",
                width: "100%",
                fontSize: "12px",
                color: "#172033",
                background: "transparent"
              }}
            />
          </div>
        </div>

        {/* Loading / Error / Empty / Table */}
        {loading ? (
          <p style={{
            padding: "25px",
            color: "#64748B",
            fontSize: "13px"
          }}>
            Loading releases...
          </p>
        ) : error ? (
          <p style={{
            padding: "25px",
            color: "#DC4545",
            fontSize: "13px"
          }}>
            {error}
          </p>
        ) : filteredReleases.length === 0 ? (
          <p style={{
            padding: "25px",
            color: "#64748B",
            fontSize: "13px"
          }}>
            {search
              ? "No matching releases found."
              : "No releases have been created yet."}
          </p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{
              width: "100%",
              borderCollapse: "collapse",
              textAlign: "left",
              minWidth: "1200px"
            }}>
              <thead>
                <tr style={{
                  background: "#F8FAFC",
                  color: "#64748B",
                  fontSize: "11px"
                }}>
                  {[
                    "APPLICATION",
                    "VERSION",
                    "ENVIRONMENT",
                    "STATUS",
                    "READINESS",
                    "ACTION"
                  ].map((heading) => (
                    <th key={heading} style={{
                      padding: "13px 20px",
                      fontWeight: "700",
                      letterSpacing: "0.5px"
                    }}>
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {filteredReleases.map((release) => {
                  const status =
                    statusColors[release.status] ||
                    statusColors.Draft;

                  const canDeploy =
                    release.status === "Ready" &&
                    release.readinessScore === 100 &&
                    Array.isArray(release.checklist) &&
                    release.checklist.every(
                      (item) => item.completed
                    );

                  const isDeploying =
                    deployingId === release._id;

                  return (
                    <tr key={release._id} style={{
                      borderTop: "1px solid #F0F2F5",
                      fontSize: "12px"
                    }}>

                      {/* Application */}
                      <td style={{
                        padding: "17px 20px",
                        fontWeight: "600"
                      }}>
                        {release.applicationName}
                      </td>

                      {/* Version */}
                      <td style={{
                        padding: "17px 20px",
                        color: "#64748B"
                      }}>
                        v{release.version}
                      </td>

                      {/* Environment */}
                      <td style={{
                        padding: "17px 20px",
                        color: "#64748B"
                      }}>
                        {release.environment}
                      </td>

                      {/* Status */}
                      <td style={{ padding: "17px 20px" }}>
                        <span style={{
                          color: status.color,
                          background: status.background,
                          padding: "5px 9px",
                          borderRadius: "5px",
                          fontSize: "11px",
                          fontWeight: "700"
                        }}>
                          {release.status}
                        </span>
                      </td>

                      {/* Readiness */}
                      <td style={{ padding: "17px 20px" }}>
                        <div style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "9px"
                        }}>
                          <div style={{
                            width: "65px",
                            height: "6px",
                            background: "#EDF0F5",
                            borderRadius: "10px",
                            overflow: "hidden"
                          }}>
                            <div style={{
                              width: `${release.readinessScore || 0}%`,
                              height: "100%",
                              background: "#16845B"
                            }} />
                          </div>

                          <span style={{ color: "#64748B" }}>
                            {release.readinessScore || 0}%
                          </span>
                        </div>
                      </td>

                      {/* Actions */}
                      <td style={{
                        padding: "17px 20px"
                      }}>
                        <div style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px"
                        }}>

                          {/* Deploy Button */}
                          {canDeploy && (
                            <button
                              onClick={() => handleDeployment(release)}
                              disabled={deployingId !== null}
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "6px",
                                padding: "7px 10px",
                                background: isDeploying
                                  ? "#94A3B8"
                                  : "#16845B",
                                color: "#FFFFFF",
                                border: "none",
                                borderRadius: "6px",
                                fontSize: "11px",
                                fontWeight: "600",
                                cursor: deployingId !== null
                                  ? "not-allowed"
                                  : "pointer",
                                opacity:
                                  deployingId !== null && !isDeploying
                                    ? 0.6
                                    : 1,
                                whiteSpace: "nowrap"
                              }}
                            >
                              <Rocket size={13} />
                              {isDeploying
                                ? "Deploying..."
                                : "Deploy"}
                            </button>
                          )}

                          {/* Simulate Failure Button */}
                          {canDeploy && (
                            <button
                              onClick={() => handleDeployment(release, true)}
                              disabled={deployingId !== null}
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "6px",
                                padding: "7px 10px",
                                background: "#FDECEC",
                                color: "#DC4545",
                                border: "1px solid #F5CACA",
                                borderRadius: "6px",
                                fontSize: "11px",
                                fontWeight: "600",
                                cursor: deployingId !== null
                                  ? "not-allowed"
                                  : "pointer",
                                whiteSpace: "nowrap"
                              }}
                            >
                              Simulate Failure
                            </button>
                          )}

                          {/* History Button */}
                          <button
                            onClick={() => setHistoryRelease(release)}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "6px",
                              padding: "7px 10px",
                              background: "#F1F5F9",
                              color: "#475569",
                              border: "none",
                              borderRadius: "6px",
                              fontSize: "11px",
                              fontWeight: "600",
                              cursor: "pointer",
                              whiteSpace: "nowrap"
                            }}
                          >
                            <History size={13} />
                            History
                          </button>

                          {/* Update Button */}
                          <button
                            onClick={() => setSelectedRelease(release)}
                            disabled={deployingId !== null}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "6px",
                              padding: "7px 10px",
                              background: "#F0EEFF",
                              color: "#5146E5",
                              border: "none",
                              borderRadius: "6px",
                              fontSize: "11px",
                              fontWeight: "600",
                              cursor: deployingId !== null
                                ? "not-allowed"
                                : "pointer",
                              whiteSpace: "nowrap"
                            }}
                          >
                            <Pencil size={13} />
                            Update
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Create Release Modal */}
      {showCreateModal && (
        <CreateReleaseModal
          onClose={() => setShowCreateModal(false)}
          onCreated={fetchReleases}
        />
      )}

      {/* Update Release Modal */}
      {selectedRelease && (
        <UpdateReleaseModal
          release={selectedRelease}
          onClose={() => setSelectedRelease(null)}
          onUpdated={fetchReleases}
        />
      )}

      {/* Deployment History Modal */}
      {historyRelease && (
        <DeploymentHistoryModal
          release={historyRelease}
          onClose={() => setHistoryRelease(null)}
        />
      )}

    </div>
  );
};

export default Releases;
