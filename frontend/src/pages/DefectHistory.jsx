import { useEffect, useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";
import { endpoints } from "@/lib/api";
import Pagination from "@/components/dashboard/Pagination";
import { fmtTime, fmtDate, DEFECT_COLORS } from "@/lib/format";
import { NGBadge } from "@/components/dashboard/Primitives";
import { DEFECT_HISTORY } from "@/constants/testIds/autoqc";

const TYPES = ["Missing Bolt", "Scratch", "Misalignment", "Wrong Assembly", "Others"];

const TYPE_OPTIONS = [
  { value: "all", label: "Semua Defect" },
  ...TYPES.map((t) => ({ value: t, label: t })),
];

const SEVERITY_STYLE = {
  critical: { background: "#FEE2E2", color: "#DC2626" },
  major: { background: "#FEF3C7", color: "#D97706" },
  minor: { background: "#F1F5F9", color: "#5C6B7A" },
};

function Dropdown({ value, onChange, options, testId }) {
  return (
    <div className="relative">
      <select
        data-testid={testId}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="aqc-input appearance-none pr-9 cursor-pointer"
        style={{ minWidth: 160 }}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      <ChevronDown
        size={14}
        className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2"
        color="#5C6B7A"
      />
    </div>
  );
}

function SeverityBadge({ severity }) {
  const style = SEVERITY_STYLE[severity] || SEVERITY_STYLE.minor;
  return (
    <span
      style={{
        padding: "2px 8px",
        borderRadius: 4,
        fontSize: 11,
        fontWeight: 600,
        textTransform: "uppercase",
        letterSpacing: "0.04em",
        ...style,
      }}
    >
      {severity}
    </span>
  );
}

function DefectRow({ d }) {
  return (
    <tr className="aqc-row-hover">
      <td
        className="aqc-mono"
        style={{ color: "#5C6B7A", fontVariantNumeric: "tabular-nums" }}
      >
        {fmtTime(d.timestamp)}
      </td>
      <td style={{ color: "#5C6B7A" }}>{fmtDate(d.timestamp)}</td>
      <td style={{ fontWeight: 500 }}>{d.box_id}</td>
      <td style={{ color: "#5C6B7A" }}>{d.line}</td>
      <td className="aqc-mono" style={{ color: "#1A1A2E" }}>{d.product_id}</td>
      <td>
        <span className="inline-flex items-center gap-2">
          <span
            className="aqc-status-dot"
            style={{ background: DEFECT_COLORS[d.defect_type] || "#9CA3AF" }}
          />
          <span style={{ fontWeight: 500 }}>{d.defect_type}</span>
        </span>
      </td>
      <td>{d.location}</td>
      <td><SeverityBadge severity={d.severity} /></td>
      <td style={{ textAlign: "right" }}><NGBadge /></td>
    </tr>
  );
}

export default function DefectHistory() {
  const [defects, setDefects] = useState([]);
  const [lines, setLines] = useState([]);
  const [boxes, setBoxes] = useState([]);
  const [type, setType] = useState("all");
  const [line, setLine] = useState("all");
  const [box, setBox] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(15);

  useEffect(() => {
    endpoints.lines().then(setLines);
    endpoints.boxes().then(setBoxes);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    endpoints
      .defects({
        defect_type: type === "all" ? undefined : type,
        line: line === "all" ? undefined : line,
        box_id: box === "all" ? undefined : box,
        limit: 200,
      })
      .then((d) => {
        setDefects(d);
        setCurrentPage(1);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type, line, box]);

  const lineOptions = useMemo(
    () => [{ value: "all", label: "Semua Line" }, ...lines.map((l) => ({ value: l, label: l }))],
    [lines]
  );
  const boxOptions = useMemo(
    () => [{ value: "all", label: "Semua Box" }, ...boxes.map((b) => ({ value: b.id, label: b.id }))],
    [boxes]
  );

  const totalPages = Math.ceil(defects.length / itemsPerPage);
  const paginatedDefects = useMemo(() => {
    return defects.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  }, [defects, currentPage, itemsPerPage]);

  return (
    <div className="aqc-card" style={{ padding: 20 }}>
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <h2 className="aqc-section-title">Defect History</h2>
        <div className="flex items-center gap-2 flex-wrap">
          <Dropdown testId={DEFECT_HISTORY.filterType} value={type} onChange={setType} options={TYPE_OPTIONS} />
          <Dropdown testId={DEFECT_HISTORY.filterLine} value={line} onChange={setLine} options={lineOptions} />
          <Dropdown testId={DEFECT_HISTORY.filterBox} value={box} onChange={setBox} options={boxOptions} />
        </div>
      </div>

      <div style={{ fontSize: 12, color: "#5C6B7A", marginBottom: 8 }}>
        Menampilkan <strong style={{ color: "#1A1A2E" }}>{defects.length}</strong> defect
      </div>

      <div className="overflow-x-auto">
        <table className="aqc-table w-full" data-testid={DEFECT_HISTORY.table}>
          <thead>
            <tr>
              <th>Waktu</th>
              <th>Tanggal</th>
              <th>Box ID</th>
              <th>Line</th>
              <th>Product ID</th>
              <th>Defect Type</th>
              <th>Lokasi</th>
              <th>Severity</th>
              <th style={{ textAlign: "right" }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {paginatedDefects.map((d) => <DefectRow key={d.id} d={d} />)}
            {defects.length === 0 && (
              <tr>
                <td colSpan={9} style={{ textAlign: "center", color: "#9CA3AF" }}>
                  Tidak ada defect.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={defects.length}
        itemsPerPage={itemsPerPage}
        onPageChange={setCurrentPage}
        onItemsPerPageChange={setItemsPerPage}
        itemsPerPageOptions={[10, 15, 30, 50, 100]}
        label="defect"
      />
    </div>
  );
}
