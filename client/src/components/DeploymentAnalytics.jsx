
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";

const COLORS = {
  Successful: "#16845B",
  Failed: "#DC4545"
};

const DeploymentAnalytics = ({ releases }) => {
  const deployments = releases.flatMap((release) =>
    (release.deploymentHistory || []).map((deployment) => ({
      ...deployment,
      applicationName: release.applicationName
    }))
  );

  const successfulCount = deployments.filter(
    (deployment) => deployment.status === "Successful"
  ).length;

  const failedCount = deployments.filter(
    (deployment) => deployment.status === "Failed"
  ).length;

  const distributionData = [
    { name: "Successful", value: successfulCount },
    { name: "Failed", value: failedCount }
  ].filter((item) => item.value > 0);

  const environments = ["Development", "Staging", "Production"];

  const environmentData = environments.map((environment) => ({
    environment,
    deployments: deployments.filter(
      (deployment) => deployment.environment === environment
    ).length
  }));

  const trendData = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - (6 - index));

    const nextDate = new Date(date);
    nextDate.setDate(nextDate.getDate() + 1);

    const dayDeployments = deployments.filter((deployment) => {
      const deployedAt = new Date(deployment.deployedAt);

      return (
        !Number.isNaN(deployedAt.getTime()) &&
        deployedAt >= date &&
        deployedAt < nextDate
      );
    });

    return {
      date: date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short"
      }),
      Successful: dayDeployments.filter(
        (deployment) => deployment.status === "Successful"
      ).length,
      Failed: dayDeployments.filter(
        (deployment) => deployment.status === "Failed"
      ).length
    };
  });

  const cardStyle = {
    background: "#FFFFFF",
    border: "1px solid #E6EAF0",
    borderRadius: "10px",
    padding: "20px",
    minWidth: 0
  };

  const chartTitleStyle = {
    fontSize: "14px",
    fontWeight: "700",
    color: "#172033"
  };

  if (deployments.length === 0) {
    return (
      <section style={cardStyle}>
        <h3 style={chartTitleStyle}>Deployment analytics</h3>
        <p style={{
          color: "#94A3B8",
          fontSize: "12px",
          marginTop: "12px"
        }}>
          No deployment history is available yet. Deploy a release to
          view analytics.
        </p>
      </section>
    );
  }

  return (
    <section style={{
      display: "flex",
      flexDirection: "column",
      gap: "16px"
    }}>
      <div>
        <h2 style={{
          fontSize: "17px",
          fontWeight: "800",
          color: "#172033"
        }}>
          Deployment analytics
        </h2>

        <p style={{
          fontSize: "12px",
          color: "#94A3B8",
          marginTop: "5px"
        }}>
          Insights calculated from recorded deployment history.
        </p>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "16px"
      }}>

        {/* Deployment distribution */}
        <div style={cardStyle}>
          <h3 style={chartTitleStyle}>
            Deployment distribution
          </h3>

          <p style={{
            fontSize: "11px",
            color: "#94A3B8",
            marginTop: "5px"
          }}>
            Successful and failed attempts
          </p>

          <div style={{ width: "100%", height: 250, marginTop: "10px" }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={distributionData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="45%"
                  outerRadius={78}
                  innerRadius={48}
                  paddingAngle={4}
                >
                  {distributionData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={COLORS[entry.name]}
                    />
                  ))}
                </Pie>

                <Tooltip />
                <Legend verticalAlign="bottom" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Deployment trends */}
        <div style={cardStyle}>
          <h3 style={chartTitleStyle}>
            Deployment trends
          </h3>

          <p style={{
            fontSize: "11px",
            color: "#94A3B8",
            marginTop: "5px"
          }}>
            Daily deployment activity · Last 7 days
          </p>

          <div style={{ width: "100%", height: 250, marginTop: "10px" }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trendData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                />

                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 10 }}
                />

                <YAxis
                  allowDecimals={false}
                  tick={{ fontSize: 10 }}
                />

                <Tooltip />
                <Legend />

                <Bar
                  dataKey="Successful"
                  stackId="a"
                  fill={COLORS.Successful}
                  radius={[0, 0, 0, 0]}
                />

                <Bar
                  dataKey="Failed"
                  stackId="a"
                  fill={COLORS.Failed}
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Environment breakdown */}
        <div style={cardStyle}>
          <h3 style={chartTitleStyle}>
            Environment breakdown
          </h3>

          <p style={{
            fontSize: "11px",
            color: "#94A3B8",
            marginTop: "5px"
          }}>
            Deployments by target environment
          </p>

          <div style={{ width: "100%", height: 250, marginTop: "10px" }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={environmentData}
                margin={{ top: 10, right: 10, left: -15, bottom: 5 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                />

                <XAxis
                  dataKey="environment"
                  tick={{ fontSize: 10 }}
                />

                <YAxis
                  allowDecimals={false}
                  tick={{ fontSize: 10 }}
                />

                <Tooltip />

                <Bar
                  dataKey="deployments"
                  name="Deployments"
                  fill="#5146E5"
                  radius={[5, 5, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </section>
  );
};

export default DeploymentAnalytics;
