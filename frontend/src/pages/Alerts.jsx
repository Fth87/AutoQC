import { useEffect, useState } from "react";
import { endpoints } from "@/lib/api";
import { SectionTitle } from "@/components/dashboard/Primitives";
import { fmtDateTime } from "@/lib/format";
import { ALERTS } from "@/constants/testIds/autoqc";
import { AlertOctagon, AlertTriangle, Info, Check } from "lucide-react";

const SEVERITY_META = {
  critical: { color: "#DC2626", bg: "#FEE2E2", label: "CRITICAL", Icon: AlertOctagon },
  warning: { color: "#D97706", bg: "#FEF3C7", label: "WARNING", Icon: AlertTriangle },
  info: { color: "#1565C0", bg: "#E3F2FD", label: "INFO", Icon: Info },
};

export default function Alerts() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    endpoints.alerts().then(setItems);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function markRead(id) {
    await endpoints.markAlertRead(id);
    setItems((prev) => prev.map((a) => (a.id === id ? { ...a, read: true } : a)));
  }

  const filtered = items.filter((a) =>
    filter === "all" ? true : filter === "unread" ? !a.read : a.severity === filter
  );

  const unread = items.filter((a) => !a.read).length;

  return (
    <div className="space-y-5">
      <div className="aqc-card" style={{ padding: 20 }}>
        <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
          <div className="flex items-center gap-4">
            <SectionTitle>Pusat Notifikasi</SectionTitle>
            <span style={{ fontSize: 12, color: "#5C6B7A" }}>
              {unread} belum dibaca · {items.length} total
            </span>
          </div>
          <div className="flex items-center gap-2">
            {[
              { v: "all", l: "Semua" },
              { v: "unread", l: "Belum Dibaca" },
              { v: "critical", l: "Critical" },
              { v: "warning", l: "Warning" },
              { v: "info", l: "Info" },
            ].map((o) => (
              <button
                key={o.v}
                onClick={() => setFilter(o.v)}
                className={filter === o.v ? "aqc-btn-primary" : "aqc-btn-ghost"}
                data-testid={`alerts-filter-${o.v}`}
              >
                {o.l}
              </button>
            ))}
          </div>
        </div>

        <ul className="space-y-3" data-testid={ALERTS.list}>
          {filtered.map((a) => {
            const meta = SEVERITY_META[a.severity] || SEVERITY_META.info;
            const { Icon } = meta;
            return (
              <li
                key={a.id}
                data-testid={ALERTS.item(a.id)}
                className="flex items-start gap-3 p-4 rounded-md"
                style={{
                  border: "1px solid #E5E7EB",
                  background: a.read ? "#fff" : "#FAFCFF",
                }}
              >
                <div
                  className="flex items-center justify-center rounded-full flex-shrink-0"
                  style={{ width: 32, height: 32, background: meta.bg, color: meta.color }}
                >
                  <Icon size={16} strokeWidth={1.75} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span style={{ fontSize: 14, fontWeight: 600, color: "#1A1A2E" }}>{a.title}</span>
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 600,
                        padding: "1px 6px",
                        borderRadius: 4,
                        background: meta.bg,
                        color: meta.color,
                        letterSpacing: "0.04em",
                      }}
                    >
                      {meta.label}
                    </span>
                    {!a.read && (
                      <span style={{ fontSize: 10, color: "#1565C0", fontWeight: 600 }}>● BARU</span>
                    )}
                  </div>
                  <p style={{ fontSize: 13, color: "#5C6B7A", marginTop: 4 }}>{a.message}</p>
                  <div style={{ fontSize: 11, color: "#9CA3AF", marginTop: 6 }}>
                    {fmtDateTime(a.timestamp)}
                    {a.box_id && <> · {a.box_id}</>}
                  </div>
                </div>
                {!a.read && (
                  <button
                    onClick={() => markRead(a.id)}
                    className="aqc-btn-ghost inline-flex items-center gap-1.5"
                    data-testid={`alert-mark-read-${a.id}`}
                  >
                    <Check size={14} /> Tandai dibaca
                  </button>
                )}
              </li>
            );
          })}
          {filtered.length === 0 && (
            <li style={{ textAlign: "center", color: "#9CA3AF", padding: 24 }}>
              Tidak ada notifikasi.
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
