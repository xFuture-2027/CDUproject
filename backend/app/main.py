from contextlib import asynccontextmanager
from typing import List, Optional

from fastapi import Depends, FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from .database import Base, SessionLocal, engine, get_db
from .models import ThreatItem
from .schemas import (
    AlertResponse,
    ComplianceView,
    HuntResult,
    IntegrationView,
    OverviewResponse,
    ReportResponse,
    ThreatCreate,
    ThreatFeedResponse,
    ThreatRead,
    ThreatStatusUpdate,
)
from .services import (
    build_hunt_results,
    build_report,
    create_threat,
    get_compliance_view,
    get_integration_view,
    get_overview,
    get_threats,
    seed_database,
)


@asynccontextmanager
async def lifespan(_: FastAPI):
    Base.metadata.create_all(bind=engine)
    with SessionLocal() as db:
        seed_database(db)
    yield


app = FastAPI(
    title="CTI Platform API",
    version="1.0.0",
    description="Cyber Threat Intelligence platform backend with ingestion, enrichment, alerts, and reporting.",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
def healthcheck():
    return {"status": "ok"}


@app.get("/api/threats", response_model=ThreatFeedResponse)
def list_threats(
    search: Optional[str] = None,
    source_type: Optional[str] = Query(default=None),
    severity: Optional[str] = Query(default=None),
    status: Optional[str] = Query(default=None),
    db: Session = Depends(get_db),
):
    items = get_threats(db, search=search, source_type=source_type, severity=severity, status=status)
    return {"total": len(items), "items": items}


@app.post("/api/threats", response_model=ThreatRead, status_code=201)
def ingest_threat(payload: ThreatCreate, db: Session = Depends(get_db)):
    return create_threat(db, payload.model_dump())


@app.post("/api/ingest/seed")
def seed_ingestion(db: Session = Depends(get_db)):
    seed_database(db)
    return {"status": "seeded"}


@app.patch("/api/threats/{threat_id}/status", response_model=ThreatRead)
def update_threat_status(threat_id: int, payload: ThreatStatusUpdate, db: Session = Depends(get_db)):
    threat = db.get(ThreatItem, threat_id)
    if not threat:
        raise HTTPException(status_code=404, detail="Threat not found")
    threat.status = payload.status
    db.commit()
    db.refresh(threat)
    return threat


@app.get("/api/overview", response_model=OverviewResponse)
def overview(db: Session = Depends(get_db)):
    return get_overview(db)


@app.get("/api/alerts", response_model=AlertResponse)
def alerts(db: Session = Depends(get_db)):
    items = [item for item in get_threats(db) if item.alert]
    return {"total": len(items), "items": items}


@app.get("/api/hunts", response_model=List[HuntResult])
def hunts(db: Session = Depends(get_db)):
    return build_hunt_results(db)


@app.get("/api/reports", response_model=ReportResponse)
def reports(db: Session = Depends(get_db)):
    return build_report(db)


@app.get("/api/compliance", response_model=ComplianceView)
def compliance(db: Session = Depends(get_db)):
    return get_compliance_view(db)


@app.get("/api/integrations", response_model=IntegrationView)
def integrations(db: Session = Depends(get_db)):
    return get_integration_view(db)
