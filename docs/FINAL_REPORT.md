# PRT581 Principles Of Software Systems Project Report

## Topic Name

Cyber Threat Intelligence Platform

## Submitted By

- Group Number: `[Replace with group number]`
- Name: `[Replace with student name]`, ID: `[Replace with student ID]`
- Name: `[Replace with student name]`, ID: `[Replace with student ID]`
- Name: `[Replace with student name]`, ID: `[Replace with student ID]`
- Name: `[Replace with student name]`, ID: `[Replace with student ID]`

## Submitted To

- Lecturer Name: `[Replace with lecturer name]`
- Institution: Charles Darwin University, Faculty of Science and Technology
- Submission Date: `08 April 2026`

## Abstract

This project presents a Cyber Threat Intelligence (CTI) Platform that aggregates and analyzes cyber threat information from multiple unstructured sources, including news reports, social media monitoring, partner feeds, and security advisories. The system was designed to help security analysts identify emerging threats earlier, assess their severity, and respond through a unified dashboard. The platform uses a Python FastAPI backend and a React/Vite frontend. A lightweight enrichment pipeline extracts indicators of compromise, tactics, threat tags, affected industries, and response recommendations from free-text content. The solution also generates alert views, threat-hunting packages, compliance mappings, and executive-style report summaries. The project demonstrates the feasibility of building a practical CTI workflow with open-source technologies while leaving clear extension points for production connectors, authentication, and deeper machine learning.

## Ethical Consideration

- Followed open-source development practices and documented design decisions clearly.
- Avoided handling live sensitive customer data by using seeded and mock intelligence items during development.
- Focused on defensive cybersecurity use cases only.
- Designed the platform to support analyst awareness, incident readiness, and responsible information sharing.

## Table Of Contents

1. Introduction
2. The Scope of the Work
3. Software Requirements
4. Software Design
5. Test Plans
6. Appendix
7. References

## 1. Introduction

`[Section Author: Replace with contributor name]`

### 1.1 Project Overview

The goal of the project is to develop a software platform that continuously collects threat intelligence from heterogeneous sources and transforms unstructured text into operationally useful intelligence. Security teams often receive fragmented information from blogs, advisories, social media posts, and shared feeds. The CTI platform centralizes that information, enriches it into consistent threat records, and displays it through a dashboard that supports triage, threat hunting, reporting, and compliance review.

### 1.2 Project Deliverables

- A FastAPI backend for ingestion, enrichment, search, alerts, hunting, reporting, and compliance views
- A React/Vite frontend dashboard for analysts and team leads
- Seed threat intelligence data covering multiple source categories
- A report-ready design and documentation package
- Mermaid diagrams for system behavior and software design
- Figma-ready SVG mockups for the user interface
- Automated backend smoke tests and verified frontend production build output

### 1.3 Feasibility Study

#### 1.3.1 Technical Feasibility

The project is technically feasible because it relies on proven and well-documented technologies. FastAPI provides a lightweight and high-performance backend framework for RESTful APIs. React and Vite enable a responsive and modular frontend. SQLite is suitable for the current MVP because the initial data volume is small and the focus is on demonstrating core CTI workflows rather than large-scale distributed storage. Rule-based extraction was chosen instead of a heavy ML stack to ensure the platform remains understandable, runnable offline, and easy to demonstrate in an academic setting.

#### 1.3.2 Financial Feasibility

The MVP can be delivered at very low cost because the primary stack is open source.

| Cost Area | Estimated Cost | Notes |
| --- | ---: | --- |
| FastAPI, React, Vite, SQLAlchemy | $0 | Open-source software |
| Local development machine | Existing resource | No added procurement required |
| Hosting for MVP demo | Low | Can run locally or on a small cloud instance |
| Threat feed subscriptions | Optional future cost | Not required for seeded/demo mode |
| Design and documentation tools | Low to $0 | SVG mockups can be imported to Figma |

