import { useEffect, useMemo, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { StatusDot } from "@/components/dashboard/Primitives";
import { endpoints } from "@/lib/api";
import Pagination from "@/components/dashboard/Pagination";
import { fmtPercent } from "@/lib/format";
import { BOX_STATUS } from "@/constants/testIds/autoqc";

const STATUS_OPTIONS = [
  { value: "all", label: "Semua Status" },
  { value: "running", label: "Running" },
  { value: "learning", label: "Learning" },
  { value: "offline", label: "Offline" },
];

function Counter({ label, value, color = "#1A1A2E", dot = false }) {
  return (
    <div className="flex items-center gap-2">
      {dot && <span className="aqc-status-dot" style={{ background: color }} />}
      <span style={{ fontSize: 12, color: "#5C6B7A" }}>{label}:</span>
      <span style={{ fontSize: 14, fontWeight: 600, color: dot ? color : "#1A1A2E" }}>
        {value}
      </span>
    </div>
  );
}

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
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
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

function StatusCounters({ all }) {
  const counts = useMemo(() => {
    const c = { running: 0, learning: 0, offline: 0 };
    for (const b of all) c[b.status] = (c[b.status] || 0) + 1;
    return c;
  }, [all]);
  return (
    <div className="flex items-center gap-4">
      <Counter label="Total Box" value={all.length} />
      <Counter label="Running" value={counts.running} color="#16A34A" dot />
      <Counter label="Learning" value={counts.learning} color="#D97706" dot />
      <Counter label="Offline" value={counts.offline} color="#DC2626" dot />
    </div>
  );
}

function BoxRow({ b }) {
  return (
    <tr className="aqc-row-hover" data-testid={`box-status-row-${b.id}`}>
      <td style={{ fontWeight: 500 }}>{b.id}</td>
      <td style={{ color: "#5C6B7A" }}>{b.line}</td>
      <td>{b.product}</td>
      <td><StatusDot status={b.status} withLabel /></td>
      <td style={{ color: "#5C6B7A" }}>{b.operator || "—"}</td>
      <td style={{ textAlign: "right", fontVariantNumeric: "tabular-nums" }}>
        {b.inspections_today != null
          ? b.inspections_today.toLocaleString("id-ID")
          : "—"}
      </td>
      <td
        style={{
          textAlign: "right",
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
  );
}

export default function BoxStatus() {
  const [all, setAll] = useState([]);
  const [lines, setLines] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [lineFilter, setLineFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  useEffect(() => {
    endpoints.boxes().then(setAll).catch(() => {});
    endpoints.lines().then(setLines).catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const lineOptions = useMemo(
    () => [{ value: "all", label: "Semua Line" }, ...lines.map((l) => ({ value: l, label: l }))],
    [lines]
  );

  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return all.filter((box) => {
      if (statusFilter !== "all" && box.status !== statusFilter) return false;
      if (lineFilter !== "all" && box.line !== lineFilter) return false;
      if (q && !box.id.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [all, statusFilter, lineFilter, search]);

  useEffect(() => {
    setCurrentPage(1);
  }, [statusFilter, lineFilter, search]);

  const totalPages = Math.ceil(rows.length / itemsPerPage);
  const paginatedRows = useMemo(() => {
    return rows.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  }, [rows, currentPage, itemsPerPage]);

  return (
    <div className="space-y-5">
      <div className="aqc-card" style={{ padding: 20 }}>
        <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
          <StatusCounters all={all} />
          <div className="flex items-center gap-2 flex-wrap">
            <div className="relative">
              <Search
                size={14}
                className="absolute left-2.5 top-1/2 -translate-y-1/2"
                color="#9CA3AF"
              />
              <input
                className="aqc-input pl-8"
                placeholder="Cari Box ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                data-testid="box-status-search"
                style={{ width: 180 }}
              />
            </div>
            <Dropdown
              testId={BOX_STATUS.filterStatus}
              value={statusFilter}
              onChange={setStatusFilter}
              options={STATUS_OPTIONS}
            />
            <Dropdown
              testId={BOX_STATUS.filterLine}
              value={lineFilter}
              onChange={setLineFilter}
              options={lineOptions}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="aqc-table w-full" data-testid={BOX_STATUS.table}>
            <thead>
              <tr>
                <th>Box ID</th>
                <th>Line</th>
                <th>Produk</th>
                <th>Status</th>
                <th>Operator</th>
                <th style={{ textAlign: "right" }}>Inspeksi (Today)</th>
                <th style={{ textAlign: "right" }}>Pass Rate</th>
                <th style={{ textAlign: "right" }}>NG (Today)</th>
              </tr>
            </thead>
            <tbody>
              {paginatedRows.map((b) => <BoxRow key={b.id} b={b} />)}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={8} style={{ textAlign: "center", color: "#9CA3AF" }}>
                    Tidak ada box yang cocok.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={rows.length}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
          onItemsPerPageChange={setItemsPerPage}
          itemsPerPageOptions={[5, 10, 20, 50]}
          label="box"
        />
      </div>
    </div>
  );
}
