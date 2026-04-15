export const vivaSections = [
  {
    id: "criteria",
    title: "Project Criteria Coverage",
    description: "How the web application maps to the original CTI platform requirements.",
    items: [
      {
        term: "Data Collection",
        definition:
          "The platform collects threat records from seeded feeds and manual submissions through the threat ingestion workflow.",
        vivaTip:
          "Explain that the MVP demonstrates the collection pipeline with extensible connectors for future live news, social, and report ingestion.",
        reportSection: "1.2, 3.2, 4.2",
      },
      {
        term: "Data Processing and Analysis",
        definition:
          "The backend enriches free-text content into structured threat objects using IOC extraction, tactic mapping, severity scoring, and response recommendations.",
        vivaTip:
          "Mention that this is the NLP-style core of the project because it transforms unstructured text into analyst-friendly intelligence.",
        reportSection: "1.1, 3.2, 4.2",
      },
      {
        term: "Threat Intelligence Feed Integration",
        definition:
          "The application normalizes multiple source types such as news, social media, security reports, partner feeds, and collaboration feeds into one feed view.",
        vivaTip:
          "Clarify that the current version demonstrates feed integration logically, while production connectors are listed as future work.",
        reportSection: "2.1, 3.2, 5.8",
      },
      {
        term: "Alerting and Notification",
        definition:
          "High-risk items are surfaced in the alert center and dashboard using severity, risk score, and confidence-based enrichment outputs.",
        vivaTip:
          "Say that the MVP focuses on in-app alert visibility; push notifications can be added later through email, Slack, or SOAR integrations.",
        reportSection: "3.2, 4.3",
      },
      {
        term: "Dashboard and Reporting",
        definition:
          "The dashboard summarizes metrics, trends, charts, recent alerts, and executive report sections for quick situational awareness.",
        vivaTip:
          "Point out that this supports both analyst triage and management reporting, which broadens the system’s usefulness.",
        reportSection: "1.2, 4.3, 5.5",
      },
      {
        term: "Threat Hunting",
        definition:
          "The platform builds hunt packages from observed tactics and indicators to support proactive investigation.",
        vivaTip:
          "Use this to explain the difference between reactive alert triage and proactive threat hunting.",
        reportSection: "3.2, 4.3",
      },
      {
        term: "Collaboration and Information Sharing",
        definition:
          "Collaboration feeds and report outputs support shared awareness between analysts, leads, and partner communities.",
        vivaTip:
          "Explain that collaboration in this MVP is represented by shared-source ingestion and management-ready summaries.",
        reportSection: "2.1, 2.2, 4.3",
      },
      {
        term: "Integration with Security Tools",
        definition:
          "The integrations page highlights where IOC sets and alerts can be forwarded to tools such as SIEM, EDR, SOAR, email gateways, and OT monitoring.",
        vivaTip:
          "Stress that the architecture already models the integration points even if full enterprise connectors are outside MVP scope.",
        reportSection: "1.2, 3.2, 4.2",
      },
      {
        term: "Compliance and Regulation",
        definition:
          "Threats are mapped to frameworks and control themes so analysts can relate technical activity to governance requirements.",
        vivaTip:
          "This is a strong viva point because it shows the system is useful to both technical and compliance stakeholders.",
        reportSection: "3.3.5, 4.3",
      },
    ],
  },
  {
    id: "cti",
    title: "CTI Keywords",
    description: "Core cybersecurity intelligence terms that are likely to come up in a viva.",
    items: [
      {
        term: "CTI",
        definition:
          "Cyber Threat Intelligence is the collection, processing, and analysis of threat information to support defensive decision-making.",
        vivaTip:
          "Give a practical answer: CTI turns scattered threat data into actionable intelligence for prevention, detection, and response.",
        reportSection: "Abstract, 1.1",
      },
      {
        term: "IOC",
        definition:
          "An Indicator of Compromise is an observable artifact such as an IP address, domain, file hash, or CVE reference linked to suspicious activity.",
        vivaTip:
          "Use an example from the project like a CVE, IP, or suspicious domain extracted from a threat record.",
        reportSection: "3.2, 4.2",
      },
      {
        term: "TTP",
        definition:
          "Tactics, Techniques, and Procedures describe attacker behavior, from high-level intent to specific methods used in campaigns.",
        vivaTip:
          "Explain that IOCs show what was observed, while TTPs explain how the attacker operates.",
        reportSection: "1.1, 3.2, 4.1",
      },
      {
        term: "MITRE ATT&CK",
        definition:
          "MITRE ATT&CK is a knowledge base of adversary tactics and techniques based on real-world observations.",
        vivaTip:
          "Mention that the project maps observed threat text into ATT&CK-style tactic buckets such as Initial Access and Exfiltration.",
        reportSection: "4.1, 4.3",
      },
      {
        term: "Threat Hunting",
        definition:
          "Threat hunting is the proactive search for signs of malicious activity that may not have triggered a traditional alert yet.",
        vivaTip:
          "Contrast this with alert triage: hunting is proactive, triage is reactive.",
        reportSection: "3.2, 4.3",
      },
      {
        term: "Risk Score",
        definition:
          "A risk score is a numeric estimate of how dangerous a threat may be based on the content and extracted indicators.",
        vivaTip:
          "In this project, risk score is derived from enrichment logic and then converted into severity levels.",
        reportSection: "3.2, 4.2",
      },
      {
        term: "Confidence",
        definition:
          "Confidence represents how strongly the system believes the enrichment result is reliable based on observed evidence.",
        vivaTip:
          "Emphasize that a useful CTI system should distinguish between a severe threat and a well-supported one.",
        reportSection: "3.2, 4.2",
      },
      {
        term: "Alert Triage",
        definition:
          "Alert triage is the process of reviewing, prioritizing, validating, and assigning alerts for investigation.",
        vivaTip:
          "Show how the dashboard and alert center support this process in the UI.",
        reportSection: "1.1, 4.3",
      },
      {
        term: "SIEM / EDR / SOAR",
        definition:
          "SIEM centralizes security events, EDR focuses on endpoint activity, and SOAR orchestrates automated response workflows.",
        vivaTip:
          "These are useful to mention when asked how the platform integrates into a broader security ecosystem.",
        reportSection: "1.2, 3.2",
      },
      {
        term: "Compliance Mapping",
        definition:
          "Compliance mapping connects technical threat activity to recognized control frameworks and regulatory expectations.",
        vivaTip:
          "This shows the system supports both technical defense and governance communication.",
        reportSection: "3.3.5, 4.3",
      },
    ],
  },
  {
    id: "software",
    title: "Software Engineering And Report Terms",
    description: "Key software system concepts that relate directly to the final report template.",
    items: [
      {
        term: "Feasibility Study",
        definition:
          "A feasibility study evaluates whether the project is realistic from technical, financial, and operational perspectives.",
        vivaTip:
          "Say the chosen stack is feasible because it is open source, lightweight, and suitable for an academic MVP.",
        reportSection: "1.3",
      },
      {
        term: "Functional Requirement",
        definition:
          "A functional requirement describes what the system must do, such as ingest a threat or generate a report.",
        vivaTip:
          "Give one concrete example from the project, like status updates or feed filtering.",
        reportSection: "3.2",
      },
      {
        term: "Non-Functional Requirement",
        definition:
          "A non-functional requirement describes system qualities such as performance, maintainability, security, or scalability.",
        vivaTip:
          "Explain that the project considered maintainability through modular code and performance through lightweight local execution.",
        reportSection: "3.3",
      },
      {
        term: "Use Case Diagram",
        definition:
          "A use case diagram shows how actors interact with system functions at a high level.",
        vivaTip:
          "In this project it helps explain how analysts, leads, and external feeds interact with the platform.",
        reportSection: "3.1.1, 4.1",
      },
      {
        term: "Sequence Diagram",
        definition:
          "A sequence diagram shows the time-ordered interactions between components when a process is executed.",
        vivaTip:
          "Use the ingestion example: source to API, API to enrichment service, then to database and dashboard.",
        reportSection: "4.1.2",
      },
      {
        term: "Class Diagram",
        definition:
          "A class diagram describes the main software entities, their attributes, and relationships.",
        vivaTip:
          "Point to ThreatItem, schema models, and service classes when answering.",
        reportSection: "4.1.3",
      },
      {
        term: "E-R Diagram",
        definition:
          "An entity-relationship diagram represents data structure and how entities are stored or related.",
        vivaTip:
          "Here it mainly explains the threat intelligence object persisted in SQLite.",
        reportSection: "4.1.4",
      },
      {
        term: "Activity Diagram",
        definition:
          "An activity diagram shows the workflow steps and decisions inside a process.",
        vivaTip:
          "Use it to explain the lifecycle from receiving a threat item to alerting and analyst response.",
        reportSection: "4.1.5",
      },
      {
        term: "Layered Architecture",
        definition:
          "Layered architecture separates presentation, API, service, and data concerns to improve maintainability and clarity.",
        vivaTip:
          "This is the main architectural argument for the project because it keeps frontend, business logic, and persistence loosely coupled.",
        reportSection: "4.2.1",
      },
      {
        term: "REST API",
        definition:
          "A REST API exposes application resources through standard HTTP endpoints such as GET, POST, and PATCH.",
        vivaTip:
          "Point out that the frontend and backend communicate through REST endpoints like /api/overview and /api/threats.",
        reportSection: "1.2, 4.2",
      },
      {
        term: "ORM",
        definition:
          "An Object-Relational Mapper connects code objects to database tables so developers can work with Python models instead of raw SQL only.",
        vivaTip:
          "SQLAlchemy is the ORM used in this project to manage the ThreatItem data model.",
        reportSection: "2.3, 4.2",
      },
      {
        term: "Validation",
        definition:
          "Validation ensures data matches the expected structure and types before the application processes it.",
        vivaTip:
          "The project uses Pydantic schemas to validate incoming threat payloads and outgoing responses.",
        reportSection: "3.3.3, 4.2",
      },
      {
        term: "Pass/Fail Criteria",
        definition:
          "Pass/fail criteria define how you decide whether a test case succeeds or fails.",
        vivaTip:
          "Explain that the report includes both API and frontend build verification criteria.",
        reportSection: "5.2, 5.5",
      },
    ],
  },
  {
    id: "tech",
    title: "Technology Stack Keywords",
    description: "Terms related to the chosen implementation stack and why they fit the project.",
    items: [
      {
        term: "FastAPI",
        definition:
          "FastAPI is a Python web framework for building high-performance APIs with type hints and automatic documentation.",
        vivaTip:
          "Mention speed, clean routing, schema validation support, and suitability for backend services.",
        reportSection: "1.2, 2.3",
      },
      {
        term: "Pydantic",
        definition:
          "Pydantic is a Python data validation library that uses type hints to validate and serialize structured data.",
        vivaTip:
          "Explain that it protects API quality by validating request and response models.",
        reportSection: "3.3.3, 4.2",
      },
      {
        term: "SQLAlchemy",
        definition:
          "SQLAlchemy is the ORM and database toolkit used to define models and interact with SQLite.",
        vivaTip:
          "This supports maintainability because persistence logic is not mixed directly into route handlers.",
        reportSection: "2.3, 4.2",
      },
      {
        term: "SQLite",
        definition:
          "SQLite is a lightweight relational database used here as the local persistence layer for the MVP.",
        vivaTip:
          "Say it is appropriate for a prototype because it is simple, embedded, and easy to demonstrate.",
        reportSection: "1.3, 3.6",
      },
      {
        term: "React",
        definition:
          "React is the frontend library used to build the dashboard as reusable interactive components.",
        vivaTip:
          "The component-based approach made it easier to split the system into dashboard, alerts, hunting, reporting, and compliance views.",
        reportSection: "1.2, 2.3",
      },
      {
        term: "Vite",
        definition:
          "Vite is the frontend build tool used for fast local development and optimized production builds.",
        vivaTip:
          "Use it as your answer for why the frontend is fast to run and easy to build during demonstration.",
        reportSection: "2.3, 3.3.1",
      },
    ],
  },
];

