"""Seed data for AutoQC dashboard.

Generates deterministic mock data matching the dashboard specification.
Each entity has its own builder function for clarity and testability.
"""
from datetime import datetime, timezone, timedelta
import uuid
import random

random.seed(42)

DEFECT_TYPES = ["Missing Bolt", "Scratch", "Misalignment", "Wrong Assembly", "Others"]
LOCATIONS = {
    "Missing Bolt": ["Bracket Area A", "Bracket Area B", "Engine Mount", "Side Cover", "Tank Mount"],
    "Scratch": ["Cover Left", "Cover Right", "Fuel Tank Top", "Front Fender", "Tail Light"],
    "Misalignment": ["Gear Position", "Headlight", "Mirror Mount", "Seat Latch", "Exhaust Pipe"],
    "Wrong Assembly": ["Battery Tray", "Air Filter Cover", "Cable Routing", "Brake Lever"],
    "Others": ["General", "Paint Finish", "Sticker Misalign"],
}
OPERATORS = ["Andi P.", "Budi S.", "Citra W.", "Dewi R.", "Eko H.", "Fitra K."]
DEFECT_DISTRIBUTION = [
    ("Missing Bolt", 174),
    ("Scratch", 119),
    ("Misalignment", 81),
    ("Wrong Assembly", 34),
    ("Others", 16),
]
TODAY = datetime(2026, 6, 18, 11, 0, 0, tzinfo=timezone.utc)


def _iso(dt: datetime) -> str:
    return dt.astimezone(timezone.utc).isoformat().replace("+00:00", "Z")


def _build_boxes():
    spec = [
        ("BOX-01", "Line 1 Engine Assy", "Beat 125", "running", 99.76, 12),
        ("BOX-02", "Line 1 Wheel Assy", "Vario 160", "running", 99.83, 8),
        ("BOX-03", "Line 2 Fuel Tank", "PCX 160", "learning", None, None),
        ("BOX-04", "Line 2 Frame Assy", "Beat 125", "offline", None, None),
        ("BOX-05", "Line 3 Cover Body", "Scoopy", "running", 99.65, 15),
        ("BOX-06", "Line 1 Engine Assy", "Vario 160", "running", 99.71, 11),
        ("BOX-07", "Line 1 Wheel Assy", "Beat 125", "running", 99.81, 7),
        ("BOX-08", "Line 2 Fuel Tank", "ADV 160", "running", 99.69, 13),
        ("BOX-09", "Line 2 Frame Assy", "PCX 160", "running", 99.74, 10),
        ("BOX-10", "Line 3 Cover Body", "Vario 160", "running", 99.78, 9),
        ("BOX-11", "Line 1 Engine Assy", "Scoopy", "running", 99.66, 14),
        ("BOX-12", "Line 1 Wheel Assy", "ADV 160", "running", 99.79, 8),
        ("BOX-13", "Line 2 Fuel Tank", "Beat 125", "running", 99.72, 12),
        ("BOX-14", "Line 2 Frame Assy", "Scoopy", "running", 99.68, 13),
        ("BOX-15", "Line 3 Cover Body", "PCX 160", "running", 99.83, 7),
        ("BOX-16", "Line 1 Engine Assy", "CBR 150R", "running", 99.70, 12),
        ("BOX-17", "Line 1 Wheel Assy", "Vario 160", "running", 99.77, 9),
        ("BOX-18", "Line 2 Fuel Tank", "Scoopy", "running", 99.62, 16),
        ("BOX-19", "Line 2 Frame Assy", "ADV 160", "running", 99.75, 10),
        ("BOX-20", "Line 3 Cover Body", "Beat 125", "running", 99.80, 8),
        ("BOX-21", "Line 1 Engine Assy", "PCX 160", "running", 99.73, 11),
        ("BOX-22", "Line 1 Wheel Assy", "Scoopy", "running", 99.67, 13),
        ("BOX-23", "Line 2 Fuel Tank", "Vario 160", "running", 99.71, 12),
        ("BOX-24", "Line 3 Cover Body", "CBR 150R", "running", 99.76, 9),
    ]
    boxes = []
    for i, (bid, line, prod, status, pr, ng) in enumerate(spec):
        boxes.append({
            "id": bid,
            "line": line,
            "product": prod,
            "status": status,
            "pass_rate": pr,
            "ng_today": ng,
            "inspections_today": None if status != "running" else random.randint(4000, 8000),
            "last_active": _iso(TODAY - timedelta(minutes=random.randint(0, 30))),
            "operator": OPERATORS[i % len(OPERATORS)],
        })
    return boxes


def _pinned_defects():
    """The 3 most-recent defects shown on the dashboard (per spec)."""
    base = [
        (TODAY.replace(hour=10, minute=42, second=31), "BOX-05", "Line 3 Cover Body", "Scoopy",
         "Missing Bolt", "Bracket Area B", "major"),
        (TODAY.replace(hour=10, minute=17, second=8), "BOX-02", "Line 1 Wheel Assy", "Vario 160",
         "Scratch", "Cover Left", "minor"),
        (TODAY.replace(hour=9, minute=58, second=22), "BOX-01", "Line 1 Engine Assy", "Beat 125",
         "Misalignment", "Gear Position", "major"),
    ]
    return [{
        "id": str(uuid.uuid4()),
        "timestamp": _iso(ts),
        "box_id": bid,
        "line": line,
        "product_id": f"AHM-{random.randint(100000, 999999)}",
        "product": product,
        "defect_type": dtype,
        "location": loc,
        "severity": sev,
        "image_url": None,
    } for ts, bid, line, product, dtype, loc, sev in base]


