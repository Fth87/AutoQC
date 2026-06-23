/**
 * AutoQC Mock API - Frontend State & Data Manager
 * 
 * Handles all database and query logic in the browser using localStorage.
 * Exposes the exact same endpoint API surface as the backend using async Promises
 * to simulate network latency, keeping UI transitions and loaders functional.
 */

const DB_KEY = "autoqc_db";
const TODAY = new Date("2026-06-18T11:00:00Z");

const DEFECT_TYPES = ["Missing Bolt", "Scratch", "Misalignment", "Wrong Assembly", "Others"];
const LOCATIONS = {
  "Missing Bolt": ["Bracket Area A", "Bracket Area B", "Engine Mount", "Side Cover", "Tank Mount"],
  "Scratch": ["Cover Left", "Cover Right", "Fuel Tank Top", "Front Fender", "Tail Light"],
  "Misalignment": ["Gear Position", "Headlight", "Mirror Mount", "Seat Latch", "Exhaust Pipe"],
  "Wrong Assembly": ["Battery Tray", "Air Filter Cover", "Cable Routing", "Brake Lever"],
  "Others": ["General", "Paint Finish", "Sticker Misalign"],
};
const OPERATORS = ["Andi P.", "Budi S.", "Citra W.", "Dewi R.", "Eko H.", "Fitra K."];

