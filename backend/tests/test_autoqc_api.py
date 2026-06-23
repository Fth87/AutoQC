"""AutoQC backend API tests."""
import os
import pytest
import requests

BASE_URL = os.environ.get(
    "REACT_APP_BACKEND_URL",
    "https://autoqc-monitor.preview.emergentagent.com",
).rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ------- Health -------
def test_health(client):
    r = client.get(f"{API}/health", timeout=15)
    assert r.status_code == 200
    assert r.json()["status"] == "ok"


# ------- KPI -------
def test_kpi_values(client):
    r = client.get(f"{API}/kpi", timeout=15)
    assert r.status_code == 200
    d = r.json()
    assert d["total_inspection"] == 152348
    assert d["pass_rate"] == 99.72
    assert d["ng_rate"] == 0.28
    assert d["rework_rate"] == 1.35
    assert d["first_pass_yield"] == 99.51


def test_kpi_has_all_deltas(client):
    d = client.get(f"{API}/kpi", timeout=15).json()
    for k in ("total_inspection_delta", "pass_rate_delta", "ng_rate_delta",
              "rework_rate_delta", "fpy_delta"):
        assert k in d


# ------- Boxes -------
@pytest.fixture(scope="module")
def boxes_by_id(client):
    boxes = client.get(f"{API}/boxes", timeout=15).json()
    return {b["id"]: b for b in boxes}


def test_boxes_total_count(client):
    r = client.get(f"{API}/boxes", timeout=15)
    assert r.status_code == 200
    assert len(r.json()) == 24


def test_box_01_matches_spec(boxes_by_id):
    b = boxes_by_id["BOX-01"]
    assert b["line"] == "Line 1 Engine Assy"
    assert b["product"] == "Beat 125"
    assert b["status"] == "running"
    assert b["pass_rate"] == 99.76
    assert b["ng_today"] == 12


def test_box_03_is_learning(boxes_by_id):
    assert boxes_by_id["BOX-03"]["status"] == "learning"


def test_box_04_is_offline(boxes_by_id):
    assert boxes_by_id["BOX-04"]["status"] == "offline"


def test_box_05_matches_spec(boxes_by_id):
    b = boxes_by_id["BOX-05"]
    assert b["product"] == "Scoopy"
    assert b["pass_rate"] == 99.65
    assert b["ng_today"] == 15


def test_boxes_summary(client):
    r = client.get(f"{API}/boxes-summary", timeout=15)
    assert r.status_code == 200
    assert r.json() == {"total": 24, "running": 22, "learning": 1, "offline": 1}


# ------- Defects -------
def test_top_defects_total(client):
    d = client.get(f"{API}/defects/top", timeout=15).json()
    assert d["total"] == 424


def test_top_defects_distribution(client):
    d = client.get(f"{API}/defects/top", timeout=15).json()
    expected = [("Missing Bolt", 174, 41), ("Scratch", 119, 28),
                ("Misalignment", 81, 19), ("Wrong Assembly", 34, 8), ("Others", 16, 4)]
    for (name, count, pct), item in zip(expected, d["items"]):
        assert item["defect_type"] == name
        assert item["count"] == count
        assert item["percent"] == pct


@pytest.fixture(scope="module")
def recent_defects(client):
    return client.get(f"{API}/defects/recent?limit=3", timeout=15).json()


def test_recent_defects_count(recent_defects):
    assert len(recent_defects) == 3


def test_recent_defects_first(recent_defects):
    d = recent_defects[0]
    assert d["box_id"] == "BOX-05"
    assert d["defect_type"] == "Missing Bolt"
    assert d["location"] == "Bracket Area B"
    assert "10:42:31" in d["timestamp"]


def test_recent_defects_second(recent_defects):
    d = recent_defects[1]
    assert d["box_id"] == "BOX-02"
    assert d["defect_type"] == "Scratch"
    assert d["location"] == "Cover Left"
    assert "10:17:08" in d["timestamp"]


def test_recent_defects_third(recent_defects):
    d = recent_defects[2]
    assert d["box_id"] == "BOX-01"
    assert d["defect_type"] == "Misalignment"
    assert d["location"] == "Gear Position"
    assert "09:58:22" in d["timestamp"]


def test_defects_filter_by_type(client):
    items = client.get(f"{API}/defects?defect_type=Scratch&limit=200", timeout=15).json()
    assert len(items) > 0
    assert all(it["defect_type"] == "Scratch" for it in items)


def test_defects_filter_by_box(client):
    items = client.get(f"{API}/defects?box_id=BOX-01&limit=200", timeout=15).json()
    assert all(it["box_id"] == "BOX-01" for it in items)


def test_defects_filter_by_line(client):
    items = client.get(f"{API}/defects?line=Line 1 Engine Assy&limit=200", timeout=15).json()
    assert all(it["line"] == "Line 1 Engine Assy" for it in items)


# ------- Trend -------
def test_trend_labels(client):
    pts = client.get(f"{API}/trend?days=7", timeout=15).json()
    assert len(pts) == 7
    labels = [p["label"] for p in pts]
    assert labels == ["12/06", "13/06", "14/06", "15/06", "16/06", "17/06", "18/06"]


# ------- Traceability -------
def test_traceability(client):
    r = client.get(f"{API}/traceability/AHM-784521", timeout=15)
    assert r.status_code == 200
    d = r.json()
    assert d["product_id"] == "AHM-784521"
    assert len(d["stations"]) == 5
    assert len(d["defects"]) >= 1


# ------- Alerts -------
def test_alerts_list(client):
    items = client.get(f"{API}/alerts", timeout=15).json()
    assert len(items) >= 3


def test_alerts_unread_count(client):
    assert client.get(f"{API}/alerts/unread-count", timeout=15).json()["count"] > 0


def test_mark_alert_read(client):
    alerts = client.get(f"{API}/alerts", timeout=15).json()
    unread = [a for a in alerts if not a["read"]]
    assert unread, "Expected at least one unread alert"
    aid = unread[0]["id"]
    before = client.get(f"{API}/alerts/unread-count").json()["count"]
    pr = client.post(f"{API}/alerts/{aid}/read", timeout=15)
    assert pr.status_code == 200
    after = client.get(f"{API}/alerts/unread-count").json()["count"]
    assert after == before - 1


# ------- Reports -------
def test_reports_list(client):
    items = client.get(f"{API}/reports", timeout=15).json()
    assert len(items) >= 3
    formats = {it["format"] for it in items}
    assert {"PDF", "XLSX", "CSV"}.issubset(formats)


# ------- Analytics -------
def test_analytics_by_type(client):
    items = client.get(f"{API}/analytics/by-type", timeout=15).json()
    assert len(items) > 0
    assert "defect_type" in items[0] and "count" in items[0]


def test_analytics_by_line(client):
    items = client.get(f"{API}/analytics/by-line", timeout=15).json()
    assert len(items) > 0
    assert "line" in items[0] and "count" in items[0]
