import re
from collections import Counter
from datetime import datetime, timezone
from typing import Dict, List, Optional, Pattern

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from .models import ThreatItem
from .seed_data import SEED_THREATS


IOC_PATTERNS = {
    "cve": re.compile(r"\bCVE-\d{4}-\d{4,7}\b", re.IGNORECASE),
    "ip": re.compile(r"\b(?:\d{1,3}\.){3}\d{1,3}\b"),
    "domain": re.compile(r"\b(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}\b"),
    "hash": re.compile(r"\b[a-fA-F0-9]{32,64}\b"),
}

TACTIC_KEYWORDS = {
    "Initial Access": ["phishing", "vpn", "public-facing", "exploit chain", "rdp"],
    "Credential Access": ["credential", "mfa", "password", "okta"],
    "Execution": ["payload", "execution", "downloader", "malware"],
    "Persistence": ["persistence", "scheduled task", "registry"],
    "Privilege Escalation": ["privilege escalation", "admin", "elevation"],
    "Lateral Movement": ["lateral movement", "pivot", "remote service"],
    "Exfiltration": ["exfiltration", "stolen data", "beacons"],
    "Impact": ["ransomware", "wiper", "encryption", "disruption"],
    "Defense Evasion": ["evasion", "disable", "trusted cloud", "spoof"],
}

TAG_KEYWORDS = {
    "Ransomware": ["ransomware", "encryption"],
    "Phishing": ["phishing", "spoof", "credential capture"],
    "Botnet": ["botnet", "c2", "command infrastructure"],
    "Supply Chain": ["supply-chain", "package", "registry", "build pipeline"],
    "Zero Day": ["zero-day", "exploit chain"],
    "Critical Infrastructure": ["energy", "ot", "ics", "infrastructure"],
}

INDUSTRY_KEYWORDS = {
    "Education": ["universities", "education"],
    "Financial Services": ["banks", "financial"],
    "Healthcare": ["healthcare", "hospital"],
    "Energy": ["energy", "ics", "ot"],
    "Technology": ["developer", "package", "build pipeline"],
    "Retail": ["retail"],
}

ACTOR_PATTERNS = [
    re.compile(r"\b(Storm Atlas|BlackTorch|EmberWolf)\b", re.IGNORECASE),
]

MALWARE_PATTERNS = [
    re.compile(r"\b(FrostErase|SilentHarvest)\b", re.IGNORECASE),
]

COMPLIANCE_MAP = {
    "Credential Access": "ISO 27001 A.5",
    "Initial Access": "NIST CSF Protect",
    "Impact": "NIS2 Incident Response",
    "Exfiltration": "GDPR Article 33",
    "Defense Evasion": "SOC 2 CC7",
}

INTEGRATIONS = {
    "Ransomware": "SIEM",
    "Phishing": "Email Gateway",
    "Botnet": "EDR",
    "Supply Chain": "SOAR",
    "Zero Day": "Vulnerability Scanner",
    "Critical Infrastructure": "OT Monitor",
}


def _extract_matches(pattern: Pattern[str], text: str) -> List[str]:
    return sorted(set(match.group(0) for match in pattern.finditer(text)))


def _contains_keyword(text: str, keyword: str) -> bool:
    pattern = re.compile(r"(?<!\w)" + re.escape(keyword.lower()) + r"(?!\w)")
    return bool(pattern.search(text))


def _match_keywords(mapping: Dict[str, List[str]], text: str) -> List[str]:
    lowered = text.lower()
    return [label for label, keywords in mapping.items() if any(_contains_keyword(lowered, keyword) for keyword in keywords)]


def _find_first(patterns: List[Pattern[str]], text: str, fallback: str) -> str:
    for pattern in patterns:
        match = pattern.search(text)
        if match:
            return match.group(1)
    return fallback


