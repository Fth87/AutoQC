import { useEffect, useState } from "react";
import { endpoints } from "@/lib/api";
import { SectionTitle } from "@/components/dashboard/Primitives";
import { DEFECT_COLORS } from "@/lib/format";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import {
  CHART_MARGIN,
  CHART_GRID_STROKE,
  CHART_CURSOR_BAR,
  PIE_PALETTE,
  PASS_DOT,
} from "@/lib/chartConfig";

const BAR_RADIUS = [4, 4, 0, 0];
const PASS_DOMAIN = [99, 100];
const fmtPct = (v) => `${v.toFixed(2)}%`;
const fmtPctTooltip = (v) => `${Number(v).toFixed(2)}%`;

export default function Analytics() {
  const [byType, setByType] = useState([]);
  const [byLine, setByLine] = useState([]);
  const [hourly, setHourly] = useState([]);
  const [trend, setTrend] = useState([]);

  useEffect(() => {
    endpoints.byType().then(setByType);
    endpoints.byLine().then(setByLine);
    endpoints.hourly().then(setHourly);
    endpoints.trend(7).then(setTrend);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <section className="aqc-card xl:col-span-7" style={{ padding: 20 }}>
          <SectionTitle>Defect by Type</SectionTitle>
          <div style={{ width: "100%", height: 300 }}>
            <ResponsiveContainer>
              <BarChart data={byType} margin={CHART_MARGIN}>
                <CartesianGrid stroke={CHART_GRID_STROKE} vertical={false} />
                <XAxis dataKey="defect_type" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip cursor={CHART_CURSOR_BAR} />
                <Bar dataKey="count" radius={BAR_RADIUS}>
                  {byType.map((d) => (
                    <Cell key={d.defect_type} fill={DEFECT_COLORS[d.defect_type] || "#9CA3AF"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="aqc-card xl:col-span-5" style={{ padding: 20 }}>
          <SectionTitle>Distribusi per Line</SectionTitle>
          <div style={{ width: "100%", height: 300 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={byLine}
                  dataKey="count"
                  nameKey="line"
                  outerRadius={100}
                  innerRadius={50}
                  paddingAngle={2}
                  stroke="none"
                >
                  {byLine.map((d, idx) => (
                    <Cell key={d.line} fill={PIE_PALETTE[idx % PIE_PALETTE.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="mt-3 space-y-1.5">
            {byLine.map((d, idx) => (
              <li
                key={d.line}
                className="flex items-center justify-between"
                style={{ fontSize: 12 }}
              >
                <span className="flex items-center gap-2">
                  <span
                    className="aqc-status-dot"
                    style={{ background: PIE_PALETTE[idx % PIE_PALETTE.length] }}
                  />
                  <span style={{ color: "#5C6B7A" }}>{d.line}</span>
                </span>
                <span style={{ fontWeight: 600 }}>{d.count}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <section className="aqc-card xl:col-span-7" style={{ padding: 20 }}>
          <SectionTitle>Pola NG per Jam</SectionTitle>
          <div style={{ width: "100%", height: 260 }}>
            <ResponsiveContainer>
              <BarChart data={hourly} margin={CHART_MARGIN}>
                <CartesianGrid stroke={CHART_GRID_STROKE} vertical={false} />
                <XAxis dataKey="hour" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip cursor={CHART_CURSOR_BAR} />
                <Bar dataKey="count" fill="#1565C0" radius={BAR_RADIUS} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="aqc-card xl:col-span-5" style={{ padding: 20 }}>
          <SectionTitle>Trend Pass Rate (7 hari)</SectionTitle>
          <div style={{ width: "100%", height: 260 }}>
            <ResponsiveContainer>
              <LineChart data={trend} margin={CHART_MARGIN}>
                <CartesianGrid stroke={CHART_GRID_STROKE} vertical={false} />
                <XAxis dataKey="label" tickLine={false} axisLine={false} />
                <YAxis
                  domain={PASS_DOMAIN}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={fmtPct}
                  width={72}
                />
                <Tooltip formatter={fmtPctTooltip} />
                <Line type="monotone" dataKey="pass_rate" stroke="#16A34A" strokeWidth={2} dot={PASS_DOT} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>
    </div>
  );
}
