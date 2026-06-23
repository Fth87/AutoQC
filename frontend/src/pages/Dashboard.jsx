import { useEffect, useState } from "react";
import KPIRow from "@/components/dashboard/KPIRow";
import BoxStatusPanel from "@/components/dashboard/BoxStatusPanel";
import TopDefectPanel from "@/components/dashboard/TopDefectPanel";
import TrendPanel from "@/components/dashboard/TrendPanel";
import RecentDefectPanel from "@/components/dashboard/RecentDefectPanel";
import { endpoints } from "@/lib/api";

const TOP_BOX_LIMIT = 5;
const TREND_DAYS = 7;
const RECENT_LIMIT = 3;

export default function Dashboard() {
  const [kpi, setKpi] = useState(null);
  const [boxes, setBoxes] = useState([]);
  const [boxSummary, setBoxSummary] = useState(null);
  const [top, setTop] = useState(null);
  const [trend, setTrend] = useState([]);
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    endpoints.kpi().then(setKpi).catch(() => {});
    endpoints.boxes().then((b) => setBoxes(b.slice(0, TOP_BOX_LIMIT))).catch(() => {});
    endpoints.boxesSummary().then(setBoxSummary).catch(() => {});
    endpoints.topDefects().then(setTop).catch(() => {});
    endpoints.trend(TREND_DAYS).then(setTrend).catch(() => {});
    endpoints.recentDefects(RECENT_LIMIT).then(setRecent).catch(() => {});
  }, []);

  return (
    <div className="space-y-5">
      <KPIRow kpi={kpi} />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <BoxStatusPanel boxes={boxes} summary={boxSummary} />
        <TopDefectPanel top={top} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <TrendPanel trend={trend} />
        <RecentDefectPanel defects={recent} />
      </div>
    </div>
  );
}