def enrich_payload(payload: dict) -> dict:
    text = payload["content"]
    title = payload["title"]
    combined = f"{title}. {text}"
    iocs = sorted(
        {
            *(_extract_matches(IOC_PATTERNS["cve"], combined)),
            *(_extract_matches(IOC_PATTERNS["ip"], combined)),
            *(_extract_matches(IOC_PATTERNS["domain"], combined)),
            *(_extract_matches(IOC_PATTERNS["hash"], combined)),
        }
    )
    tactics = _match_keywords(TACTIC_KEYWORDS, combined)
    tags = _match_keywords(TAG_KEYWORDS, combined)
    industries = _match_keywords(INDUSTRY_KEYWORDS, combined) or ["Cross-sector"]

    lowered = combined.lower()
    severity_score = 35
    if "zero-day" in lowered or "wiper" in lowered:
        severity_score += 30
    if "ransomware" in lowered or "critical infrastructure" in lowered:
        severity_score += 20
    if len(iocs) >= 3:
        severity_score += 10
    if "credential" in lowered or "exfiltration" in lowered:
        severity_score += 10

    risk_score = min(100.0, float(severity_score))
    if risk_score >= 80:
        severity = "critical"
    elif risk_score >= 65:
        severity = "high"
    elif risk_score >= 45:
        severity = "medium"
    else:
        severity = "low"

    confidence = min(0.98, round(0.55 + (0.05 * len(iocs)) + (0.04 * len(tactics)), 2))
    sentiment = "negative" if risk_score >= 45 else "neutral"
    actor = _find_first(ACTOR_PATTERNS, combined, "Unknown actor")
    malware_family = _find_first(MALWARE_PATTERNS, combined, "Unspecified malware")
    entities = sorted(set([actor, malware_family, payload["source_name"], *industries]))
    summary = combined.split(".")[0].strip() + "."
    compliance = sorted({COMPLIANCE_MAP[tactic] for tactic in tactics if tactic in COMPLIANCE_MAP})
    integrations = sorted({INTEGRATIONS[tag] for tag in tags if tag in INTEGRATIONS})
    alert = severity in {"high", "critical"}

    action_parts = [
        "Validate the indicators across SIEM and endpoint telemetry.",
        "Prioritize exposed assets and enforce containment for impacted accounts or hosts.",
    ]
    if "Phishing" in tags:
        action_parts.append("Block malicious domains and update email filtering policies.")
    if "Ransomware" in tags or "Impact" in tactics:
        action_parts.append("Confirm offline backups and isolate systems showing encryption behavior.")
    if "Zero Day" in tags:
        action_parts.append("Apply mitigations or emergency patches for the referenced vulnerability.")

    return {
        **payload,
        "summary": summary,
        "severity": severity,
        "risk_score": risk_score,
        "confidence": confidence,
        "sentiment": sentiment,
        "status": "new",
        "actor": actor,
        "malware_family": malware_family,
        "recommended_action": " ".join(action_parts),
        "alert": alert,
        "tags": tags or ["Emerging Threat"],
        "entities": entities,
        "tactics": tactics or ["Initial Access"],
        "iocs": iocs,
        "affected_industries": industries,
        "compliance_mappings": compliance or ["NIST CSF Detect"],
        "integrations": integrations or ["SIEM"],
    }


def seed_database(db: Session) -> None:
    existing = db.scalar(select(func.count()).select_from(ThreatItem))
    if existing:
        return

    for raw_item in SEED_THREATS:
        db.add(ThreatItem(**enrich_payload(raw_item)))
    db.commit()


def create_threat(db: Session, payload: dict) -> ThreatItem:
    threat = ThreatItem(**enrich_payload(payload))
    db.add(threat)
    db.commit()
    db.refresh(threat)
    return threat


def get_threats(
    db: Session,
    search: Optional[str] = None,
    source_type: Optional[str] = None,
    severity: Optional[str] = None,
    status: Optional[str] = None,
) -> List[ThreatItem]:
    stmt = select(ThreatItem).order_by(ThreatItem.published_at.desc())
    if search:
        like_term = f"%{search.lower()}%"
        stmt = stmt.where(
            func.lower(ThreatItem.title).like(like_term) | func.lower(ThreatItem.content).like(like_term)
        )
    if source_type:
        stmt = stmt.where(ThreatItem.source_type == source_type)
    if severity:
        stmt = stmt.where(ThreatItem.severity == severity)
    if status:
        stmt = stmt.where(ThreatItem.status == status)
    return list(db.scalars(stmt))


def get_overview(db: Session) -> dict:
    threats = get_threats(db)
    total = len(threats)
    alerts = [item for item in threats if item.alert]
    source_breakdown = dict(Counter(item.source_type for item in threats))
    severity_breakdown = dict(Counter(item.severity for item in threats))
    tactic_breakdown = dict(Counter(tactic for item in threats for tactic in item.tactics))
    industry_breakdown = dict(Counter(industry for item in threats for industry in item.affected_industries))
    average_risk = round(sum(item.risk_score for item in threats) / total, 1) if total else 0.0

    return {
        "total_threats": total,
        "active_alerts": len(alerts),
        "average_risk_score": average_risk,
        "high_severity_count": sum(item.severity in {"high", "critical"} for item in threats),
        "source_breakdown": source_breakdown,
        "severity_breakdown": severity_breakdown,
        "tactic_breakdown": tactic_breakdown,
        "industry_breakdown": industry_breakdown,
        "recent_alerts": alerts[:5],
    }


