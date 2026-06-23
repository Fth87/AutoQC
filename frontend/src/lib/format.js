export const fmtInt = (n) =>
  typeof n === "number" ? n.toLocaleString("id-ID") : "—";

export const fmtPercent = (n, digits = 2) =>
  typeof n === "number" ? `${n.toFixed(digits)}%` : "—";

export const fmtDelta = (n, suffix = "%") => {
  if (typeof n !== "number") return "—";
  const sign = n > 0 ? "↑" : n < 0 ? "↓" : "→";
  return `${sign} ${Math.abs(n).toFixed(2)}${suffix} dari kemarin`;
};

export const fmtTime = (iso) => {
  if (!iso) return "—";
  const d = new Date(iso);
  const hh = String(d.getUTCHours()).padStart(2, "0");
  const mm = String(d.getUTCMinutes()).padStart(2, "0");
  const ss = String(d.getUTCSeconds()).padStart(2, "0");
  return `${hh}:${mm}:${ss}`;
};

export const fmtDate = (iso) => {
  if (!iso) return "—";
  const d = new Date(iso);
  return d.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export const fmtDateTime = (iso) => {
  if (!iso) return "—";
  return `${fmtDate(iso)} • ${fmtTime(iso)}`;
};

export const STATUS_LABEL = {
  running: "Running",
  learning: "Learning",
  offline: "Offline",
};

export const STATUS_COLOR = {
  running: "#16A34A",
  learning: "#D97706",
  offline: "#DC2626",
};

export const DEFECT_COLORS = {
  "Missing Bolt": "#EF4444",
  Scratch: "#3B82F6",
  Misalignment: "#22C55E",
  "Wrong Assembly": "#F59E0B",
  Others: "#9CA3AF",
};
