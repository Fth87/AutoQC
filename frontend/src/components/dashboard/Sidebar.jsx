import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Box,
  ClipboardList,
  BarChart3,
  Link2,
  FileText,
  Bell,
  Settings as SettingsIcon,
  LifeBuoy,
} from "lucide-react";
import { NAV } from "@/constants/testIds/autoqc";

const items = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard, tid: NAV.dashboard },
  { to: "/box-status", label: "Box Status", icon: Box, tid: NAV.boxStatus },
  { to: "/defect-history", label: "Defect History", icon: ClipboardList, tid: NAV.defectHistory },
  { to: "/analytics", label: "Analytics", icon: BarChart3, tid: NAV.analytics },
  { to: "/traceability", label: "Traceability", icon: Link2, tid: NAV.traceability },
  { to: "/reports", label: "Reports", icon: FileText, tid: NAV.reports },
  { to: "/alerts", label: "Alerts", icon: Bell, tid: NAV.alerts },
  { to: "/settings", label: "Settings", icon: SettingsIcon, tid: NAV.settings },
];

export default function Sidebar() {
  return (
    <aside
      className="fixed left-0 top-0 h-screen flex flex-col z-30"
      style={{
        width: 188,
        background: "#FFFFFF",
        borderRight: "1px solid #E5E7EB",
      }}
      data-testid="app-sidebar"
    >
      {/* Brand */}
      <div className="px-5 py-5" style={{ borderBottom: "1px solid #E5E7EB" }}>
        <div
          style={{
            fontFamily: "IBM Plex Sans, sans-serif",
            fontWeight: 700,
            fontSize: 20,
            letterSpacing: "-0.5px",
            color: "#1A1A2E",
            lineHeight: 1,
          }}
        >
          <span style={{ color: "#1565C0" }}>Auto</span>QC
        </div>
        <div
          style={{
            fontSize: 10,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#9CA3AF",
            marginTop: 4,
            fontWeight: 500,
          }}
        >
          Central Monitoring
        </div>
      </div>

      <nav className="flex-1 py-3 overflow-y-auto">
        {items.map(({ to, label, icon: Icon, tid }) => (
          <NavLink
            key={to}
            to={to}
            data-testid={tid}
            className={({ isActive }) =>
              `relative flex items-center gap-3 px-5 py-2.5 mx-2 rounded-md transition-colors duration-150 ${
                isActive
                  ? "font-semibold"
                  : "hover:bg-[#F8F9FA]"
              }`
            }
            style={({ isActive }) => ({
              fontSize: 13,
              fontWeight: isActive ? 600 : 500,
              color: isActive ? "#1565C0" : "#1A1A2E",
              background: isActive ? "#E3F2FD" : "transparent",
            })}
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span
                    style={{
                      position: "absolute",
                      left: -8,
                      top: 6,
                      bottom: 6,
                      width: 3,
                      background: "#1565C0",
                      borderRadius: 2,
                    }}
                  />
                )}
                <Icon size={16} strokeWidth={1.75} />
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Support card */}
      <div className="px-3 pb-4">
        <div
          className="rounded-md p-3"
          style={{ background: "#F8F9FA", border: "1px solid #E5E7EB" }}
        >
          <div className="flex items-center gap-2">
            <LifeBuoy size={14} strokeWidth={1.75} color="#1565C0" />
            <span style={{ fontSize: 12, fontWeight: 600, color: "#1A1A2E" }}>
              Butuh bantuan?
            </span>
          </div>
          <p
            style={{
              fontSize: 11,
              color: "#5C6B7A",
              marginTop: 6,
              lineHeight: 1.4,
            }}
          >
            Hubungi tim support kami untuk pertanyaan teknis.
          </p>
          <a
            href="mailto:support@autoqc.local"
            className="aqc-link"
            style={{ fontSize: 12, display: "inline-block", marginTop: 6 }}
            data-testid="sidebar-contact-support"
          >
            Hubungi kami →
          </a>
        </div>
      </div>
    </aside>
  );
}
