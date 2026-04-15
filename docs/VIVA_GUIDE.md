# Viva Guide For The CTI Platform

This guide complements the final report and the in-app `Viva Guide` screen. It summarizes the main ideas, likely discussion points, and official reference links that are useful during the project viva.

## What To Explain First

- The problem: cyber threat information is fragmented across articles, advisories, social sources, and shared feeds.
- The solution: the platform centralizes those sources, enriches the text into structured threat data, and presents it through an analyst dashboard.
- The value: it helps with detection, prioritization, reporting, threat hunting, and compliance awareness.

## Core Project Keywords

- CTI: Cyber Threat Intelligence
- IOC: Indicator of Compromise
- TTP: Tactics, Techniques, and Procedures
- MITRE ATT&CK: adversary tactics and techniques knowledge base
- Threat Hunting: proactive search for suspicious activity
- Risk Score: numerical estimate of threat danger
- Confidence: estimate of how reliable the enriched result is
- REST API: communication layer between frontend and backend
- Layered Architecture: separated UI, API, service, and data layers
- ORM: SQLAlchemy data mapping between Python objects and database records

## Strong Viva Points

- The project satisfies the requested CTI platform features in MVP form.
- The backend demonstrates NLP-style enrichment through rule-based extraction.
- The frontend includes dashboarding, alerts, reporting, threat hunting, compliance, integrations, and a viva support page.
- The system is feasible because the stack is open source and lightweight.
- Limitations are acknowledged honestly, especially around live feed integration and advanced ML.

## Likely Questions

- Why did you choose this problem?
- Why did you use FastAPI and React?
- How does the enrichment pipeline work?
- How does the system meet the requested project criteria?
- Why did you choose layered architecture?
- What are the limitations and future improvements?

## Official Reference Links

- FastAPI: [https://fastapi.tiangolo.com/](https://fastapi.tiangolo.com/)
- React: [https://react.dev/](https://react.dev/)
- Vite: [https://vite.dev/guide/](https://vite.dev/guide/)
- SQLAlchemy: [https://docs.sqlalchemy.org/20/](https://docs.sqlalchemy.org/20/)
- SQLite: [https://sqlite.org/docs.html](https://sqlite.org/docs.html)
- Pydantic: [https://docs.pydantic.dev/](https://docs.pydantic.dev/)
- MITRE ATT&CK: [https://attack.mitre.org/](https://attack.mitre.org/)
- NIST Cybersecurity Framework: [https://www.nist.gov/publications/nist-cybersecurity-framework-csf-20](https://www.nist.gov/publications/nist-cybersecurity-framework-csf-20)
- OWASP ASVS: [https://owasp.org/www-project-application-security-verification-standard/](https://owasp.org/www-project-application-security-verification-standard/)
- CISA Advisories: [https://www.cisa.gov/news-events/cybersecurity-advisories](https://www.cisa.gov/news-events/cybersecurity-advisories)