// Helper: Seeded pseudo-random number generator for deterministic seed data
function createRandom(seed = 42) {
  let s = seed;
  return function () {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

// Helper: Format Date to ISO string matching python backend
const isoStr = (date) => date.toISOString().split('.')[0] + 'Z';

function buildBoxes(random) {
  const spec = [
    ["BOX-01", "Line 1 Engine Assy", "Beat 125", "running", 99.76, 12],
    ["BOX-02", "Line 1 Wheel Assy", "Vario 160", "running", 99.83, 8],
    ["BOX-03", "Line 2 Fuel Tank", "PCX 160", "learning", null, null],
    ["BOX-04", "Line 2 Frame Assy", "Beat 125", "offline", null, null],
    ["BOX-05", "Line 3 Cover Body", "Scoopy", "running", 99.65, 15],
    ["BOX-06", "Line 1 Engine Assy", "Vario 160", "running", 99.71, 11],
    ["BOX-07", "Line 1 Wheel Assy", "Beat 125", "running", 99.81, 7],
    ["BOX-08", "Line 2 Fuel Tank", "ADV 160", "running", 99.69, 13],
    ["BOX-09", "Line 2 Frame Assy", "PCX 160", "running", 99.74, 10],
    ["BOX-10", "Line 3 Cover Body", "Vario 160", "running", 99.78, 9],
    ["BOX-11", "Line 1 Engine Assy", "Scoopy", "running", 99.66, 14],
    ["BOX-12", "Line 1 Wheel Assy", "ADV 160", "running", 99.79, 8],
    ["BOX-13", "Line 2 Fuel Tank", "Beat 125", "running", 99.72, 12],
    ["BOX-14", "Line 2 Frame Assy", "Scoopy", "running", 99.68, 13],
    ["BOX-15", "Line 3 Cover Body", "PCX 160", "running", 99.83, 7],
    ["BOX-16", "Line 1 Engine Assy", "CBR 150R", "running", 99.70, 12],
    ["BOX-17", "Line 1 Wheel Assy", "Vario 160", "running", 99.77, 9],
    ["BOX-18", "Line 2 Fuel Tank", "Scoopy", "running", 99.62, 16],
    ["BOX-19", "Line 2 Frame Assy", "ADV 160", "running", 99.75, 10],
    ["BOX-20", "Line 3 Cover Body", "Beat 125", "running", 99.80, 8],
    ["BOX-21", "Line 1 Engine Assy", "PCX 160", "running", 99.73, 11],
    ["BOX-22", "Line 1 Wheel Assy", "Scoopy", "running", 99.67, 13],
    ["BOX-23", "Line 2 Fuel Tank", "Vario 160", "running", 99.71, 12],
    ["BOX-24", "Line 3 Cover Body", "CBR 150R", "running", 99.76, 9],
  ];

  return spec.map(([bid, line, prod, status, pr, ng], i) => {
    const minOffset = Math.floor(random() * 30);
    const lastActiveDate = new Date(TODAY.getTime() - minOffset * 60 * 1000);
    const inspections = status !== "running" ? null : Math.floor(random() * (8000 - 4000 + 1)) + 4000;
    return {
      id: bid,
      line: line,
      product: prod,
      status: status,
      pass_rate: pr,
      ng_today: ng,
      inspections_today: inspections,
      last_active: isoStr(lastActiveDate),
      operator: OPERATORS[i % OPERATORS.length],
    };
  });
}

function buildDefects(boxes, random) {
  const uuid = () => self.crypto?.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 15);
  
  const pinnedTimes = [
    new Date("2026-06-18T10:42:31Z"),
    new Date("2026-06-18T10:17:08Z"),
    new Date("2026-06-18T09:58:22Z"),
  ];

  const pinned = [
    {
      id: uuid(),
      timestamp: isoStr(pinnedTimes[0]),
      box_id: "BOX-05",
      line: "Line 3 Cover Body",
      product_id: `AHM-${Math.floor(random() * (999999 - 100000 + 1)) + 100000}`,
      product: "Scoopy",
      defect_type: "Missing Bolt",
      location: "Bracket Area B",
      severity: "major",
      image_url: null,
    },
    {
      id: uuid(),
      timestamp: isoStr(pinnedTimes[1]),
      box_id: "BOX-02",
      line: "Line 1 Wheel Assy",
      product_id: `AHM-${Math.floor(random() * (999999 - 100000 + 1)) + 100000}`,
      product: "Vario 160",
      defect_type: "Scratch",
      location: "Cover Left",
      severity: "minor",
      image_url: null,
    },
    {
      id: uuid(),
      timestamp: isoStr(pinnedTimes[2]),
      box_id: "BOX-01",
      line: "Line 1 Engine Assy",
      product_id: `AHM-${Math.floor(random() * (999999 - 100000 + 1)) + 100000}`,
      product: "Beat 125",
      defect_type: "Misalignment",
      location: "Gear Position",
      severity: "major",
      image_url: null,
    },
  ];

  const counts = {
    "Missing Bolt": 174,
    "Scratch": 119,
    "Misalignment": 81,
    "Wrong Assembly": 34,
    "Others": 16,
  };
  counts["Missing Bolt"] -= 1;
  counts["Scratch"] -= 1;
  counts["Misalignment"] -= 1;

  const runningBoxes = boxes.filter(b => b.status === "running");
  const baseDay = new Date("2026-06-18T06:00:00Z");
  const maxMinuteOffset = 60 * 3 + 55; // 09:55

  const defects = [...pinned];

  for (const [dtype, count] of Object.entries(counts)) {
    for (let j = 0; j < count; j++) {
      const box = runningBoxes[Math.floor(random() * runningBoxes.length)];
      const minOffset = Math.floor(random() * maxMinuteOffset);
      const secOffset = Math.floor(random() * 60);
      const ts = new Date(baseDay.getTime() + minOffset * 60 * 1000 + secOffset * 1000);
      defects.push({
        id: uuid(),
        timestamp: isoStr(ts),
        box_id: box.id,
        line: box.line,
        product_id: `AHM-${Math.floor(random() * (999999 - 100000 + 1)) + 100000}`,
        product: box.product,
        defect_type: dtype,
        location: LOCATIONS[dtype][Math.floor(random() * LOCATIONS[dtype].length)],
        severity: ["minor", "major", "critical"][Math.floor(random() * 3)],
        image_url: null,
      });
    }
  }

  // Anchor a known product id for traceability demo
  if (defects.length > 40) {
    defects[10].product_id = "AHM-784521";
    defects[40].product_id = "AHM-784521";
  }

  return defects;
}

function buildKpi() {
  return {
    date: "2026-06-18",
    total_inspection: 152348,
    pass_rate: 99.72,
    ng_rate: 0.28,
    rework_rate: 1.35,
    first_pass_yield: 99.51,
    total_inspection_delta: 2.4,
    pass_rate_delta: 0.18,
    ng_rate_delta: -0.10,
    rework_rate_delta: -0.12,
    fpy_delta: 0.21,
  };
}

function buildTrend() {
  return [
    { date: "2026-06-12", label: "12/06", pass_rate: 99.48, ng_rate: 0.52 },
    { date: "2026-06-13", label: "13/06", pass_rate: 99.55, ng_rate: 0.45 },
    { date: "2026-06-14", label: "14/06", pass_rate: 99.42, ng_rate: 0.58 },
    { date: "2026-06-15", label: "15/06", pass_rate: 99.61, ng_rate: 0.39 },
    { date: "2026-06-16", label: "16/06", pass_rate: 99.58, ng_rate: 0.42 },
    { date: "2026-06-17", label: "17/06", pass_rate: 99.54, ng_rate: 0.38 },
    { date: "2026-06-18", label: "18/06", pass_rate: 99.72, ng_rate: 0.28 },
  ];
}

function buildAlerts(random) {
  const uuid = () => self.crypto?.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 15);
  const base = [
    [12 * 60 * 1000, "critical", "BOX-04 Offline", "Koneksi BOX-04 (Line 2 Frame Assy) terputus. Tim maintenance dipanggil.", "BOX-04", false],
    [48 * 60 * 1000, "warning", "Lonjakan NG di BOX-05", "NG rate BOX-05 melewati threshold 0.35% (saat ini 0.35%).", "BOX-05", false],
    [(2 * 60 + 10) * 60 * 1000, "info", "BOX-03 mulai mode Learning", "Model AI BOX-03 sedang melakukan kalibrasi ulang untuk produk PCX 160.", "BOX-03", false],
    [5 * 60 * 60 * 1000, "warning", "Pola Missing Bolt meningkat", "Defect Missing Bolt naik 14% dibanding kemarin pada Line 1.", null, true],
    [8 * 60 * 60 * 1000, "info", "Laporan harian siap", "Laporan QC harian 17 Juni 2026 telah tersedia untuk diunduh.", null, true],
  ];

  return base.map(([msOffset, severity, title, msg, boxId, read]) => ({
    id: uuid(),
    timestamp: isoStr(new Date(TODAY.getTime() - msOffset)),
    severity,
    title,
    message: msg,
    box_id: boxId,
    read,
  }));
}