## 2. The Scope Of The Work

`[Section Author: Replace with contributor name]`

### 2.1 Benefits And Limitations

#### Benefits

- Centralizes diverse threat intelligence into a single analyst view
- Converts unstructured text into consistent records with severity and IOC extraction
- Helps triage critical events faster through alerting and risk scoring
- Supports threat hunting, reporting, and compliance visibility
- Provides a clear base for future connector and authentication enhancements

#### Limitations

- Current intelligence sources are seeded or manually submitted rather than live API integrations
- NLP enrichment is rule-based and not yet backed by trained models
- SQLite is appropriate for an MVP, but not for high-volume enterprise concurrency
- Authentication and role-based access control are future enhancements

### 2.2 Roles And Responsibilities

| Role | Responsibility |
| --- | --- |
| Project Manager | Tracks milestones, scope, and submission readiness |
| Backend Developer | Builds ingestion, enrichment, persistence, and API endpoints |
| Frontend Developer | Builds dashboard, analyst workflow UI, and responsive layout |
| QA and Documentation Lead | Prepares test cases, report content, screenshots, and appendix |

### 2.3 Tools And Techniques

| Category | Selection |
| --- | --- |
| Programming language | Python and JavaScript |
| Backend framework | FastAPI |
| ORM and persistence | SQLAlchemy with SQLite |
| Frontend framework | React with Vite |
| Version control | Git-ready project structure |
| Design documentation | Markdown, Mermaid, SVG mockups |
| Testing | Pytest smoke tests, API verification, frontend production build |
| Security knowledge base | MITRE ATT&CK mappings and control-aligned reporting |

## 3. Software Requirements

`[Section Author: Replace with contributor name]`

### 3.1 Product Use Cases

#### 3.1.1 Use Case Diagrams

The system use case diagram is provided in [DIAGRAMS.md](./DIAGRAMS.md).

#### 3.1.2 Product Use Cases

| Use Case | Primary Actor | Description |
| --- | --- | --- |
| Collect threat data | System / Feed | Accepts intelligence from reports, social sources, and manual submissions |
| Enrich threat item | System | Extracts IOCs, tactics, severity, confidence, and recommended actions |
| Review dashboard | Security Analyst | Views metrics, alerts, trends, and threat feed updates |
| Threat hunting | Security Analyst | Searches intelligence and reviews hunt packages for suspicious patterns |
| Status update | Security Analyst | Marks threats as new, investigating, monitoring, or mitigated |
| Reporting | SOC Lead | Reviews executive summaries and operational recommendations |
| Compliance review | Security Analyst / Lead | Reviews mapped frameworks and defensive gaps |

### 3.2 Functional Requirements

| ID | Requirement |
| --- | --- |
| FR-1 | The system shall accept threat items with title, source, content, region, and publication date. |
| FR-2 | The system shall extract indicators such as CVEs, IP addresses, domains, and hashes from unstructured text. |
| FR-3 | The system shall score each threat with a severity level and risk score. |
| FR-4 | The system shall classify threats by tags, tactics, industries, and recommended actions. |
| FR-5 | The system shall expose APIs for overview, feed listing, alerts, hunt packages, reports, compliance, and integrations. |
| FR-6 | The system shall allow analysts to search and filter threats. |
| FR-7 | The system shall allow analysts to update investigation status. |
| FR-8 | The system shall display alerts and summary metrics on the dashboard. |
| FR-9 | The system shall generate report summary sections from the intelligence dataset. |
| FR-10 | The system shall provide mock intelligence data for demonstration when live feeds are unavailable. |

### 3.3 Non-Functional Requirements

#### 3.3.1 Performance Requirements

- The API should respond quickly for a seeded MVP dataset under local execution.
- The dashboard should load all summary panels through parallel API calls.
- Build output should compile successfully for a production frontend bundle.

#### 3.3.2 Maintenance And Support Requirements

