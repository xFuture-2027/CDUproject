from sqlalchemy import Boolean, Column, DateTime, Float, Integer, JSON, String, Text
from sqlalchemy.sql import func

from .database import Base


class ThreatItem(Base):
    __tablename__ = "threat_items"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False, index=True)
    source_name = Column(String(100), nullable=False, index=True)
    source_type = Column(String(50), nullable=False, index=True)
    url = Column(String(500), nullable=True)
    content = Column(Text, nullable=False)
    summary = Column(Text, nullable=False)
    severity = Column(String(20), nullable=False, index=True)
    risk_score = Column(Float, nullable=False, index=True)
    confidence = Column(Float, nullable=False)
    published_at = Column(DateTime(timezone=True), nullable=False, index=True)
    sentiment = Column(String(20), nullable=False)
    status = Column(String(50), nullable=False, default="new", index=True)
    region = Column(String(100), nullable=False)
    actor = Column(String(100), nullable=False)
    malware_family = Column(String(100), nullable=False)
    recommended_action = Column(Text, nullable=False)
    alert = Column(Boolean, nullable=False, default=False, index=True)
    tags = Column(JSON, nullable=False, default=list)
    entities = Column(JSON, nullable=False, default=list)
    tactics = Column(JSON, nullable=False, default=list)
    iocs = Column(JSON, nullable=False, default=list)
    affected_industries = Column(JSON, nullable=False, default=list)
    compliance_mappings = Column(JSON, nullable=False, default=list)
    integrations = Column(JSON, nullable=False, default=list)
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(
        DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False
    )