function buildReports() {
  const uuid = () => self.crypto?.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 15);
  const base = [
    ["Laporan QC Harian", "18 Juni 2026", 0, 248, "PDF"],
    ["Laporan QC Harian", "17 Juni 2026", 24 * 60 * 60 * 1000, 232, "PDF"],
    ["Laporan QC Mingguan", "Minggu 24 (11–17 Juni 2026)", (24 + 2) * 60 * 60 * 1000, 612, "PDF"],
    ["Defect Dataset", "Juni 2026 (s/d 17)", (24 + 4) * 60 * 60 * 1000, 1840, "XLSX"],
    ["Laporan QC Bulanan", "Mei 2026", 18 * 24 * 60 * 60 * 1000, 2104, "PDF"],
    ["Traceability Export", "Q2 2026 partial", 3 * 24 * 60 * 60 * 1000, 980, "CSV"],
  ];

  return base.map(([title, period, msOffset, size, fmt]) => ({
    id: uuid(),
    title,
    period,
    generated_at: isoStr(new Date(TODAY.getTime() - msOffset)),
    size_kb: size,
    format: fmt,
  }));
}

// Global state initialization / retrieval from localStorage
function getDB() {
  let dbStr = localStorage.getItem(DB_KEY);
  if (!dbStr) {
    const random = createRandom(42);
    const boxes = buildBoxes(random);
    const defects = buildDefects(boxes, random);
    const kpi = buildKpi();
    const trend = buildTrend();
    const alerts = buildAlerts(random);
    const reports = buildReports();
    const db = { boxes, defects, kpi, trend, alerts, reports };
    localStorage.setItem(DB_KEY, JSON.stringify(db));
    return db;
  }
  return JSON.parse(dbStr);
}

function saveDB(db) {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
}

// Simulate network latency (100ms) to ensure loaders work
const latency = (fn) => new Promise((resolve) => setTimeout(() => resolve(fn()), 100));

export const API_BASE = "/mock-api";

