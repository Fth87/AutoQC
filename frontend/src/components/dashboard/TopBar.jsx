import { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { Bell, Calendar, ChevronDown } from "lucide-react";
import { endpoints } from "@/lib/api";
import { TOPBAR } from "@/constants/testIds/autoqc";

const TITLES = {
  "/dashboard": "Dashboard",
  "/box-status": "Box Status",
  "/defect-history": "Defect History",
  "/analytics": "Analytics",
  "/traceability": "Traceability",
  "/reports": "Reports",
  "/alerts": "Alerts",
  "/settings": "Settings",
};

export default function TopBar() {
  const { pathname } = useLocation();
  const [unread, setUnread] = useState(0);
  const [lines, setLines] = useState([]);
  const [selectedLine, setSelectedLine] = useState("Semua Line");
  const [date, setDate] = useState("18 Juni 2026");

  useEffect(() => {
    endpoints.unreadAlerts().then((d) => setUnread(d.count)).catch(() => {});
    endpoints.lines().then(setLines).catch(() => setLines([]));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const title = TITLES[pathname] || "Dashboard";

  return (
    <header
      className="sticky top-0 z-20 flex items-center justify-between px-6"
      style={{
        height: 52,
        background: "#FFFFFF",
        borderBottom: "1px solid #E5E7EB",
      }}
      data-testid="app-topbar"
    >
      <h1
        data-testid={TOPBAR.pageTitle}
        style={{
          fontSize: 20,
          fontWeight: 600,
          color: "#1A1A2E",
          letterSpacing: "-0.01em",
        }}
      >
        {title}
      </h1>

      <div className="flex items-center gap-3">
        {/* Date picker */}
        <div className="relative">
          <select
            data-testid={TOPBAR.datePicker}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="aqc-input appearance-none pr-9 pl-9 cursor-pointer"
            style={{ height: 34, minWidth: 170 }}
          >
            {["18 Juni 2026", "17 Juni 2026", "16 Juni 2026", "15 Juni 2026"].map(
              (d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              )
            )}
          </select>
          <Calendar
            size={14}
            className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2"
            color="#5C6B7A"
          />
          <ChevronDown
            size={14}
            className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2"
            color="#5C6B7A"
          />
        </div>

        {/* Line filter */}
        <div className="relative">
          <select
            data-testid={TOPBAR.lineFilter}
            value={selectedLine}
            onChange={(e) => setSelectedLine(e.target.value)}
            className="aqc-input appearance-none pr-9 cursor-pointer"
            style={{ height: 34, minWidth: 160 }}
          >
            <option value="Semua Line">Semua Line</option>
            {lines.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
          <ChevronDown
            size={14}
            className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2"
            color="#5C6B7A"
          />
        </div>

        {/* Notification bell */}
        <Link
          to="/alerts"
          data-testid={TOPBAR.notificationBell}
          className="relative flex items-center justify-center rounded-md"
          style={{
            width: 34,
            height: 34,
            border: "1px solid #E5E7EB",
            background: "#FFFFFF",
            transition: "background 150ms ease",
          }}
          aria-label="Notifications"
        >
          <Bell size={16} color="#1A1A2E" strokeWidth={1.75} />
          {unread > 0 && (
            <span
              data-testid={TOPBAR.notificationBadge}
              style={{
                position: "absolute",
                top: -4,
                right: -4,
                background: "#DC2626",
                color: "#fff",
                fontSize: 10,
                fontWeight: 600,
                minWidth: 16,
                height: 16,
                padding: "0 4px",
                borderRadius: 8,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                border: "2px solid #fff",
              }}
            >
              {unread}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
