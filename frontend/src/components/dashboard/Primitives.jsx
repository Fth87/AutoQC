import { STATUS_COLOR, STATUS_LABEL } from "@/lib/format";

export function StatusDot({ status, withLabel = false, size = 8 }) {
  const color = STATUS_COLOR[status] || "#9CA3AF";
  return (
    <span className="inline-flex items-center gap-2">
      <span
        className="aqc-status-dot"
        style={{ background: color, width: size, height: size }}
        aria-label={STATUS_LABEL[status] || status}
      />
      {withLabel && (
        <span style={{ fontSize: 13, color: "#1A1A2E", fontWeight: 500 }}>
          {STATUS_LABEL[status] || status}
        </span>
      )}
    </span>
  );
}

export function NGBadge({ children = "NG" }) {
  return <span className="aqc-ng-badge">{children}</span>;
}

export function SectionTitle({ children, action }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <h2 className="aqc-section-title">{children}</h2>
      {action}
    </div>
  );
}

export function MetaLabel({ children }) {
  return <span className="aqc-meta-label">{children}</span>;
}
