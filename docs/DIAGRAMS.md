# CTI Platform Diagrams

This file contains the core diagrams referenced by the report template. They are written in Mermaid so they can be rendered in Markdown-compatible tools or copied into diagram editors as needed.

## 1. Use Case Diagram

```mermaid
flowchart LR
    Analyst([Security Analyst])
    Lead([SOC Lead])
    Feed([External Feeds])

    subgraph Platform["CTI Platform"]
        UC1([Collect threat data])
        UC2([Enrich and score threat items])
        UC3([Review dashboard and alerts])
        UC4([Search and hunt indicators])
        UC5([Update investigation status])
        UC6([Generate reports])
        UC7([Review compliance impact])
        UC8([Share findings with stakeholders])
    end

    Feed --> UC1
    Analyst --> UC3
    Analyst --> UC4
    Analyst --> UC5
    Analyst --> UC7
    Lead --> UC6
    Lead --> UC8
    UC1 --> UC2
    UC2 --> UC3
    UC2 --> UC7
```

## 2. Sequence Diagram

```mermaid
sequenceDiagram
    participant Source as Threat Source
    participant API as FastAPI Backend
    participant NLP as Enrichment Service
    participant DB as SQLite Database
    participant Alert as Alert Engine
    participant UI as React Dashboard

    Source->>API: POST /api/threats
    API->>NLP: Extract IOCs, tactics, tags, severity
    NLP-->>API: Enriched threat object
    API->>DB: Persist threat item
    API->>Alert: Evaluate severity and confidence
    Alert-->>DB: Mark alert flag
    UI->>API: GET /api/overview, /api/threats, /api/alerts
    API-->>UI: Aggregated intelligence and alert data
```

## 3. Class Diagram

```mermaid
classDiagram
    class ThreatItem {
        +int id
        +string title
        +string source_name
        +string source_type
        +string content
        +string summary
        +string severity
        +float risk_score
        +float confidence
        +string status
        +bool alert
        +list tags
        +list tactics
        +list iocs
    }

    class ThreatCreate {
        +string title
        +string source_name
        +string source_type
        +string content
        +datetime published_at
        +string region
    }

    class ThreatService {
        +enrich_payload(payload)
        +create_threat(db, payload)
        +get_threats(db, filters)
        +get_overview(db)
        +build_hunt_results(db)
        +build_report(db)
    }

    class CTIApi {
        +list_threats()
        +ingest_threat()
        +update_threat_status()
        +alerts()
        +hunts()
        +reports()
    }

    ThreatCreate --> ThreatService : input to
    ThreatService --> ThreatItem : creates
    CTIApi --> ThreatService : calls
```

## 4. E-R Diagram

```mermaid
erDiagram
    THREAT_ITEM {
        int id PK
        string title
        string source_name
        string source_type
        string url
        text content
        text summary
        string severity
        float risk_score
        float confidence
        datetime published_at
        string sentiment
        string status
        string region
        string actor
        string malware_family
        text recommended_action
        boolean alert
        json tags
        json entities
        json tactics
        json iocs
        json affected_industries
        json compliance_mappings
        json integrations
    }
```

## 5. Activity Diagram

```mermaid
flowchart TD
    A[Receive threat item] --> B{Source valid?}
    B -- No --> C[Reject item and log issue]
    B -- Yes --> D[Normalize content]
    D --> E[Extract entities and IOCs]
    E --> F[Map tactics, industries, and tags]
    F --> G[Calculate severity and confidence]
    G --> H[Persist threat item]
    H --> I{High or critical severity?}
    I -- Yes --> J[Raise alert and display in dashboard]
    I -- No --> K[Store for monitoring and hunting]
    J --> L[Analyst triage]
    K --> L[Analyst search and review]
    L --> M[Update status and reporting outputs]
```

## 6. System Architecture Diagram

```mermaid
flowchart LR
    subgraph Sources["Threat Intelligence Sources"]
        RSS["News and security reports"]
        Social["Social media monitoring"]
        Shared["Collaboration and partner feeds"]
    end

    subgraph Frontend["Frontend"]
        UI["React/Vite dashboard"]
    end

    subgraph Backend["Backend"]
        API["FastAPI REST API"]
        Service["Enrichment and analytics service"]
        Report["Alerting, hunting, reporting"]
    end

    subgraph Data["Data Layer"]
        DB["SQLite threat store"]
    end

    RSS --> API
    Social --> API
    Shared --> API
    UI --> API
    API --> Service
    Service --> Report
    Service --> DB
    Report --> DB
    API --> DB
    Report --> UI
```
