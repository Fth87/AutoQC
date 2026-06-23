/**
 * Recharts configuration constants.
 * Extracted to module scope so React doesn't create fresh objects/arrays
 * on every render — preventing child component re-renders.
 */
export const CHART_MARGIN = { top: 8, right: 12, left: 0, bottom: 0 };
export const CHART_GRID_STROKE = "#F1F5F9";
export const CHART_CURSOR_BAR = { fill: "#F0F7FF" };
export const CHART_CURSOR_LINE = { stroke: "#E5E7EB" };
export const PIE_PALETTE = ["#1565C0", "#3B82F6", "#22C55E", "#F59E0B", "#9CA3AF"];

export const PASS_DOT = { r: 3, fill: "#16A34A", strokeWidth: 0 };
export const NG_DOT = { r: 3, fill: "#EF4444", strokeWidth: 0 };
export const ACTIVE_DOT = { r: 5 };
