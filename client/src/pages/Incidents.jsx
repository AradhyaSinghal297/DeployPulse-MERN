
import { useEffect, useState } from "react";

import {
  AlertTriangle,
  Search,
  ShieldAlert,
  Clock3,
  CheckCircle,
  Plus,
  Pencil,
  Eye
} from "lucide-react";

import { getIncidents } from "../services/api";
import CreateIncidentModal from "../components/CreateIncidentModal";
import UpdateIncidentModal from "../components/UpdateIncidentModal";
import IncidentDetailsModal from "../components/IncidentDetailsModal";

const Incidents = () => {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [severityFilter, setSeverityFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedIncident, setSelectedIncident] = useState(null);
  const [detailsIncident, setDetailsIncident] = useState(null);

  // Fetch incidents from backend
  const fetchIncidents = async () => {
    try {
      setError("");

      const response = await getIncidents();

      setIncidents(
        Array.isArray(response) ? response : response.data || []
      );
    } catch (err) {
      setError(err.message || "Unable to load incidents.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIncidents();
  }, []);

  // Severity badge colors
  const severityColors = {
    Low: { color: "#16845B", background: "#EAF7F0" },
    Medium: { color: "#C47B16", background: "#FFF5E5" },
    High: { color: "#DC4545", background: "#FDECEC" },
    Critical: { color: "#991B1B", background: "#FEE2E2" }
  };

  // Status badge colors
  const statusColors = {
    Open: { color: "#DC4545", background: "#FDECEC" },
    Investigating: { color: "#C47B16", background: "#FFF5E5" },
    Resolved: { color: "#16845B", background: "#EAF7F0" }
  };

  // Search and filtering
  const filteredIncidents = incidents.filter((incident) => {
    const matchesSearch =
      `${incident.title} ${incident.applicationName} ${incident.assignedTo}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesSeverity =
      severityFilter === "All" ||
      incident.severity === severityFilter;

    const matchesStatus =
      statusFilter === "All" ||
      incident.status === statusFilter;

    return matchesSearch && matchesSeverity && matchesStatus;
  });

  const panelStyle = {
    background: "#FFFFFF",
    border: "1px solid #E6EAF0",
    borderRadius: "10px"
  };

  const badgeStyle = (colors) => ({
    color: colors?.color || "#64748B",
    background: colors?.background || "#F1F5F9",
    padding: "5px 9px",
    borderRadius: "5px",
    fontSize: "11px",
    fontWeight: "700",
    whiteSpace: "nowrap"
  });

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
          WORKSPACE / INCIDENTS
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
              Incident Management
            </h1>

            <p style={{
              color: "#64748B",
              fontSize: "13px",
              marginTop: "7px"
            }}>
              Monitor operational issues, track severity and manage resolution.
            </p>
          </div>

          {/* New Incident Button */}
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
            New Incident
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
        gap: "14px"
      }}>
        {[
          {
            label: "Total Incidents",
            value: incidents.length,
            icon: AlertTriangle,
            color: "#5146E5"
          },
          {
            label: "Open",
            value: incidents.filter(i => i.status === "Open").length,
            icon: ShieldAlert,
            color: "#DC4545"
          },
          {
            label: "Investigating",
            value: incidents.filter(i => i.status === "Investigating").length,
            icon: Clock3,
            color: "#C47B16"
          },
          {
            label: "Resolved",
            value: incidents.filter(i => i.status === "Resolved").length,
            icon: CheckCircle,
            color: "#16845B"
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

                <Icon size={18} color={item.color} />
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

      {/* Incident Table */}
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
              All incidents
            </h3>

            <p style={{
              fontSize: "11px",
              color: "#94A3B8",
              marginTop: "5px"
            }}>
              Operational issues recorded in your workspace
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
              placeholder="Search incidents..."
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

        {/* Filters */}
        <div style={{
          padding: "0 20px 17px",
          display: "flex",
          gap: "10px",
          flexWrap: "wrap"
        }}>
          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
            style={{
              padding: "8px 10px",
              border: "1px solid #E6EAF0",
              borderRadius: "6px",
              color: "#475569",
              background: "#FFFFFF",
              fontSize: "11px"
            }}
          >
            <option value="All">All severities</option>
            <option value="Critical">Critical</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{
              padding: "8px 10px",
              border: "1px solid #E6EAF0",
              borderRadius: "6px",
              color: "#475569",
              background: "#FFFFFF",
              fontSize: "11px"
            }}
          >
            <option value="All">All statuses</option>
            <option value="Open">Open</option>
            <option value="Investigating">Investigating</option>
            <option value="Resolved">Resolved</option>
          </select>
        </div>

        {/* Loading / Error / Empty / Table */}
        {loading ? (
          <p style={{
            padding: "25px",
            color: "#64748B",
            fontSize: "13px"
          }}>
            Loading incidents...
          </p>
        ) : error ? (
          <p style={{
            padding: "25px",
            color: "#DC4545",
            fontSize: "13px"
          }}>
            {error}
          </p>
        ) : filteredIncidents.length === 0 ? (
          <p style={{
            padding: "25px",
            color: "#64748B",
            fontSize: "13px"
          }}>
            No matching incidents found.
          </p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{
              width: "100%",
              borderCollapse: "collapse",
              textAlign: "left",
              minWidth: "950px"
            }}>
              <thead>
                <tr style={{
                  background: "#F8FAFC",
                  color: "#64748B",
                  fontSize: "11px"
                }}>
                  {[
                    "INCIDENT",
                    "APPLICATION",
                    "SEVERITY",
                    "STATUS",
                    "ASSIGNED TO",
                    "ACTIONS"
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
                {filteredIncidents.map((incident) => (
                  <tr key={incident._id} style={{
                    borderTop: "1px solid #F0F2F5",
                    fontSize: "12px"
                  }}>
                    <td style={{
                      padding: "17px 20px",
                      fontWeight: "600"
                    }}>
                      {incident.title}
                    </td>

                    <td style={{
                      padding: "17px 20px",
                      color: "#64748B"
                    }}>
                      {incident.applicationName}
                    </td>

                    <td style={{ padding: "17px 20px" }}>
                      <span style={badgeStyle(
                        severityColors[incident.severity]
                      )}>
                        {incident.severity}
                      </span>
                    </td>

                    <td style={{ padding: "17px 20px" }}>
                      <span style={badgeStyle(
                        statusColors[incident.status]
                      )}>
                        {incident.status}
                      </span>
                    </td>

                    <td style={{
                      padding: "17px 20px",
                      color: "#64748B"
                    }}>
                      {incident.assignedTo || "Unassigned"}
                    </td>

                    {/* Actions */}
                    <td style={{ padding: "17px 20px" }}>
                      <div style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px"
                      }}>

                        {/* View Details */}
                        <button
                          onClick={() => setDetailsIncident(incident)}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "5px",
                            padding: "7px 9px",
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
                          <Eye size={13} />
                          View
                        </button>

                        {/* Update Incident */}
                        <button
                          onClick={() => setSelectedIncident(incident)}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "5px",
                            padding: "7px 9px",
                            background: "#F0EEFF",
                            color: "#5146E5",
                            border: "none",
                            borderRadius: "6px",
                            fontSize: "11px",
                            fontWeight: "600",
                            cursor: "pointer",
                            whiteSpace: "nowrap"
                          }}
                        >
                          <Pencil size={13} />
                          Update
                        </button>

                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Create Incident Modal */}
      {showCreateModal && (
        <CreateIncidentModal
          onClose={() => setShowCreateModal(false)}
          onCreated={fetchIncidents}
        />
      )}

      {/* Update Incident Modal */}
      {selectedIncident && (
        <UpdateIncidentModal
          incident={selectedIncident}
          onClose={() => setSelectedIncident(null)}
          onUpdated={fetchIncidents}
        />
      )}

      {/* Incident Details Modal */}
      {detailsIncident && (
        <IncidentDetailsModal
          incident={detailsIncident}
          onClose={() => setDetailsIncident(null)}
        />
      )}

    </div>
  );
};

export default Incidents;