- Code should remain modular and separated into database, models, schemas, services, and UI layers.
- Documentation should allow another student to run and explain the system.
- The architecture should support future replacement of the enrichment engine.

#### 3.3.3 Security Requirements

- Input validation should be enforced through Pydantic schemas.
- The platform should avoid executing untrusted feed content.
- Future versions should add authentication, authorization, and audit logging.

#### 3.3.4 Scalability Requirements

- The service layer should support replacement of SQLite with PostgreSQL or another production database.
- Feed collection should be extensible toward asynchronous workers and scheduled pipelines.
- The UI should remain usable as source categories and threat volume grow.

#### 3.3.5 Legal Requirements

- The platform should use threat intelligence responsibly and for defensive security only.
- Future deployments should consider privacy, retention, and jurisdictional controls.
- Compliance mapping should align with recognized frameworks such as NIST, ISO 27001, GDPR, and NIS2.

### 3.4 Milestones

| Milestone | Status |
| --- | --- |
| Define project scope and stack | Completed |
| Scaffold backend API and data model | Completed |
| Implement enrichment and reporting logic | Completed |
| Build analyst dashboard frontend | Completed |
| Verify backend and frontend build | Completed |
| Prepare final documentation, diagrams, and mockups | Completed |

### 3.5 Risks And Contingencies

| Risk | Impact | Contingency |
| --- | --- | --- |
| Live threat feeds unavailable | Medium | Use seeded intelligence and manual ingestion |
| Rule-based NLP misses context | Medium | Document assumptions and provide extension path to ML models |
| Database scale limits | Medium | Migrate from SQLite to PostgreSQL in the next iteration |
| UI changes late in project | Low | Use modular cards and reusable components |
| Security misuse of CTI content | Medium | Keep dataset simulated and emphasize defensive use |

### 3.6 Operating Environment

| Layer | Environment |
| --- | --- |
| Development OS | macOS or Linux |
| Backend runtime | Python 3.9+ |
| Frontend runtime | Node.js and npm |
| API server | Uvicorn |
| Browser | Modern Chromium, Firefox, or Safari |
| Database | SQLite for MVP |

### 3.7 Assumptions And Dependencies

- The MVP will be demonstrated using seeded and manually ingested threat data.
- Analysts access the system through a modern browser on a trusted network.
- Backend and frontend are run locally during academic evaluation.
- The project depends on FastAPI, SQLAlchemy, React, and Vite.

## 4. Software Design

`[Section Author: Replace with contributor name]`

### 4.1 Design Overview

The system follows a layered web application architecture:

- Presentation layer: React dashboard
- API layer: FastAPI endpoints
- Service layer: enrichment, aggregation, alerts, hunting, reporting
- Data layer: SQLite persistence through SQLAlchemy

The required diagrams are provided in [DIAGRAMS.md](./DIAGRAMS.md), including:

- Use case diagram
- Sequence diagram
- Class diagram
- E-R diagram
- Activity diagram
- System architecture diagram

### 4.2 System Architecture Design

#### 4.2.1 Chosen System Architecture

The chosen architecture is a layered client-server model. It is appropriate because the frontend and backend can evolve independently while sharing a stable REST API. The service layer keeps business logic separate from routing and storage details, making the application easier to test and extend.

#### 4.2.2 Chosen Design Pattern

The project uses a service-oriented layered pattern:

- Routes in `main.py` coordinate HTTP behavior
- Schemas in `schemas.py` validate inputs and outputs
- Models in `models.py` define persistent structures
- Services in `services.py` encapsulate enrichment and analysis logic

This improves maintainability because changes to extraction logic or reporting do not require redesigning the whole API surface.

#### 4.2.3 Alternative Design Pattern

An event-driven pipeline would be a strong future alternative. That design would place ingestion, NLP enrichment, alerting, and reporting onto asynchronous workers and queues, which would better support continuous feed ingestion at scale.

