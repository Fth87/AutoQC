import { useState } from "react";
import { endpoints } from "@/lib/api";
import { SectionTitle, NGBadge } from "@/components/dashboard/Primitives";
import { TRACE } from "@/constants/testIds/autoqc";
import { Search, CheckCircle2, XCircle } from "lucide-react";
import { fmtDateTime } from "@/lib/format";
import { toast } from "sonner";

export default function Traceability() {
  const [query, setQuery] = useState("AHM-784521");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function search() {
    if (!query.trim()) return;
    setLoading(true);
    try {
      const res = await endpoints.trace(query.trim());
      setResult(res);
      if (!res.found) {
        toast.info("Tidak ada catatan defect untuk Product ID ini.");
      }
    } catch (e) {
      toast.error("Gagal mengambil data traceability.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-5">
      <div className="aqc-card" style={{ padding: 20 }}>
        <SectionTitle>Traceability — Cari Product ID</SectionTitle>
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative" style={{ flex: 1, minWidth: 260, maxWidth: 420 }}>
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" color="#9CA3AF" />
            <input
              data-testid={TRACE.searchInput}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && search()}
              placeholder="Contoh: AHM-784521"
              className="aqc-input pl-9 w-full"
            />
          </div>
          <button
            data-testid={TRACE.searchBtn}
            onClick={search}
            disabled={loading}
            className="aqc-btn-primary"
          >
            {loading ? "Mencari..." : "Cari"}
          </button>
          <p style={{ fontSize: 12, color: "#9CA3AF" }}>
            Coba: <code className="aqc-mono">AHM-784521</code>
          </p>
        </div>
      </div>

      {result && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5" data-testid={TRACE.result}>
          <section className="aqc-card xl:col-span-7" style={{ padding: 20 }}>
            <SectionTitle>Jalur Inspeksi</SectionTitle>
            <div className="space-y-3">
              {result.stations.map((s, idx) => (
                <div
                  key={s.station}
                  className="flex items-center gap-4 p-3 rounded-md"
                  style={{ border: "1px solid #E5E7EB", background: s.status === "NG" ? "#FEF2F2" : "#fff" }}
                >
                  <div
                    className="flex items-center justify-center rounded-full text-white"
                    style={{
                      width: 28,
                      height: 28,
                      background: s.status === "NG" ? "#DC2626" : "#16A34A",
                      fontSize: 12,
                      fontWeight: 600,
                    }}
                  >
                    {idx + 1}
                  </div>
                  <div className="flex-1">
                    <div style={{ fontWeight: 600, fontSize: 13 }}>{s.station}</div>
                    <div style={{ fontSize: 12, color: "#5C6B7A" }}>{s.line}</div>
                  </div>
                  {s.status === "PASS" ? (
                    <span className="inline-flex items-center gap-1.5" style={{ color: "#16A34A", fontWeight: 600, fontSize: 12 }}>
                      <CheckCircle2 size={14} /> PASS
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5" style={{ color: "#DC2626", fontWeight: 600, fontSize: 12 }}>
                      <XCircle size={14} /> NG
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="aqc-card xl:col-span-5" style={{ padding: 20 }}>
            <SectionTitle>Defect Terkait</SectionTitle>
            {result.defects.length === 0 ? (
              <p style={{ fontSize: 13, color: "#5C6B7A" }}>
                Tidak ada defect tercatat untuk <strong>{result.product_id}</strong>.
              </p>
            ) : (
              <ul className="space-y-3">
                {result.defects.map((d) => (
                  <li key={d.id} className="p-3 rounded-md" style={{ border: "1px solid #E5E7EB" }}>
                    <div className="flex items-center justify-between">
                      <span style={{ fontSize: 13, fontWeight: 600 }}>{d.defect_type}</span>
                      <NGBadge />
                    </div>
                    <div style={{ fontSize: 12, color: "#5C6B7A", marginTop: 4 }}>
                      {d.box_id} · {d.line}
                    </div>
                    <div style={{ fontSize: 12, color: "#5C6B7A" }}>
                      {fmtDateTime(d.timestamp)} · {d.location}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
