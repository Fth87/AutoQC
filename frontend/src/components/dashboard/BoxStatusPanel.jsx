import { useState } from "react";
import { Link } from "react-router-dom";
import { StatusDot, SectionTitle } from "@/components/dashboard/Primitives";
import Pagination from "@/components/dashboard/Pagination";
import { fmtPercent } from "@/lib/format";
import { DASH } from "@/constants/testIds/autoqc";

const STATUS_LEGEND = [
  { key: "running", label: "Running", color: "#16A34A" },
  { key: "learning", label: "Learning", color: "#D97706" },
  { key: "offline", label: "Offline/Error", color: "#DC2626" },
];

function SummaryStat({ label, value, color = "#1A1A2E", dot = false }) {
  return (
    <div className="flex items-center gap-2">
      {dot && <span className="aqc-status-dot" style={{ background: color }} />}
      <span style={{ fontSize: 12, color: "#5C6B7A" }}>{label}:</span>
      <span
        style={{
          fontSize: 14,
          fontWeight: 600,
          color: dot ? color : "#1A1A2E",
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {value == null ? "—" : value}
      </span>
    </div>
  );
}

export default function BoxStatusPanel({ boxes, summary }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  const totalPages = Math.ceil(boxes.length / itemsPerPage);
  const paginatedBoxes = boxes.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <section className="aqc-card xl:col-span-7" style={{ padding: 20 }}>
      <SectionTitle
        action={
          <Link to="/box-status" className="aqc-link" data-testid={DASH.seeAllBoxes}>
            Lihat semua box →
          </Link>
        }
      >
        Box Status
      </SectionTitle>

      <div className="flex items-center gap-6 mb-4 flex-wrap">
        <SummaryStat label="Total Box" value={summary?.total} />
        {STATUS_LEGEND.map((s) => (
          <SummaryStat
            key={s.key}
            label={s.label}
            value={summary?.[s.key]}
            color={s.color}
            dot
          />
        ))}
      </div>

      <div className="overflow-x-auto">
        <table className="aqc-table w-full" data-testid={DASH.boxStatusTable}>
          <thead>
            <tr>
              <th>Box ID</th>
              <th>Line</th>
              <th>Produk</th>
              <th>Status</th>
              <th style={{ textAlign: "right" }}>Pass Rate</th>
              <th style={{ textAlign: "right" }}>NG (Today)</th>
            </tr>
          </thead>
          <tbody>
            {paginatedBoxes.map((b) => (
              <tr key={b.id} className="aqc-row-hover" data-testid={DASH.boxStatusRow(b.id)}>
                <td style={{ fontWeight: 500 }}>{b.id}</td>
                <td style={{ color: "#5C6B7A" }}>{b.line}</td>
                <td>{b.product}</td>
                <td><StatusDot status={b.status} withLabel /></td>
                <td
                  style={{
                    textAlign: "right",
                    fontVariantNumeric: "tabular-nums",
                    color: b.pass_rate ? "#16A34A" : "#9CA3AF",
                    fontWeight: 500,
                  }}
                >
                  {b.pass_rate ? fmtPercent(b.pass_rate) : "—"}
                </td>
                <td
                  style={{
                    textAlign: "right",
                    fontVariantNumeric: "tabular-nums",
                    fontWeight: 500,
                  }}
                >
                  {b.ng_today != null ? b.ng_today : "—"}
                </td>
              </tr>
            ))}
            {boxes.length === 0 && (
              <tr>
                <td colSpan={6} style={{ textAlign: "center", color: "#9CA3AF" }}>
                  Memuat data...
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={boxes.length}
        itemsPerPage={itemsPerPage}
        onPageChange={setCurrentPage}
        onItemsPerPageChange={setItemsPerPage}
        itemsPerPageOptions={[5, 10, 15, 25]}
        label="box"
      />
    </section>
  );
}