### 4.3 User Interface Design

The interface emphasizes fast analyst scanning, visual severity prioritization, and low-friction filtering. The final visual direction uses a cyber command-center aesthetic with neon cyan and signal-green highlights, grid overlays, terminal-style metadata, and high-contrast threat cards to reinforce the CTI use case. The project includes three Figma-ready SVG mockups:

#### 4.3.1 Dashboard Mockup

![CTI dashboard mockup](./mockups/cti-dashboard-mockup.svg)

Objects and actions:

- Summary cards show indexed threats, active alerts, risk averages, and high-severity totals
- Severity and source panels highlight signal concentration through chart-based visualizations
- Threat feed rows support severity review and workflow status updates
- Filters allow searching and narrowing by severity
- The command header and priority signal panel emphasize operational urgency and analyst focus

#### 4.3.2 Investigation Workspace Mockup

![CTI investigation mockup](./mockups/cti-investigation-mockup.svg)

Objects and actions:

- Analysts can inspect the selected threat, related IOCs, tactics, and recommended actions
- The workspace groups timeline, evidence, status, and notes
- The layout supports triage and follow-up work using a command-console presentation

#### 4.3.3 Reporting And Sharing Mockup

![CTI reporting mockup](./mockups/cti-reporting-mockup.svg)

Objects and actions:

- Team leads can review executive summary blocks and distribution metrics
- The screen supports export and stakeholder-oriented communication
- Compliance and integration summaries remain visible for decision-making
- The visual language stays consistent with the live dashboard for a unified analyst experience

Further import and editing guidance is provided in [FIGMA_HANDOFF.md](./FIGMA_HANDOFF.md).

The project also includes a dedicated `Viva Guide` screen inside the web application. That screen summarizes project criteria coverage, keywords, likely viva questions, and official references so the software itself can support the oral presentation.

## 5. Test Plans

`[Section Author: Replace with contributor name]`

### 5.1 Features To Be Tested / Not To Be Tested

#### Features To Be Tested

- Backend health endpoint
- Seeded overview generation
- Threat ingestion and enrichment
- Threat search and filter behavior
- Threat status updates
- Frontend production build

#### Features Not To Be Tested In This MVP

- Live third-party threat feed integrations
- Authentication and authorization
- Large-scale concurrency behavior
- Mobile-responsive pixel-perfect QA

### 5.2 Pass/Fail Criteria

- A test passes if the expected API status code, response structure, or build output is produced.
- A test fails if an endpoint crashes, returns invalid data, or the frontend does not compile.

### 5.3 Approach

The test approach combines automated backend smoke tests with runtime verification and frontend build validation. Pytest is used for backend API workflows, while Vite production build verification ensures the frontend compiles successfully.

### 5.4 Testing Materials

| Item | Purpose |
| --- | --- |
| Python virtual environment | Backend execution |
| Node.js and npm | Frontend build verification |
| Pytest | Automated backend tests |
| FastAPI TestClient | Endpoint testing |
| Seed threat dataset | Stable, repeatable test content |

### 5.5 Test Cases

#### 5.5.1 Test Case 1

| Field | Value |
| --- | --- |
| Test ID | TC-01 |
| Name | Health endpoint responds correctly |
| Input | `GET /api/health` |
| Expected Result | HTTP 200 and `{"status":"ok"}` |

#### 5.5.2 Test Case 2

| Field | Value |
| --- | --- |
| Test ID | TC-02 |
| Name | Seeded overview is available |
| Input | `GET /api/overview` |
| Expected Result | Threat totals, alert counts, and source breakdown are returned |

#### 5.5.3 Test Case 3

| Field | Value |
| --- | --- |
| Test ID | TC-03 |
| Name | Threat ingestion enriches indicators |
| Input | `POST /api/threats` with phishing payload |
| Expected Result | Created threat includes extracted IOC values and severity |