export const vivaQuestions = [
  {
    question: "Why did you choose this project?",
    answer:
      "The project addresses a real cybersecurity problem: analysts often deal with fragmented threat information. The platform demonstrates how multiple unstructured sources can be centralized, enriched, and turned into actionable intelligence.",
  },
  {
    question: "Why did you choose FastAPI and React?",
    answer:
      "FastAPI gives a clean, high-performance API layer with validation support, and React makes it easy to build modular analyst-facing dashboards. Together they are practical, modern, and feasible for an MVP.",
  },
  {
    question: "How does the NLP part work in this system?",
    answer:
      "The current MVP uses rule-based enrichment to extract IOCs, map tactics, assign severity, and generate recommended actions from unstructured text. It demonstrates the processing pipeline and can later be extended with ML or LLM-based models.",
  },
  {
    question: "How does your project satisfy the CTI platform features?",
    answer:
      "It includes ingestion, enrichment, threat feeds, alerts, dashboarding, threat hunting, integration guidance, collaboration-oriented sources, and compliance mapping. Live third-party connectors are listed as a future enhancement rather than being fully production-integrated.",
  },
  {
    question: "Why did you choose a layered architecture?",
    answer:
      "A layered architecture separates UI, API routing, business logic, and persistence. This improves maintainability, testability, and clarity for both development and report documentation.",
  },
  {
    question: "What are the limitations of the project?",
    answer:
      "The system currently uses seeded or manual data instead of full live connectors, the enrichment logic is rule-based rather than model-driven, and enterprise features such as RBAC and background workers are future work.",
  },
  {
    question: "What would you improve next?",
    answer:
      "The next steps would be live feed integrations, stronger authentication, asynchronous processing, better deduplication, and more advanced NLP.",
  },
];

