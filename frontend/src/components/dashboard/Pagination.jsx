import React from "react";
import { ChevronDown } from "lucide-react";

export default function Pagination({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  onPageChange,
  onItemsPerPageChange,
  itemsPerPageOptions = [5, 10, 25, 50],
  label = "item",
}) {
  // If there are no items, don't show pagination
  if (totalItems === 0) return null;

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(totalItems, currentPage * itemsPerPage);

  return (
    <div
      className="flex items-center justify-between mt-4 flex-wrap gap-4 pt-4"
      style={{ borderTop: "1px solid #F1F5F9" }}
    >
      <div className="flex items-center gap-4 flex-wrap">
        <div style={{ fontSize: 13, color: "#5C6B7A" }}>
          Menampilkan <strong style={{ color: "#1A1A2E" }}>{startItem}-{endItem}</strong> dari{" "}
          <strong style={{ color: "#1A1A2E" }}>{totalItems}</strong> {label}
        </div>

        {onItemsPerPageChange && (
          <div className="flex items-center gap-2">
            <span style={{ fontSize: 12, color: "#9CA3AF" }}>Baris per halaman:</span>
            <div className="relative">
              <select
                value={itemsPerPage}
                onChange={(e) => {
                  onItemsPerPageChange(Number(e.target.value));
                  onPageChange(1); // reset to first page when limit changes
                }}
                className="aqc-input appearance-none pr-7 cursor-pointer"
                style={{
                  padding: "2px 28px 2px 8px",
                  fontSize: 12,
                  height: "28px",
                  lineHeight: "24px",
                  minWidth: "64px",
                }}
              >
                {itemsPerPageOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={12}
                className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
                color="#9CA3AF"
              />
            </div>
          </div>
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center gap-2">
          <button
            className="aqc-btn-ghost"
            style={{
              padding: "4px 12px",
              fontSize: 12,
              fontWeight: 500,
              border: "1px solid #E2E8F0",
              borderRadius: 6,
              background: currentPage === 1 ? "#F8FAFC" : "#FFF",
              color: currentPage === 1 ? "#9CA3AF" : "#1A1A2E",
              cursor: currentPage === 1 ? "not-allowed" : "pointer",
              outline: "none",
            }}
            disabled={currentPage === 1}
            onClick={() => onPageChange(currentPage - 1)}
          >
            Previous
          </button>
          <span style={{ fontSize: 12, color: "#5C6B7A" }}>
            Halaman <strong style={{ color: "#1A1A2E" }}>{currentPage}</strong> dari{" "}
            <strong style={{ color: "#1A1A2E" }}>{totalPages}</strong>
          </span>
          <button
            className="aqc-btn-ghost"
            style={{
              padding: "4px 12px",
              fontSize: 12,
              fontWeight: 500,
              border: "1px solid #E2E8F0",
              borderRadius: 6,
              background: currentPage === totalPages ? "#F8FAFC" : "#FFF",
              color: currentPage === totalPages ? "#9CA3AF" : "#1A1A2E",
              cursor: currentPage === totalPages ? "not-allowed" : "pointer",
              outline: "none",
            }}
            disabled={currentPage === totalPages}
            onClick={() => onPageChange(currentPage + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