def build_hunt_results(db: Session) -> List[dict]:
    threats = get_threats(db)
    hunts = []

    ransomware_items = [item for item in threats if "Ransomware" in item.tags or "Impact" in item.tactics]
    hunts.append(
        {
            "name": "Ransomware Footprint Hunt",
            "description": "Trace suspicious encryption, privilege escalation, and lateral movement activity.",
            "matched_threat_ids": [item.id for item in ransomware_items],
            "matched_iocs": sorted({ioc for item in ransomware_items for ioc in item.iocs})[:10],
            "confidence": 0.91 if ransomware_items else 0.35,
        }
    )

    phishing_items = [item for item in threats if "Phishing" in item.tags or "Credential Access" in item.tactics]
    hunts.append(
        {
            "name": "Credential Theft Hunt",
            "description": "Correlate phishing lures, MFA bypass references, and suspicious login infrastructure.",
            "matched_threat_ids": [item.id for item in phishing_items],
            "matched_iocs": sorted({ioc for item in phishing_items for ioc in item.iocs})[:10],
            "confidence": 0.86 if phishing_items else 0.32,
        }
    )

    supply_chain_items = [item for item in threats if "Supply Chain" in item.tags]
    hunts.append(
        {
            "name": "Software Supply Chain Hunt",
            "description": "Identify malicious package behavior and beaconing from build systems.",
            "matched_threat_ids": [item.id for item in supply_chain_items],
            "matched_iocs": sorted({ioc for item in supply_chain_items for ioc in item.iocs})[:10],
            "confidence": 0.79 if supply_chain_items else 0.29,
        }
    )
    return hunts


def build_report(db: Session) -> dict:
    overview = get_overview(db)
    top_severity = max(overview["severity_breakdown"], key=overview["severity_breakdown"].get, default="unknown")
    top_tactic = max(overview["tactic_breakdown"], key=overview["tactic_breakdown"].get, default="unknown")
    top_industry = max(
        overview["industry_breakdown"], key=overview["industry_breakdown"].get, default="cross-sector"
    )
    sections = [
        {
            "title": "Executive Summary",
            "content": (
                f"The platform is tracking {overview['total_threats']} intelligence items with "
                f"{overview['active_alerts']} active alerts. The dominant severity level is {top_severity}."
            ),
        },
        {
            "title": "Operational Focus",
            "content": (
                f"Most activity clusters around {top_tactic}. Analysts should prioritize organizations in the "
                f"{top_industry} sector and validate controls mapped to alerting workflows."
            ),
        },
        {
            "title": "Immediate Actions",
            "content": (
                "Review high-confidence indicators in SIEM/EDR, confirm containment playbooks, and share "
                "observations with sector partners or internal responders."
            ),
        },
    ]
    return {"generated_at": datetime.now(timezone.utc), "sections": sections}


def get_compliance_view(db: Session) -> dict:
    threats = get_threats(db)
    frameworks = Counter(mapping for item in threats for mapping in item.compliance_mappings)
    gaps = []
    if any("Credential Access" in item.tactics for item in threats):
        gaps.append("Strengthen MFA resilience and privileged access monitoring.")
    if any("Impact" in item.tactics for item in threats):
        gaps.append("Validate incident response, backup recovery, and business continuity controls.")
    if any("Supply Chain" in item.tags for item in threats):
        gaps.append("Extend software supplier assurance and build pipeline integrity reviews.")

    return {"frameworks": dict(frameworks), "recent_gaps": gaps or ["No major gaps detected from current feed."]}


def get_integration_view(db: Session) -> dict:
    threats = get_threats(db)
    tools = sorted({tool for item in threats for tool in item.integrations})
    recommendations = [
        "Forward high and critical alerts to SIEM for triage enrichment.",
        "Push IOC sets to EDR, email gateways, and firewall blocklists.",
        "Map threat tactics to SOAR playbooks for automated containment.",
    ]
    if any(item.source_type == "collaboration" for item in threats):
        recommendations.append("Export relevant sightings to collaboration channels or sector sharing groups.")
    return {"supported_tools": tools, "recommended_actions": recommendations}