export const officialLinks = [
  {
    label: "FastAPI Official Documentation",
    url: "https://fastapi.tiangolo.com/",
    note: "Useful for explaining the backend framework and API design choices.",
  },
  {
    label: "FastAPI Features",
    url: "https://fastapi.tiangolo.com/features/",
    note: "Useful when discussing performance, validation, and automatic docs.",
  },
  {
    label: "React Documentation",
    url: "https://react.dev/",
    note: "Useful for explaining component-based frontend architecture.",
  },
  {
    label: "Vite Guide",
    url: "https://vite.dev/guide/",
    note: "Useful for discussing build tooling and fast frontend development.",
  },
  {
    label: "SQLAlchemy Documentation",
    url: "https://docs.sqlalchemy.org/20/",
    note: "Useful for explaining ORM design and persistence.",
  },
  {
    label: "SQLite Documentation",
    url: "https://sqlite.org/docs.html",
    note: "Useful for explaining why SQLite fits an MVP operating environment.",
  },
  {
    label: "Pydantic Documentation",
    url: "https://docs.pydantic.dev/",
    note: "Useful for validation, schemas, and API data integrity.",
  },
  {
    label: "MITRE ATT&CK",
    url: "https://attack.mitre.org/",
    note: "Useful for tactics and techniques vocabulary during the viva.",
  },
  {
    label: "NIST Cybersecurity Framework 2.0",
    url: "https://www.nist.gov/publications/nist-cybersecurity-framework-csf-20",
    note: "Useful for discussing compliance mapping and security governance.",
  },
  {
    label: "OWASP ASVS",
    url: "https://owasp.org/www-project-application-security-verification-standard/",
    note: "Useful for explaining secure development and verification ideas.",
  },
  {
    label: "CISA Cybersecurity Advisories",
    url: "https://www.cisa.gov/news-events/cybersecurity-advisories",
    note: "Useful when discussing real-world threat-intelligence source types.",
  },
];
