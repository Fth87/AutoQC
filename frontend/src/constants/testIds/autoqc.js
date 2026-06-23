export const NAV = {
  dashboard: "nav-dashboard",
  boxStatus: "nav-box-status",
  defectHistory: "nav-defect-history",
  analytics: "nav-analytics",
  traceability: "nav-traceability",
  reports: "nav-reports",
  alerts: "nav-alerts",
  settings: "nav-settings",
};

export const TOPBAR = {
  pageTitle: "topbar-page-title",
  datePicker: "topbar-date-picker",
  lineFilter: "topbar-line-filter",
  notificationBell: "topbar-notification-bell",
  notificationBadge: "topbar-notification-badge",
};

export const KPI = {
  totalInspection: "kpi-total-inspection",
  passRate: "kpi-pass-rate",
  ngRate: "kpi-ng-rate",
  reworkRate: "kpi-rework-rate",
  firstPassYield: "kpi-first-pass-yield",
};

export const DASH = {
  boxStatusTable: "dashboard-box-status-table",
  boxStatusRow: (id) => `box-row-${id}`,
  topDefectChart: "dashboard-top-defect-chart",
  topDefectLegendItem: (name) =>
    `top-defect-legend-${name.replace(/\s+/g, "-").toLowerCase()}`,
  trendChart: "dashboard-trend-chart",
  recentDefectList: "dashboard-recent-defect-list",
  recentDefectItem: (idx) => `recent-defect-${idx}`,
  seeAllBoxes: "dashboard-see-all-boxes",
  seeAllDefects: "dashboard-see-all-defects",
  seeAllTopDefect: "dashboard-see-all-top-defect",
};

export const BOX_STATUS = {
  filterStatus: "box-status-filter-status",
  filterLine: "box-status-filter-line",
  table: "box-status-table",
};

export const DEFECT_HISTORY = {
  filterType: "defect-history-filter-type",
  filterLine: "defect-history-filter-line",
  filterBox: "defect-history-filter-box",
  table: "defect-history-table",
};

export const TRACE = {
  searchInput: "traceability-search-input",
  searchBtn: "traceability-search-btn",
  result: "traceability-result",
};

export const REPORTS = {
  table: "reports-table",
  downloadBtn: (id) => `report-download-${id}`,
};

export const ALERTS = {
  list: "alerts-list",
  item: (id) => `alert-item-${id}`,
};

export const SETTINGS = {
  saveBtn: "settings-save-btn",
};
