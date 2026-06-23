import { useState } from "react";
import { SectionTitle } from "@/components/dashboard/Primitives";
import Pagination from "@/components/dashboard/Pagination";
import { SETTINGS } from "@/constants/testIds/autoqc";
import { toast } from "sonner";

export default function Settings() {
  const [ngThreshold, setNgThreshold] = useState("0.35");
  const [reworkThreshold, setReworkThreshold] = useState("1.5");
  const [retentionDays, setRetentionDays] = useState("90");
  const [autoAlert, setAutoAlert] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(2);

  const users = [
    { name: "Andi Pranata", role: "Quality Engineer", access: "Full", email: "andi.p@ahm.local" },
    { name: "Budi Setiawan", role: "Production Supervisor", access: "Read + Reports", email: "budi.s@ahm.local" },
    { name: "Citra Wulandari", role: "QC Operator", access: "Read Only", email: "citra.w@ahm.local" },
    { name: "Dewi Rahmawati", role: "Maintenance", access: "Boxes + Alerts", email: "dewi.r@ahm.local" },
  ];

  const totalPages = Math.ceil(users.length / itemsPerPage);
  const paginatedUsers = users.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <section className="aqc-card xl:col-span-7" style={{ padding: 20 }}>
          <SectionTitle>Parameter Sistem</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="NG Rate Threshold (%)" value={ngThreshold} onChange={setNgThreshold} />
            <Field label="Rework Rate Threshold (%)" value={reworkThreshold} onChange={setReworkThreshold} />
            <Field label="Retensi Data (hari)" value={retentionDays} onChange={setRetentionDays} />
            <div>
              <div className="aqc-meta-label" style={{ marginBottom: 6 }}>Auto Alert</div>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoAlert}
                  onChange={(e) => setAutoAlert(e.target.checked)}
                  data-testid="settings-auto-alert"
                />
                <span style={{ fontSize: 13 }}>Kirim notifikasi otomatis saat threshold terlewati</span>
              </label>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2">
            <button
              className="aqc-btn-primary"
              data-testid={SETTINGS.saveBtn}
              onClick={() => toast.success("Parameter sistem disimpan.")}
            >
              Simpan Perubahan
            </button>
            <button
              className="aqc-btn-ghost"
              onClick={() => {
                setNgThreshold("0.35");
                setReworkThreshold("1.5");
                setRetentionDays("90");
                setAutoAlert(true);
                toast.info("Parameter direset ke nilai default.");
              }}
            >
              Reset Default
            </button>
          </div>
        </section>

        <section className="aqc-card xl:col-span-5" style={{ padding: 20 }}>
          <SectionTitle>Informasi Sistem</SectionTitle>
          <dl className="text-sm space-y-3">
            <InfoRow label="Versi" value="AutoQC 2.4.1" />
            <InfoRow label="Database" value="MongoDB · 152,348 records" />
            <InfoRow label="Model AI" value="QC-Vision v3.2 (deployed)" />
            <InfoRow label="Uptime" value="14 hari 6 jam" />
            <InfoRow label="Last Sync" value="Baru saja" />
          </dl>
        </section>
      </div>

      <div className="aqc-card" style={{ padding: 20 }}>
        <SectionTitle>Akses Pengguna</SectionTitle>
        <div className="overflow-x-auto">
          <table className="aqc-table w-full">
            <thead>
              <tr>
                <th>Nama</th>
                <th>Peran</th>
                <th>Email</th>
                <th>Akses</th>
              </tr>
            </thead>
            <tbody>
              {paginatedUsers.map((u) => (
                <tr key={u.email} className="aqc-row-hover">
                  <td style={{ fontWeight: 500 }}>{u.name}</td>
                  <td style={{ color: "#5C6B7A" }}>{u.role}</td>
                  <td className="aqc-mono" style={{ color: "#5C6B7A" }}>{u.email}</td>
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
                      {u.access}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={users.length}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
          onItemsPerPageChange={setItemsPerPage}
          itemsPerPageOptions={[2, 4, 10]}
          label="pengguna"
        />
      </div>
    </div>
  );
}

function Field({ label, value, onChange }) {
  return (
    <div>
      <div className="aqc-meta-label" style={{ marginBottom: 6 }}>{label}</div>
      <input className="aqc-input w-full" value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="flex items-center justify-between" style={{ borderBottom: "1px solid #F1F5F9", paddingBottom: 8 }}>
      <span style={{ color: "#9CA3AF", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</span>
      <span style={{ color: "#1A1A2E", fontWeight: 500, fontSize: 13 }}>{value}</span>
    </div>
  );
}
