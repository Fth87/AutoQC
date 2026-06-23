import { Link } from "react-router-dom";
import { ImageIcon } from "lucide-react";
import { SectionTitle, NGBadge } from "@/components/dashboard/Primitives";
import { fmtTime } from "@/lib/format";
import { DASH } from "@/constants/testIds/autoqc";

function DefectRow({ defect, idx }) {
  return (
    <li
      className="flex items-center gap-3 p-2 rounded-md aqc-row-hover"
      data-testid={DASH.recentDefectItem(idx)}
    >
      <div
        className="flex items-center justify-center flex-shrink-0"
        style={{
          width: 48,
          height: 48,
          background: "#F1F5F9",
          borderRadius: 6,
          color: "#9CA3AF",
        }}
      >
        <ImageIcon size={20} strokeWidth={1.5} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3">
          <span
            className="aqc-mono"
            style={{
              fontSize: 12,
              color: "#5C6B7A",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {fmtTime(defect.timestamp)}
          </span>
          <span style={{ fontSize: 12, color: "#9CA3AF" }}>{defect.box_id}</span>
        </div>
        <div className="mt-0.5 flex items-baseline gap-2">
          <span style={{ fontSize: 13, fontWeight: 600, color: "#1A1A2E" }}>
            {defect.defect_type}
          </span>
          <span style={{ fontSize: 12, color: "#5C6B7A" }}>· {defect.location}</span>
        </div>
      </div>
      <NGBadge />
    </li>
  );
}

export default function RecentDefectPanel({ defects }) {
  return (
    <section className="aqc-card xl:col-span-5" style={{ padding: 20 }}>
      <SectionTitle
        action={
          <Link
            to="/defect-history"
            className="aqc-link"
            data-testid={DASH.seeAllDefects}
          >
            Lihat semua defect →
          </Link>
        }
      >
        Recent Defect
      </SectionTitle>

      <ul className="space-y-3" data-testid={DASH.recentDefectList}>
        {defects.map((d, idx) => (
          <DefectRow key={d.id} defect={d} idx={idx} />
        ))}
        {defects.length === 0 && (
          <li style={{ color: "#9CA3AF", fontSize: 13, textAlign: "center" }}>Memuat...</li>
        )}
      </ul>
    </section>
  );
}
