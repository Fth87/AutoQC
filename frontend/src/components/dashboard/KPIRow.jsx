import {
  Boxes,
  CheckCircle2,
  XCircle,
  RefreshCw,
  TrendingUp,
} from "lucide-react";
import KPICard from "@/components/dashboard/KPICard";
import { KPI } from "@/constants/testIds/autoqc";

export default function KPIRow({ kpi }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
      <KPICard
        testId={KPI.totalInspection}
        icon={<Boxes size={18} strokeWidth={1.75} />}
        iconBg="#E3F2FD"
        iconColor="#1565C0"
        label="Total Inspection"
        value={kpi?.total_inspection}
        delta={kpi?.total_inspection_delta}
      />
      <KPICard
        testId={KPI.passRate}
        icon={<CheckCircle2 size={18} strokeWidth={1.75} />}
        iconBg="#DCFCE7"
        iconColor="#16A34A"
        label="Pass Rate"
        value={kpi?.pass_rate}
        isPercent
        delta={kpi?.pass_rate_delta}
        valueColor="#16A34A"
      />
      <KPICard
        testId={KPI.ngRate}
        icon={<XCircle size={18} strokeWidth={1.75} />}
        iconBg="#FEE2E2"
        iconColor="#DC2626"
        label="NG Rate"
        value={kpi?.ng_rate}
        isPercent
        delta={kpi?.ng_rate_delta}
        invertDelta
        valueColor="#DC2626"
      />
      <KPICard
        testId={KPI.reworkRate}
        icon={<RefreshCw size={18} strokeWidth={1.75} />}
        iconBg="#FEF3C7"
        iconColor="#D97706"
        label="Rework Rate"
        value={kpi?.rework_rate}
        isPercent
        delta={kpi?.rework_rate_delta}
        invertDelta
      />
      <KPICard
        testId={KPI.firstPassYield}
        icon={<TrendingUp size={18} strokeWidth={1.75} />}
        iconBg="#E3F2FD"
        iconColor="#1565C0"
        label="First Pass Yield"
        value={kpi?.first_pass_yield}
        isPercent
        delta={kpi?.fpy_delta}
      />
    </div>
  );
}
