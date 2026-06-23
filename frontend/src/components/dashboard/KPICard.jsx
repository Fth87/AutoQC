import { fmtInt, fmtPercent } from "@/lib/format";
import { ArrowUp, ArrowDown, ArrowRight } from "lucide-react";

/**
 * KPI metric card — horizontal row.
 * @param {object} props
 *   icon: React node
 *   iconBg: string
 *   iconColor: string
 *   label: string
 *   value: number
 *   isPercent: boolean
 *   delta: number (signed)
 *   invertDelta: bool (true when negative is good, like NG/Rework)
 *   testId
 */
export default function KPICard({
  icon,
  iconBg = "#E3F2FD",
  iconColor = "#1565C0",
  label,
  value,
  isPercent = false,
  delta,
  invertDelta = false,
  testId,
  valueColor = "#1A1A2E",
}) {
  // Improvement when (delta > 0 && !invert) OR (delta < 0 && invert)
  const isImprovement =
    delta == null
      ? null
      : (delta > 0 && !invertDelta) || (delta < 0 && invertDelta);
  const deltaColor =
    isImprovement === null
      ? "#5C6B7A"
      : isImprovement
        ? "#16A34A"
        : "#DC2626";

  const DeltaIcon =
    delta == null
      ? ArrowRight
      : delta > 0
        ? ArrowUp
        : delta < 0
          ? ArrowDown
          : ArrowRight;

  return (
    <div
      className="aqc-card flex flex-col gap-3"
      style={{ padding: 20, minHeight: 132 }}
      data-testid={testId}
    >
      <div className="flex items-center gap-3">
        <div
          className="flex items-center justify-center rounded-full"
          style={{ width: 36, height: 36, background: iconBg, color: iconColor }}
        >
          {icon}
        </div>
        <span className="aqc-meta-label">{label}</span>
      </div>
      <div
        style={{
          fontSize: 30,
          fontWeight: 700,
          color: valueColor,
          letterSpacing: "-0.02em",
          lineHeight: 1,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {isPercent ? fmtPercent(value, 2) : fmtInt(value)}
        {!isPercent && (
          <span
            style={{
              fontSize: 13,
              color: "#9CA3AF",
              marginLeft: 6,
              fontWeight: 500,
            }}
          >
            pcs
          </span>
        )}
      </div>
      <div className="flex items-center gap-1.5">
        <DeltaIcon size={14} color={deltaColor} strokeWidth={2.25} />
        <span
          style={{
            fontSize: 12,
            color: deltaColor,
            fontWeight: 500,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {delta == null
            ? "—"
            : `${Math.abs(delta).toFixed(2)}% dari kemarin`}
        </span>
      </div>
    </div>
  );
}
