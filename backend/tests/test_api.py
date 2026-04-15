import sys
from pathlib import Path

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

import app.main as main_module
from app.database import Base, get_db
from app.main import app


@pytest.fixture
def client(tmp_path, monkeypatch):
    db_path = tmp_path / "cti_test.db"
    test_engine = create_engine(f"sqlite:///{db_path}", connect_args={"check_same_thread": False})
    testing_session_local = sessionmaker(autocommit=False, autoflush=False, bind=test_engine)

    monkeypatch.setattr(main_module, "engine", test_engine)
    monkeypatch.setattr(main_module, "SessionLocal", testing_session_local)

    def override_get_db():
        db = testing_session_local()
        try:
            yield db
        finally:
            db.close()

    app.dependency_overrides[get_db] = override_get_db

    with TestClient(app) as client:
        yield client

    app.dependency_overrides.clear()
    Base.metadata.drop_all(bind=test_engine)
    test_engine.dispose()


def test_health_endpoint(client):
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_seeded_overview(client):
    response = client.get("/api/overview")
    payload = response.json()

    assert response.status_code == 200
    assert payload["total_threats"] >= 6
    assert payload["active_alerts"] >= 1
    assert "security_report" in payload["source_breakdown"]


def test_ingest_and_update_threat_workflow(client):
    new_threat = {
        "title": "Managed service providers targeted by multi-stage phishing campaign",
        "source_name": "Analyst Submission",
        "source_type": "news",
        "url": "https://example.com/custom-threat",
        "content": (
            "Researchers observed phishing lures collecting credentials and abusing trusted remote access "
            "workflows. Indicators include CVE-2025-2000, IP 203.55.22.10, and domain "
            "secure-helpdesk-login.net."
        ),
        "published_at": "2026-04-08T11:00:00Z",
        "region": "Australia",
    }

    create_response = client.post("/api/threats", json=new_threat)
    created = create_response.json()

    assert create_response.status_code == 201
    assert "CVE-2025-2000" in created["iocs"]
    assert created["severity"] in {"medium", "high", "critical"}

    filter_response = client.get("/api/threats", params={"search": "managed service"})
    filtered = filter_response.json()

    assert filter_response.status_code == 200
    assert filtered["total"] >= 1

    update_response = client.patch(f"/api/threats/{created['id']}/status", json={"status": "investigating"})
    updated = update_response.json()

    assert update_response.status_code == 200
    assert updated["status"] == "investigating"
