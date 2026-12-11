
import {
  Bell,
  Search,
  UserCircle,
  ChevronDown
} from "lucide-react";

import Sidebar from "../components/Sidebar";

const MainLayout = ({ children }) => {
  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        width: "100%",
        background: "#F7F8FA",
        color: "#172033",
        fontFamily: "'DM Sans', sans-serif"
      }}
    >
      {/* Sidebar */}
      <Sidebar />

      {/* Main Workspace */}
      <div
        style={{
          flex: 1,
          minWidth: 0,
          display: "flex",
          flexDirection: "column"
        }}
      >
        {/* Top Header */}
        <header
          style={{
            minHeight: "76px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 32px",
            background: "#FFFFFF",
            borderBottom: "1px solid #E6EAF0",
            gap: "20px"
          }}
        >
          {/* Workspace Information */}
          <div>
            <h2
              style={{
                fontSize: "15px",
                fontWeight: "700",
                color: "#172033",
                letterSpacing: "-0.2px"
              }}
            >
              Engineering Workspace
            </h2>

            <p
              style={{
                fontSize: "11px",
                color: "#94A3B8",
                marginTop: "5px"
              }}
            >
              Deployment operations and monitoring
            </p>
          </div>

          {/* Header Actions */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "18px"
            }}
          >
            {/* Search */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "9px",
                background: "#F7F8FA",
                border: "1px solid #E6EAF0",
                padding: "10px 13px",
                borderRadius: "7px",
                color: "#94A3B8",
                minWidth: "175px"
              }}
            >
              <Search size={16} />

              <span style={{ fontSize: "12px" }}>
                Search workspace
              </span>

              <span
                style={{
                  marginLeft: "auto",
                  fontSize: "10px",
                  color: "#94A3B8",
                  border: "1px solid #E2E8F0",
                  borderRadius: "4px",
                  padding: "2px 5px"
                }}
              >
                /
              </span>
            </div>

            {/* Notifications */}
            <button
              aria-label="Notifications"
              style={{
                position: "relative",
                border: "none",
                background: "transparent",
                color: "#64748B",
                padding: "6px"
              }}
            >
              <Bell size={19} strokeWidth={1.8} />

              <span
                style={{
                  position: "absolute",
                  top: "4px",
                  right: "4px",
                  width: "7px",
                  height: "7px",
                  background: "#E05A5A",
                  borderRadius: "50%",
                  border: "1px solid white"
                }}
              />
            </button>

            {/* Profile */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                paddingLeft: "15px",
                borderLeft: "1px solid #E6EAF0"
              }}
            >
              <UserCircle size={25} color="#5146E5" strokeWidth={1.7} />

              <div style={{ display: "flex", flexDirection: "column" }}>
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: "700",
                    color: "#172033"
                  }}
                >
                  Workspace Admin
                </span>

                <span
                  style={{
                    fontSize: "10px",
                    color: "#94A3B8",
                    marginTop: "2px"
                  }}
                >
                  Administrator
                </span>
              </div>

              <ChevronDown size={14} color="#94A3B8" />
            </div>
          </div>
        </header>

        {/* Main Page Content */}
        <main
          style={{
            flex: 1,
            padding: "30px 34px",
            overflowY: "auto",
            background: "#F7F8FA"
          }}
        >
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
