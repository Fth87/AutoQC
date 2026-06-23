import { useEffect, useState } from "react";
import { endpoints } from "@/lib/api";
import { SectionTitle } from "@/components/dashboard/Primitives";
import { fmtDateTime } from "@/lib/format";
import { REPORTS } from "@/constants/testIds/autoqc";
import { Download, FileText, FileSpreadsheet, FileType2 } from "lucide-react";
import { toast } from "sonner";

const ICONS = {
  PDF: FileText,
  XLSX: FileSpreadsheet,
  CSV: FileType2,
};

export default function Reports() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    endpoints.reports().then(setReports);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <QuickAction title="Laporan Harian" desc="Generate ringkasan QC untuk tanggal terpilih." />
        <QuickAction title="Laporan Mingguan" desc="Trend & top defect untuk 7 hari terakhir." />
        <QuickAction title="Laporan Bulanan" desc="Ringkasan performa kualitas per line dan produk." />
      </div>

      <div className="aqc-card" style={{ padding: 20 }}>
        <SectionTitle>Riwayat Laporan</SectionTitle>
        <div className="overflow-x-auto">
          <table className="aqc-table w-full" data-testid={REPORTS.table}>
            <thead>
              <tr>
                <th>Judul</th>
                <th>Periode</th>
                <th>Format</th>
                <th>Dibuat</th>
                <th style={{ textAlign: "right" }}>Ukuran</th>
                <th style={{ textAlign: "right" }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((r) => {
                const Icon = ICONS[r.format] || FileText;
                return (
                  <tr key={r.id} className="aqc-row-hover">
                    <td>
                      <div className="flex items-center gap-3">
                        <div
                          className="flex items-center justify-center rounded-md"
                          style={{ width: 32, height: 32, background: "#F1F5F9", color: "#1565C0" }}
                        >
                          <Icon size={16} strokeWidth={1.75} />
                        </div>
                        <span style={{ fontWeight: 500 }}>{r.title}</span>
                      </div>
                    </td>
                    <td style={{ color: "#5C6B7A" }}>{r.period}</td>
                    <td>
                      <span
                        style={{
                          padding: "2px 8px",
                          borderRadius: 4,
                          fontSize: 11,
                          fontWeight: 600,
                          background: "#E3F2FD",
                          color: "#1565C0",
                        }}
                      >
                        {r.format}
                      </span>
                    </td>
                    <td style={{ color: "#5C6B7A" }}>{fmtDateTime(r.generated_at)}</td>
                    <td style={{ textAlign: "right", fontVariantNumeric: "tabular-nums", color: "#5C6B7A" }}>
                      {(r.size_kb / 1024).toFixed(2)} MB
                    </td>
                    <td style={{ textAlign: "right" }}>
                      <button
                        data-testid={REPORTS.downloadBtn(r.id)}
                        className="aqc-btn-ghost inline-flex items-center gap-2"
                        onClick={() => toast.success(`Mengunduh ${r.title} (${r.period})`)}
                      >
                        <Download size={14} />
                        Unduh
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function QuickAction({ title, desc }) {
  return (
    <div className="aqc-card" style={{ padding: 20 }}>
      <div className="flex items-start justify-between">
        <div>
          <div style={{ fontWeight: 600, fontSize: 14, color: "#1A1A2E" }}>{title}</div>
          <p style={{ fontSize: 12, color: "#5C6B7A", marginTop: 6, maxWidth: 220 }}>{desc}</p>
        </div>
        <button
          className="aqc-btn-primary inline-flex items-center gap-2"
          onClick={() => toast.success(`Membuat ${title.toLowerCase()}...`)}
        >
          <Download size={14} /> Generate
        </button>
      </div>
    </div>
  );
}