#### 5.5.4 Test Case 4

| Field | Value |
| --- | --- |
| Test ID | TC-04 |
| Name | Threat status can be updated |
| Input | `PATCH /api/threats/{id}/status` |
| Expected Result | Stored threat status becomes `investigating` |

#### 5.5.5 Test Case 5

| Field | Value |
| --- | --- |
| Test ID | TC-05 |
| Name | Frontend production build succeeds |
| Input | `npm run build` |
| Expected Result | Vite outputs compiled assets in `frontend/dist` |

### 5.6 Testing Results

| Test ID | Result | Evidence |
| --- | --- | --- |
| TC-01 | Passed | Automated backend test |
| TC-02 | Passed | Automated backend test |
| TC-03 | Passed | Automated backend test |
| TC-04 | Passed | Automated backend test |
| TC-05 | Passed | Verified through successful Vite production build |

### 5.7 Conclusion

The CTI platform MVP satisfies its main functional goals for ingestion, enrichment, dashboard presentation, reporting, and basic workflow updates. The project is suitable as a demonstrable academic system and provides a strong base for future production-style enhancements.

### 5.8 Recommendation

- Add live RSS, social API, and report ingestion connectors
- Introduce authentication, RBAC, and audit logging
- Upgrade enrichment from rule-based extraction to model-assisted NLP
- Add persistent analyst collaboration records and export features
- Move to PostgreSQL and background jobs for scale

## 6. Appendix

### Appendix A. Key Endpoints

- `GET /api/health`
- `GET /api/threats`
- `POST /api/threats`
- `PATCH /api/threats/{id}/status`
- `GET /api/overview`
- `GET /api/alerts`
- `GET /api/hunts`
- `GET /api/reports`
- `GET /api/compliance`
- `GET /api/integrations`

### Appendix B. Example Threat Submission

```json
{
  "title": "Managed service providers targeted by multi-stage phishing campaign",
  "source_name": "Analyst Submission",
  "source_type": "news",
  "url": "https://example.com/custom-threat",
  "content": "Researchers observed phishing lures collecting credentials and abusing trusted remote access workflows. Indicators include CVE-2025-2000, IP 203.55.22.10, and domain secure-helpdesk-login.net.",
  "published_at": "2026-04-08T11:00:00Z",
  "region": "Australia"
}
```

### Appendix C. Supporting Project Files

- [README.md](../README.md)
- [DIAGRAMS.md](./DIAGRAMS.md)
- [FIGMA_HANDOFF.md](./FIGMA_HANDOFF.md)
- [VIVA_GUIDE.md](./VIVA_GUIDE.md)
- [backend/tests/test_api.py](../backend/tests/test_api.py)

## 7. References

1. FastAPI, "FastAPI Documentation." [Online]. Available: [https://fastapi.tiangolo.com/](https://fastapi.tiangolo.com/).
2. React, "React Documentation." [Online]. Available: [https://react.dev/](https://react.dev/).
3. Vite, "Vite Documentation." [Online]. Available: [https://vite.dev/guide/](https://vite.dev/guide/).
4. SQLAlchemy, "SQLAlchemy Documentation." [Online]. Available: [https://www.sqlalchemy.org/](https://www.sqlalchemy.org/).
5. MITRE, "MITRE ATT&CK." [Online]. Available: [https://attack.mitre.org/](https://attack.mitre.org/).
6. NIST, "Cybersecurity Framework." [Online]. Available: [https://www.nist.gov/cyberframework](https://www.nist.gov/cyberframework).
7. OWASP, "Application Security Verification Standard." [Online]. Available: [https://owasp.org/www-project-application-security-verification-standard/](https://owasp.org/www-project-application-security-verification-standard/).
8. CISA, "Cybersecurity Advisories." [Online]. Available: [https://www.cisa.gov/news-events/cybersecurity-advisories](https://www.cisa.gov/news-events/cybersecurity-advisories).
