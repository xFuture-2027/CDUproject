from datetime import datetime
from typing import Dict, List, Optional

from pydantic import BaseModel, ConfigDict, Field


class ThreatBase(BaseModel):
    title: str
    source_name: str
    source_type: str
    url: Optional[str] = None
    content: str
    published_at: datetime
    region: str = "Global"


class ThreatCreate(ThreatBase):
    pass


class ThreatRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    title: str
    source_name: str
    source_type: str
    url: Optional[str]
    content: str
    summary: str
    severity: str
    risk_score: float
    confidence: float
    published_at: datetime
    sentiment: str
    status: str
    region: str
    actor: str
    malware_family: str
    recommended_action: str
    alert: bool
    tags: List[str]
    entities: List[str]
    tactics: List[str]
    iocs: List[str]
    affected_industries: List[str]
    compliance_mappings: List[str]
    integrations: List[str]


class ThreatStatusUpdate(BaseModel):
    status: str = Field(..., pattern="^(new|investigating|mitigated|monitoring)$")


class ThreatFeedResponse(BaseModel):
    total: int
    items: List[ThreatRead]


class OverviewResponse(BaseModel):
    total_threats: int
    active_alerts: int
    average_risk_score: float
    high_severity_count: int
    source_breakdown: Dict[str, int]
    severity_breakdown: Dict[str, int]
    tactic_breakdown: Dict[str, int]
    industry_breakdown: Dict[str, int]
    recent_alerts: List[ThreatRead]


class AlertResponse(BaseModel):
    total: int
    items: List[ThreatRead]


class HuntResult(BaseModel):
    name: str
    description: str
    matched_threat_ids: List[int]
    matched_iocs: List[str]
    confidence: float


class ReportSection(BaseModel):
    title: str
    content: str


class ReportResponse(BaseModel):
    generated_at: datetime
    sections: List[ReportSection]


class ComplianceView(BaseModel):
    frameworks: Dict[str, int]
    recent_gaps: List[str]


class IntegrationView(BaseModel):
    supported_tools: List[str]
    recommended_actions: List[str]
