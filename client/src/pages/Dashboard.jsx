
import { useEffect, useState } from "react";
import {
  Rocket,
  Activity,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  ArrowUpRight,
  Clock3,
  Layers3
} from "lucide-react";

import { getReleases, getIncidents } from "../services/api";
import DeploymentAnalytics from "../components/DeploymentAnalytics";
import DeploymentHealth from "../components/DeploymentHealth";

const Dashboard = () => {
  const [releases, setReleases] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [releaseResponse, incidentResponse] = await Promise.all([
          getReleases(),
          getIncidents()
        ]);

        setReleases(
          Array.isArray(releaseResponse)
            ? releaseResponse
            : releaseResponse.data || []
        );

        setIncidents(
          Array.isArray(incidentResponse)
            ? incidentResponse
            : incidentResponse.data || []
        );
      } catch (err) {
        setError(err.message || "Unable to load dashboard data.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const totalReleases = releases.length;

  const successfulDeployments = releases.filter(
    (r) => r.status === "Deployed"
  ).length;

  const failedDeployments = releases.filter(
    (r) => r.status === "Failed"
  ).length;

  const activeIncidents = incidents.filter(
    (i) => i.status !== "Resolved"
  ).length;

  const highPriorityIncidents = incidents.filter(
    (i) => ["High", "Critical"].includes(i.severity)
  ).length;

  const deploymentSuccess = totalReleases
    ? ((successfulDeployments / totalReleases) * 100).toFixed(1)
    : "0.0";

  const readinessScore = totalReleases
    ? (
        releases.reduce(
          (sum, r) => sum + (Number(r.readinessScore) || 0),
          0
        ) / totalReleases
      ).toFixed(1)
    : "0.0";

  const metrics = [
    {
      title: "Total releases",
      value: totalReleases,
      note: "Recorded in workspace",
      icon: Rocket,
      color: "#5146E5",
      background: "#F0EEFF"
    },
    {
      title: "Successful deployments",
      value: successfulDeployments,
      note: "Currently deployed",
      icon: CheckCircle,
      color: "#16845B",
      background: "#EAF7F0"
    },
    {
      title: "Failed deployments",
      value: failedDeployments,
      note: "Releases with failed status",
      icon: AlertTriangle,
      color: "#DC4545",
      background: "#FDECEC"
    },
    {
      title: "Active incidents",
      value: activeIncidents,
      note: `${highPriorityIncidents} high / critical`,
      icon: AlertTriangle,
      color: "#C47B16",
      background: "#FFF5E5"
    },
    {
      title: "Deployment success",
      value: `${deploymentSuccess}%`,
      note: "Based on recorded releases",
      icon: TrendingUp,
      color: "#2476C7",
      background: "#EAF3FF"
    }
  ];

  const statusColor = (status) => ({
    Deployed: "#16845B",
    Ready: "#2476C7",
    Draft: "#64748B",
    Failed: "#DC4545",
    Open: "#DC4545",
    Investigating: "#C47B16",
    Resolved: "#16845B"
  }[status] || "#64748B");

  const badgeStyle = (status) => ({
    color: statusColor(status),
    background: `${statusColor(status)}12`,
    padding: "5px 9px",
    borderRadius: "5px",
    fontSize: "11px",
    fontWeight: "700",
    display: "inline-block",
    whiteSpace: "nowrap"
  });

  const panelStyle = {
    background: "#FFFFFF",
    border: "1px solid #E6EAF0",
    borderRadius: "10px",
    padding: "22px"
  };

  if (loading) {
    return <p style={{ color: "#64748B" }}>Loading workspace data...</p>;
  }

  if (error) {
    return (
      <div style={panelStyle}>
        <h3>Unable to load workspace data</h3>
        <p style={{ color: "#DC4545", marginTop: "10px" }}>
          {error}
        </p>
      </div>
    );
  }

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "26px",
      color: "#172033"
    }}>

      {/* Heading */}
      <section>
        <p style={{
          fontSize: "11px",
          fontWeight: "700",
          letterSpacing: "1px",
          color: "#94A3B8",
          marginBottom: "10px"
        }}>
          WORKSPACE / OVERVIEW
        </p>

        <h1 style={{
          fontFamily: "Manrope, sans-serif",
          fontSize: "27px",
          fontWeight: "800",
          letterSpacing: "-0.8px"
        }}>
          Engineering Overview
        </h1>

        <p style={{
          color: "#64748B",
          fontSize: "13px",
          marginTop: "7px"
        }}>
          A consolidated view of your release pipeline and operational health.
        </p>
      </section>

      {/* Metrics */}
      <section>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "14px"
        }}>
          <h3 style={{ fontSize: "14px", fontWeight: "700" }}>
            Workspace metrics
          </h3>

          <span style={{ fontSize: "11px", color: "#94A3B8" }}>
            Live database records
          </span>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
          gap: "15px"
        }}>
          {metrics.map((metric) => {
            const Icon = metric.icon;

            return (
              <div key={metric.title} style={{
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
                    color: "#64748B",
                    fontWeight: "600"
                  }}>
                    {metric.title}
                  </span>

                  <div style={{
                    background: metric.background,
                    color: metric.color,
                    padding: "9px",
                    borderRadius: "8px"
                  }}>
                    <Icon size={18} />
                  </div>
                </div>

                <h2 style={{
                  fontFamily: "Manrope, sans-serif",
                  fontSize: "29px",
                  marginTop: "17px",
                  letterSpacing: "-1px"
                }}>
                  {metric.value}
                </h2>

                <p style={{
                  fontSize: "11px",
                  color: "#94A3B8",
                  marginTop: "7px"
                }}>
                  {metric.note}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Operational health */}
      <section style={{
        ...panelStyle,
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr) minmax(220px, 0.8fr)",
        gap: "28px",
        alignItems: "center"
      }}>
        <div>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "9px"
          }}>
            <Activity size={19} color="#5146E5" />
            <h3 style={{ fontSize: "15px" }}>Release readiness</h3>
          </div>

          <p style={{
            color: "#64748B",
            fontSize: "12px",
            marginTop: "9px",
            lineHeight: "1.7"
          }}>
            Average readiness score across all releases currently recorded
            in your workspace.
          </p>
        </div>

        <div>
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "10px"
          }}>
            <span style={{ fontSize: "12px", color: "#64748B" }}>
              Average readiness
            </span>

            <strong style={{ fontSize: "14px", color: "#16845B" }}>
              {readinessScore}%
            </strong>
          </div>

          <div style={{
            height: "9px",
            background: "#EDF0F5",
            borderRadius: "20px",
            overflow: "hidden"
          }}>
            <div style={{
              height: "100%",
              width: `${readinessScore}%`,
              background: "#16845B",
              borderRadius: "20px"
            }} />
          </div>
        </div>
      </section>

      {/* Deployment Analytics */}
      <DeploymentAnalytics releases={releases} />

      {/* Deployment Health */}
      <DeploymentHealth releases={releases} />

      {/* Release and incident panels */}
      <section style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: "18px"
      }}>

        {/* Releases */}
        <div style={panelStyle}>
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px"
          }}>
            <div>
              <h3 style={{ fontSize: "15px" }}>Recent releases</h3>
              <p style={{
                color: "#94A3B8",
                fontSize: "11px",
                marginTop: "5px"
              }}>
                Latest application versions
              </p>
            </div>

            <Layers3 size={19} color="#5146E5" />
          </div>

          {releases.length === 0 ? (
            <p style={{ color: "#94A3B8", fontSize: "12px" }}>
              No releases have been recorded yet.
            </p>
          ) : (
            releases.slice(0, 4).map((release) => (
              <div key={release._id} style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "12px",
                padding: "14px 0",
                borderTop: "1px solid #F0F2F5"
              }}>
                <div style={{ minWidth: 0 }}>
                  <strong style={{
                    display: "block",
                    fontSize: "12px",
                    overflowWrap: "anywhere"
                  }}>
                    {release.applicationName}
                  </strong>

                  <span style={{
                    color: "#94A3B8",
                    fontSize: "11px",
                    display: "block",
                    marginTop: "5px"
                  }}>
                    v{release.version} · {release.environment}
                  </span>
                </div>

                <span style={badgeStyle(release.status)}>
                  {release.status}
                </span>
              </div>
            ))
          )}
        </div>

        {/* Incidents */}
        <div style={panelStyle}>
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px"
          }}>
            <div>
              <h3 style={{ fontSize: "15px" }}>Incident tracker</h3>
              <p style={{
                color: "#94A3B8",
                fontSize: "11px",
                marginTop: "5px"
              }}>
                Current operational issues
              </p>
            </div>

            <AlertTriangle size={19} color="#C47B16" />
          </div>

          {incidents.length === 0 ? (
            <p style={{ color: "#94A3B8", fontSize: "12px" }}>
              No incidents have been reported.
            </p>
          ) : (
            incidents.slice(0, 4).map((incident) => (
              <div key={incident._id} style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "12px",
                padding: "14px 0",
                borderTop: "1px solid #F0F2F5"
              }}>
                <div style={{ minWidth: 0 }}>
                  <strong style={{
                    display: "block",
                    fontSize: "12px",
                    overflowWrap: "anywhere"
                  }}>
                    {incident.title}
                  </strong>

                  <span style={{
                    color: "#94A3B8",
                    fontSize: "11px",
                    display: "block",
                    marginTop: "5px"
                  }}>
                    {incident.applicationName} · {incident.status}
                  </span>
                </div>

                <span style={badgeStyle(incident.severity)}>
                  {incident.severity}
                </span>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Activity */}
      <section style={panelStyle}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "18px"
        }}>
          <div>
            <h3 style={{ fontSize: "15px" }}>Workspace activity</h3>
            <p style={{
              color: "#94A3B8",
              fontSize: "11px",
              marginTop: "5px"
            }}>
              Latest recorded releases and incidents
            </p>
          </div>

          <Clock3 size={19} color="#64748B" />
        </div>

        {[
          ...releases.map((r) => ({
            id: `release-${r._id}`,
            message: `${r.applicationName} v${r.version}`,
            detail: `Release status: ${r.status}`,
            icon: Rocket,
            color: "#5146E5"
          })),
          ...incidents.map((i) => ({
            id: `incident-${i._id}`,
            message: i.title,
            detail: `Incident status: ${i.status}`,
            icon: AlertTriangle,
            color: "#C47B16"
          }))
        ].slice(0, 5).map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.id} style={{
              display: "flex",
              alignItems: "center",
              gap: "13px",
              padding: "13px 0",
              borderTop: "1px solid #F0F2F5"
            }}>
              <div style={{
                background: "#F3F4F8",
                padding: "9px",
                borderRadius: "8px",
                color: item.color
              }}>
                <Icon size={17} />
              </div>

              <div style={{ flex: 1 }}>
                <p style={{ fontSize: "12px", fontWeight: "600" }}>
                  {item.message}
                </p>

                <p style={{
                  fontSize: "11px",
                  color: "#94A3B8",
                  marginTop: "4px"
                }}>
                  {item.detail}
                </p>
              </div>

              <ArrowUpRight size={15} color="#94A3B8" />
            </div>
          );
        })}

        {releases.length === 0 && incidents.length === 0 && (
          <p style={{ color: "#94A3B8", fontSize: "12px" }}>
            No workspace activity recorded yet.
          </p>
        )}
      </section>

    </div>
  );
};

export default Dashboard;
