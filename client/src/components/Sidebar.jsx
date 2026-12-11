
import {
  Activity,
  LayoutDashboard,
  Rocket,
  AlertTriangle,
  History,
  Settings,
  ShieldCheck,
  ChevronRight,
  Circle,
  Layers3
} from "lucide-react";

import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const navigation = [
    {
      section: "WORKSPACE",
      items: [
        { name: "Overview", icon: LayoutDashboard, path: "/" },
        { name: "Releases", icon: Rocket, path: "/releases" },
        { name: "Deployments", icon: Layers3, path: "/deployments" },
        { name: "Incidents", icon: AlertTriangle, path: "/incidents" },
        { name: "Activity", icon: History }
      ]
    },
    {
      section: "PREFERENCES",
      items: [
        { name: "Settings", icon: Settings }
      ]
    }
  ];

  return (
    <aside
      style={{
        width: "250px",
        minWidth: "250px",
        minHeight: "100vh",
        background: "#FFFFFF",
        borderRight: "1px solid #E6EAF0",
        display: "flex",
        flexDirection: "column",
        padding: "26px 16px"
      }}
    >
      {/* Brand */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "0 10px",
        marginBottom: "48px"
      }}>
        <div style={{
          width: "42px",
          height: "42px",
          background: "#5146E5",
          borderRadius: "12px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#FFFFFF"
        }}>
          <Activity size={23} strokeWidth={2.2} />
        </div>

        <div>
          <h2 style={{
            fontSize: "19px",
            fontWeight: "800",
            letterSpacing: "-0.6px",
            color: "#172033"
          }}>
            DeployPulse
          </h2>

          <p style={{
            fontSize: "11px",
            color: "#64748B",
            marginTop: "2px"
          }}>
            Deployment Intelligence
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div style={{ flex: 1 }}>
        {navigation.map((group) => (
          <div key={group.section} style={{ marginBottom: "30px" }}>
            <p style={{
              fontSize: "10px",
              fontWeight: "700",
              letterSpacing: "1.2px",
              color: "#94A3B8",
              padding: "0 12px",
              marginBottom: "12px"
            }}>
              {group.section}
            </p>

            {group.items.map((item) => {
              const Icon = item.icon;

              const linkStyle = ({ isActive }) => ({
                width: "100%",
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "12px",
                marginBottom: "5px",
                border: "none",
                borderRadius: "8px",
                background: isActive ? "#F0EEFF" : "transparent",
                color: isActive ? "#5146E5" : "#64748B",
                fontSize: "13px",
                fontWeight: isActive ? "700" : "500",
                textAlign: "left",
                textDecoration: "none"
              });

              if (item.path) {
                return (
                  <NavLink
                    key={item.name}
                    to={item.path}
                    end={item.path === "/"}
                    style={linkStyle}
                  >
                    <Icon size={18} strokeWidth={2} />
                    <span style={{ flex: 1 }}>{item.name}</span>
                    <ChevronRight size={15} />
                  </NavLink>
                );
              }

              return (
                <button
                  key={item.name}
                  type="button"
                  disabled
                  title={`${item.name} page is coming soon`}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: "12px",
                    marginBottom: "5px",
                    border: "none",
                    borderRadius: "8px",
                    background: "transparent",
                    color: "#94A3B8",
                    fontSize: "13px",
                    textAlign: "left",
                    opacity: 0.75,
                    cursor: "not-allowed"
                  }}
                >
                  <Icon size={18} />
                  <span style={{ flex: 1 }}>{item.name}</span>
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* System Status */}
      <div style={{
        background: "#F8FAFC",
        border: "1px solid #E6EAF0",
        borderRadius: "10px",
        padding: "15px",
        marginBottom: "20px"
      }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "8px"
        }}>
          <ShieldCheck size={17} color="#16845B" />

          <span style={{
            fontSize: "12px",
            fontWeight: "700",
            color: "#172033"
          }}>
            System Status
          </span>
        </div>

        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "7px",
          marginTop: "12px"
        }}>
          <Circle size={8} fill="#16845B" color="#16845B" />

          <span style={{
            fontSize: "11px",
            color: "#16845B",
            fontWeight: "600"
          }}>
            Monitoring Active
          </span>
        </div>
      </div>

      {/* Footer */}
      <div style={{
        borderTop: "1px solid #E6EAF0",
        padding: "18px 8px 0",
        color: "#94A3B8",
        fontSize: "11px"
      }}>
        DeployPulse · v1.0.0
      </div>
    </aside>
  );
};

export default Sidebar;
