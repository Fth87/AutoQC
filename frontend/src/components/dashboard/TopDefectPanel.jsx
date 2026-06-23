import { Link } from "react-router-dom";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { SectionTitle } from "@/components/dashboard/Primitives";
import { fmtInt, DEFECT_COLORS } from "@/lib/format";
import { DASH } from "@/constants/testIds/autoqc";

export default function TopDefectPanel({ top }) {
  const items = top?.items || [];

  return (
    <section className="aqc-card xl:col-span-5" style={{ padding: 20 }}>
      <SectionTitle
        action={
          <Link
            to="/defect-history"
            className="aqc-link"
            data-testid={DASH.seeAllTopDefect}
          >
            Lihat semua →
          </Link>
        }
      >
        Top Defect (Today)
      </SectionTitle>

      <div
        className="grid gap-4 items-center"
        style={{ gridTemplateColumns: "180px 1fr" }}
        data-testid={DASH.topDefectChart}
      >
        <div style={{ position: "relative", width: 180, height: 180 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={items}
                dataKey="count"
                nameKey="defect_type"
                innerRadius={56}
                outerRadius={82}
                paddingAngle={2}
                stroke="none"
              >
                {items.map((entry) => (
                  <Cell
                    key={entry.defect_type}
                    fill={DEFECT_COLORS[entry.defect_type] || "#9CA3AF"}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span
              style={{
                fontSize: 11,
                color: "#9CA3AF",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              Total NG
            </span>
            <span style={{ fontSize: 24, fontWeight: 700, color: "#1A1A2E", lineHeight: 1.1 }}>
              {fmtInt(top?.total)}
            </span>
          </div>
        </div>

        <ul className="space-y-2">
          {items.map((it) => (
            <li
              key={it.defect_type}
              className="flex items-center justify-between gap-3"
              data-testid={DASH.topDefectLegendItem(it.defect_type)}
            >
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="aqc-status-dot"
                  style={{ background: DEFECT_COLORS[it.defect_type] || "#9CA3AF" }}
                />
                <span style={{ fontSize: 13, color: "#1A1A2E", fontWeight: 500 }}>
                  {it.defect_type}
                </span>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <span
                  style={{
                    fontSize: 12,
                    color: "#5C6B7A",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {it.percent}%
                </span>
                <span
                  style={{
                    fontSize: 13,
                    color: "#1A1A2E",
                    fontWeight: 600,
                    minWidth: 32,
                    textAlign: "right",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {it.count}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