export const endpoints = {
  kpi: () => latency(() => {
    const db = getDB();
    return db.kpi;
  }),
  
  boxes: (params = {}) => latency(() => {
    const db = getDB();
    let res = [...db.boxes];
    if (params.line && params.line !== "all") {
      res = res.filter(b => b.line.toLowerCase().includes(params.line.toLowerCase()));
    }
    if (params.status && params.status !== "all") {
      res = res.filter(b => b.status === params.status);
    }
    res.sort((a, b) => a.id.localeCompare(b.id));
    return res;
  }),
  
  box: (id) => latency(() => {
    const db = getDB();
    const box = db.boxes.find(b => b.id === id);
    if (!box) throw new Error("Box not found");
    return box;
  }),
  
  boxesSummary: () => latency(() => {
    const db = getDB();
    const total = db.boxes.length;
    const running = db.boxes.filter(b => b.status === "running").length;
    const learning = db.boxes.filter(b => b.status === "learning").length;
    const offline = db.boxes.filter(b => b.status === "offline").length;
    return { total, running, learning, offline };
  }),
  
  lines: () => latency(() => {
    const db = getDB();
    const linesSet = new Set(db.boxes.map(b => b.line));
    return Array.from(linesSet).sort();
  }),
  
  defects: (params = {}) => latency(() => {
    const db = getDB();
    let res = [...db.defects];
    if (params.box_id && params.box_id !== "all") {
      res = res.filter(d => d.box_id === params.box_id);
    }
    if (params.line && params.line !== "all") {
      res = res.filter(d => d.line.toLowerCase().includes(params.line.toLowerCase()));
    }
    if (params.defect_type && params.defect_type !== "all") {
      res = res.filter(d => d.defect_type === params.defect_type);
    }
    if (params.product_id) {
      res = res.filter(d => d.product_id.toLowerCase().includes(params.product_id.toLowerCase()));
    }
    res.sort((a, b) => b.timestamp.localeCompare(a.timestamp));
    if (params.limit) {
      res = res.slice(0, params.limit);
    }
    return res;
  }),
  
  recentDefects: (limit = 3) => latency(() => {
    const db = getDB();
    const res = [...db.defects];
    res.sort((a, b) => b.timestamp.localeCompare(a.timestamp));
    return res.slice(0, limit);
  }),
  
  topDefects: () => latency(() => {
    const canonical = [
      ["Missing Bolt", 174],
      ["Scratch", 119],
      ["Misalignment", 81],
      ["Wrong Assembly", 34],
      ["Others", 16],
    ];
    const canonicalTotal = canonical.reduce((sum, [_, v]) => sum + v, 0);
    const items = canonical.map(([k, v]) => ({
      defect_type: k,
      count: v,
      percent: Math.round((v / canonicalTotal) * 100),
    }));
    return {
      total: canonicalTotal,
      items,
    };
  }),
  
  trend: (days = 7) => latency(() => {
    const db = getDB();
    const res = [...db.trend];
    res.sort((a, b) => a.date.localeCompare(b.date));
    return res.slice(-days);
  }),
  
  byType: () => latency(() => {
    const db = getDB();
    const counts = {};
    db.defects.forEach(d => {
      counts[d.defect_type] = (counts[d.defect_type] || 0) + 1;
    });
    const total = Object.values(counts).reduce((sum, v) => sum + v, 0) || 1;
    return Object.entries(counts)
      .map(([defect_type, count]) => ({
        defect_type,
        count,
        percent: parseFloat(((count / total) * 100).toFixed(1)),
      }))
      .sort((a, b) => b.count - a.count);
  }),
  
  byLine: () => latency(() => {
    const db = getDB();
    const counts = {};
    db.defects.forEach(d => {
      counts[d.line] = (counts[d.line] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([line, count]) => ({ line, count }))
      .sort((a, b) => b.count - a.count);
  }),
  
  hourly: () => latency(() => {
    const db = getDB();
    const buckets = {};
    db.defects.forEach(d => {
      try {
        const hr = d.timestamp.substring(11, 13);
        buckets[hr] = (buckets[hr] || 0) + 1;
      } catch (e) {}
    });
    const hours = Array.from({ length: 12 }, (_, i) => String(7 + i).padStart(2, "0"));
    return hours.map(h => ({
      hour: `${h}:00`,
      count: buckets[h] || 0,
    }));
  }),
  
  trace: (productId) => latency(() => {
    const db = getDB();
    const defects = db.defects
      .filter(d => d.product_id.toLowerCase() === productId.toLowerCase())
      .sort((a, b) => a.timestamp.localeCompare(b.timestamp));
    
    const stations = [
      { station: "Engine Assy", line: "Line 1", status: "PASS" },
      { station: "Wheel Assy", line: "Line 1", status: "PASS" },
      { station: "Fuel Tank", line: "Line 2", status: "PASS" },
      { station: "Frame Assy", line: "Line 2", status: "PASS" },
      { station: "Cover Body", line: "Line 3", status: "PASS" },
    ];
    
    if (defects.length > 0) {
      const dLines = new Set(defects.map(d => d.line));
      stations.forEach(s => {
        const matches = Array.from(dLines).some(dl => dl.toLowerCase().includes(s.line.toLowerCase()));
        if (matches) {
          s.status = "NG";
        }
      });
    }
    
    return {
      product_id: productId,
      found: defects.length > 0,
      stations,
      defects,
    };
  }),
  
  alerts: () => latency(() => {
    const db = getDB();
    const res = [...db.alerts];
    res.sort((a, b) => b.timestamp.localeCompare(a.timestamp));
    return res;
  }),
  
  unreadAlerts: () => latency(() => {
    const db = getDB();
    const count = db.alerts.filter(a => !a.read).length;
    return { count };
  }),
  
  markAlertRead: (id) => latency(() => {
    const db = getDB();
    const alert = db.alerts.find(a => a.id === id);
    if (!alert) throw new Error("Alert not found");
    alert.read = true;
    saveDB(db);
    return { ok: true };
  }),
  
  reports: () => latency(() => {
    const db = getDB();
    const res = [...db.reports];
    res.sort((a, b) => b.generated_at.localeCompare(a.generated_at));
    return res;
  }),
};