def _build_defects(boxes):
    defects = list(_pinned_defects())
    counts = dict(DEFECT_DISTRIBUTION)
    counts[defects[0]["defect_type"]] -= 1
    counts[defects[1]["defect_type"]] -= 1
    counts[defects[2]["defect_type"]] -= 1

    running_boxes = [b for b in boxes if b["status"] == "running"]
    base_day = TODAY.replace(hour=6, minute=0, second=0)
    # Constrain random defects to BEFORE 09:58:22 so pinned ones remain most-recent.
    max_minute_offset = 60 * 3 + 55  # ~09:55
    for dtype, n in counts.items():
        for _ in range(n):
            box = random.choice(running_boxes)
            ts = base_day + timedelta(
                minutes=random.randint(0, max_minute_offset),
                seconds=random.randint(0, 59),
            )
            defects.append({
                "id": str(uuid.uuid4()),
                "timestamp": _iso(ts),
                "box_id": box["id"],
                "line": box["line"],
                "product_id": f"AHM-{random.randint(100000, 999999)}",
                "product": box["product"],
                "defect_type": dtype,
                "location": random.choice(LOCATIONS[dtype]),
                "severity": random.choice(["minor", "major", "critical"]),
                "image_url": None,
            })

    # Anchor a known product id for the traceability demo.
    defects[10]["product_id"] = "AHM-784521"
    defects[40]["product_id"] = "AHM-784521"
    return defects


def _build_kpi():
    return {
        "date": "2026-06-18",
        "total_inspection": 152348,
        "pass_rate": 99.72,
        "ng_rate": 0.28,
        "rework_rate": 1.35,
        "first_pass_yield": 99.51,
        "total_inspection_delta": 2.4,
        "pass_rate_delta": 0.18,
        "ng_rate_delta": -0.10,
        "rework_rate_delta": -0.12,
        "fpy_delta": 0.21,
    }


def _build_trend():
    return [
        {"date": "2026-06-12", "label": "12/06", "pass_rate": 99.48, "ng_rate": 0.52},
        {"date": "2026-06-13", "label": "13/06", "pass_rate": 99.55, "ng_rate": 0.45},
        {"date": "2026-06-14", "label": "14/06", "pass_rate": 99.42, "ng_rate": 0.58},
        {"date": "2026-06-15", "label": "15/06", "pass_rate": 99.61, "ng_rate": 0.39},
        {"date": "2026-06-16", "label": "16/06", "pass_rate": 99.58, "ng_rate": 0.42},
        {"date": "2026-06-17", "label": "17/06", "pass_rate": 99.54, "ng_rate": 0.38},
        {"date": "2026-06-18", "label": "18/06", "pass_rate": 99.72, "ng_rate": 0.28},
    ]


def _build_alerts():
    base = [
        (timedelta(minutes=12), "critical", "BOX-04 Offline",
         "Koneksi BOX-04 (Line 2 Frame Assy) terputus. Tim maintenance dipanggil.", "BOX-04", False),
        (timedelta(minutes=48), "warning", "Lonjakan NG di BOX-05",
         "NG rate BOX-05 melewati threshold 0.35% (saat ini 0.35%).", "BOX-05", False),
        (timedelta(hours=2, minutes=10), "info", "BOX-03 mulai mode Learning",
         "Model AI BOX-03 sedang melakukan kalibrasi ulang untuk produk PCX 160.", "BOX-03", False),
        (timedelta(hours=5), "warning", "Pola Missing Bolt meningkat",
         "Defect Missing Bolt naik 14% dibanding kemarin pada Line 1.", None, True),
        (timedelta(hours=8), "info", "Laporan harian siap",
         "Laporan QC harian 17 Juni 2026 telah tersedia untuk diunduh.", None, True),
    ]
    return [{
        "id": str(uuid.uuid4()),
        "timestamp": _iso(TODAY - delta),
        "severity": severity,
        "title": title,
        "message": msg,
        "box_id": box_id,
        "read": read,
    } for delta, severity, title, msg, box_id, read in base]


def _build_reports():
    base = [
        ("Laporan QC Harian", "18 Juni 2026", timedelta(0), 248, "PDF"),
        ("Laporan QC Harian", "17 Juni 2026", timedelta(days=1), 232, "PDF"),
        ("Laporan QC Mingguan", "Minggu 24 (11–17 Juni 2026)", timedelta(days=1, hours=2), 612, "PDF"),
        ("Defect Dataset", "Juni 2026 (s/d 17)", timedelta(days=1, hours=4), 1840, "XLSX"),
        ("Laporan QC Bulanan", "Mei 2026", timedelta(days=18), 2104, "PDF"),
        ("Traceability Export", "Q2 2026 partial", timedelta(days=3), 980, "CSV"),
    ]
    return [{
        "id": str(uuid.uuid4()),
        "title": title,
        "period": period,
        "generated_at": _iso(TODAY - delta),
        "size_kb": size,
        "format": fmt,
    } for title, period, delta, size, fmt in base]


def build_seed():
    boxes = _build_boxes()
    defects = _build_defects(boxes)
    return {
        "boxes": boxes,
        "defects": defects,
        "kpi": _build_kpi(),
        "trend": _build_trend(),
        "alerts": _build_alerts(),
        "reports": _build_reports(),
    }
