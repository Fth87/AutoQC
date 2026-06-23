import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { SectionTitle } from "@/components/dashboard/Primitives";
import { DASH } from "@/constants/testIds/autoqc";
import {
  CHART_MARGIN,
  CHART_GRID_STROKE,
  CHART_CURSOR_LINE,
  PASS_DOT,
  NG_DOT,
  ACTIVE_DOT,
} from "@/lib/chartConfig";

const PASS_DOMAIN = [99, 100];
const NG_DOMAIN = [0, 1];
const fmtPct = (v) => `${v.toFixed(2)}%`;
const fmtPctTooltip = (v) => `${Number(v).toFixed(2)}%`;

function LegendItem({ color, label }) {
  return (
    <span
      className="inline-flex items-center gap-1.5"
      style={{ fontSize: 12, color: "#5C6B7A" }}
    >
      <span style={{ width: 14, height: 2, background: color, borderRadius: 1 }} />
      {label}
    </span>
  );
}

export default function TrendPanel({ trend }) {
  return (
    <section className="aqc-card xl:col-span-7" style={{ padding: 20 }}>
      <SectionTitle
        action={
          <div className="flex items-center gap-4">
            <LegendItem color="#16A34A" label="Pass Rate (%)" />
            <LegendItem color="#EF4444" label="NG Rate (%)" />
          </div>
        }
      >
        Trend (7 Hari Terakhir)
      </SectionTitle>
      <div style={{ width: "100%", height: 260 }} data-testid={DASH.trendChart}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={trend} margin={CHART_MARGIN}>
            <CartesianGrid stroke={CHART_GRID_STROKE} vertical={false} />
            <XAxis dataKey="label" tickLine={false} axisLine={false} />
            <YAxis
              yAxisId="pass"
              domain={PASS_DOMAIN}
              tickFormatter={fmtPct}
              tickLine={false}
              axisLine={false}
              width={72}
            />
            <YAxis
              yAxisId="ng"
              orientation="right"
              domain={NG_DOMAIN}
              tickFormatter={fmtPct}
              tickLine={false}
              axisLine={false}
              width={50}
            />
            <Tooltip formatter={fmtPctTooltip} cursor={CHART_CURSOR_LINE} />
            <Line
              yAxisId="pass"
              type="monotone"
              dataKey="pass_rate"
              stroke="#16A34A"
              strokeWidth={2}
              dot={PASS_DOT}
              activeDot={ACTIVE_DOT}
            />
            <Line
              yAxisId="ng"
              type="monotone"
              dataKey="ng_rate"
              stroke="#EF4444"
              strokeWidth={2}
              dot={NG_DOT}
              activeDot={ACTIVE_DOT}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
