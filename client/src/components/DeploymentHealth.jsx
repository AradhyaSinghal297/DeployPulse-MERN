
import { useMemo } from "react";
import {
  Activity,
  CheckCircle,
  XCircle,
  Clock3,
  TrendingUp,
  Server
} from "lucide-react";

const DeploymentHealth = ({ releases = [] }) => {
  const deployments = useMemo(() => {
    return releases.flatMap((release) =>
      (release.deploymentHistory || []).map((deployment) => ({
        ...deployment,
        applicationName: release.applicationName
      }))
    );
  }, [releases]);

  const total = deployments.length;

  const successful = deployments.filter(
    (item) => item.status === "Successful"
  ).length;

  const failed = deployments.filter(
    (item) => item.status === "Failed"
  ).length;

  const successRate = total
    ? ((successful / total) * 100).toFixed(1)
    : "0.0";

  const failureRate = total
    ? ((failed / total) * 100).toFixed(1)
    : "0.0";

  const averageDuration = total
    ? (
        deployments.reduce(
          (sum, item) =>
            sum + (Number(item.durationSeconds) || 0),
          0
        ) / total
      ).toFixed(2)
    : "0.00";

  const recentDeployments = deployments.filter((item) => {
    const deployedAt = new Date(item.deployedAt);
    const age = Date.now() - deployedAt.getTime();

    return (
      !Number.isNaN(deployedAt.getTime()) &&
      age >= 0 &&
      age <= 7 * 24 * 60 * 60 * 1000
    );
  }).length;

  const environments = [
    "Development",
    "Staging",
    "Production"
  ];

  const environmentStats = environments.map((environment) => {
    const records = deployments.filter(
      (item) => item.environment === environment
    );

    const environmentSuccessful = records.filter(
      (item) => item.status === "Successful"
    ).length;

    const rate = records.length
      ? ((environmentSuccessful / records.length) * 100).toFixed(1)
      : null;

    return {
      environment,
      total: records.length,
      successful: environmentSuccessful,
      failed: records.length - environmentSuccessful,
      rate
    };
  });

  const metrics = [
    {
      title: "Success rate",
      value: `${successRate}%`,
      note: `${successful} successful attempts`,
      icon: CheckCircle,
      color: "#16845B",
      background: "#EAF7F0"
    },
    {
      title: "Failure rate",
      value: `${failureRate}%`,
      note: `${failed} failed attempts`,
      icon: XCircle,
      color: "#DC4545",
      background: "#FDECEC"
    },
    {
      title: "Average duration",
      value: `${averageDuration}s`,
      note: "Across all attempts",
      icon: Clock3,
      color: "#2476C7",
      background: "#EAF3FF"
    },
    {
      title: "Last 7 days",
      value: recentDeployments,
      note: "Recorded deployment attempts",
      icon: TrendingUp,
      color: "#5146E5",
      background: "#F0EEFF"
    }
  ];

  const panelStyle = {
    background: "#FFFFFF",
    border: "1px solid #E6EAF0",
    borderRadius: "10px",
    padding: "20px"
  };

  return (
    <section style={{
      display: "flex",
      flexDirection: "column",
      gap: "18px",
      color: "#172033"
    }}>

      {/* Heading */}
      <div>
        <h2 style={{
          fontSize: "17px",
          fontWeight: "800"
        }}>
          Deployment Health
        </h2>

        <p style={{
          fontSize: "12px",
          color: "#94A3B8",
          marginTop: "5px"
        }}>
          Reliability metrics calculated from actual deployment attempts.
        </p>
      </div>

      {total === 0 ? (
        <div style={panelStyle}>
          <Activity size={25} color="#5146E5" />

          <p style={{
            fontSize: "13px",
            fontWeight: "600",
            marginTop: "12px"
          }}>
            No deployment data available
          </p>

          <p style={{
            fontSize: "11px",
            color: "#94A3B8",
            marginTop: "5px"
          }}>
            Deploy a release to start monitoring reliability.
          </p>
        </div>
      ) : (
        <>
          {/* Reliability metrics */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
            gap: "15px"
          }}>
            {metrics.map((metric) => {
              const Icon = metric.icon;

              return (
                <div key={metric.title} style={panelStyle}>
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

                    <span style={{
                      padding: "9px",
                      borderRadius: "8px",
                      color: metric.color,
                      background: metric.background
                    }}>
                      <Icon size={18} />
                    </span>
                  </div>

                  <h3 style={{
                    fontSize: "27px",
                    fontWeight: "800",
                    marginTop: "15px",
                    fontFamily: "Manrope, sans-serif"
                  }}>
                    {metric.value}
                  </h3>

                  <p style={{
                    fontSize: "11px",
                    color: "#94A3B8",
                    marginTop: "6px"
                  }}>
                    {metric.note}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Environment reliability */}
          <div style={panelStyle}>
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "9px",
              marginBottom: "20px"
            }}>
              <Server size={19} color="#5146E5" />

              <div>
                <h3 style={{ fontSize: "14px", fontWeight: "700" }}>
                  Environment reliability
                </h3>

                <p style={{
                  fontSize: "11px",
                  color: "#94A3B8",
                  marginTop: "4px"
                }}>
                  Success rate across deployment environments
                </p>
              </div>
            </div>

            <div style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px"
            }}>
              {environmentStats.map((environment) => (
                <div key={environment.environment}>
                  <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "9px",
                    gap: "12px"
                  }}>
                    <div>
                      <p style={{
                        fontSize: "12px",
                        fontWeight: "700"
                      }}>
                        {environment.environment}
                      </p>

                      <p style={{
                        fontSize: "10px",
                        color: "#94A3B8",
                        marginTop: "3px"
                      }}>
                        {environment.total} attempts ·{" "}
                        {environment.successful} successful ·{" "}
                        {environment.failed} failed
                      </p>
                    </div>

                    <strong style={{
                      fontSize: "13px",
                      color: environment.rate === null
                        ? "#94A3B8"
                        : Number(environment.rate) === 100
                          ? "#16845B"
                          : Number(environment.rate) >= 50
                            ? "#C47B16"
                            : "#DC4545"
                    }}>
                      {environment.rate === null
                        ? "No data"
                        : `${environment.rate}%`}
                    </strong>
                  </div>

                  <div style={{
                    height: "8px",
                    background: "#EDF0F5",
                    borderRadius: "20px",
                    overflow: "hidden"
                  }}>
                    <div style={{
                      height: "100%",
                      width: `${environment.rate || 0}%`,
                      background: "#16845B",
                      borderRadius: "20px",
                      transition: "width 0.3s ease"
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Overall deployment health */}
          <div style={{
            ...panelStyle,
            display: "flex",
            alignItems: "center",
            gap: "14px"
          }}>
            <div style={{
              padding: "12px",
              background: "#F0EEFF",
              color: "#5146E5",
              borderRadius: "9px"
            }}>
              <Activity size={21} />
            </div>

            <div>
              <h3 style={{
                fontSize: "13px",
                fontWeight: "700"
              }}>
                Overall deployment health
              </h3>

              <p style={{
                fontSize: "11px",
                color: "#64748B",
                marginTop: "5px",
                lineHeight: "1.6"
              }}>
                {failed === 0
                  ? "No failed deployment attempts have been recorded."
                  : `${failed} failed attempt${failed === 1 ? "" : "s"} recorded. Review deployment details to investigate the causes.`}
              </p>
            </div>
          </div>
        </>
      )}
    </section>
  );
};

export default DeploymentHealth;
