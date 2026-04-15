import { useMemo, useState } from "react";
import LoadingSpinner from "./ui/LoadingSpinner";
import { officialLinks, vivaQuestions, vivaSections } from "../data/vivaContent";

function matchesSearch(text, query) {
  return text.toLowerCase().includes(query.toLowerCase());
}

export default function VivaGuide({ loading }) {
  const [query, setQuery] = useState("");

  const filteredSections = useMemo(() => {
    if (!query.trim()) return vivaSections;

    return vivaSections
      .map((section) => ({
        ...section,
        items: section.items.filter((item) =>
          matchesSearch(
            `${item.term} ${item.definition} ${item.vivaTip} ${item.reportSection}`,
            query,
          ),
        ),
      }))
      .filter((section) => section.items.length > 0);
  }, [query]);

  const filteredQuestions = useMemo(() => {
    if (!query.trim()) return vivaQuestions;
    return vivaQuestions.filter((item) => matchesSearch(`${item.question} ${item.answer}`, query));
  }, [query]);

  const filteredLinks = useMemo(() => {
    if (!query.trim()) return officialLinks;
    return officialLinks.filter((item) => matchesSearch(`${item.label} ${item.note}`, query));
  }, [query]);

  const totalTerms = vivaSections.reduce((sum, section) => sum + section.items.length, 0);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="page-enter">
      <div className="page-header">
        <div className="header-row">
          <div>
            <h1>Viva Guide</h1>
            <p>
              Keywords, official links, report-focused explanations, and likely viva prompts for defending the
              CTI platform project.
            </p>
          </div>
          <div className="header-chip">Defense Mode Enabled</div>
        </div>
        <div className="header-meta">
          <div className="header-meta-item">Keywords: {totalTerms}</div>
          <div className="header-meta-item">Question Prompts: {vivaQuestions.length}</div>
          <div className="header-meta-item">Official Links: {officialLinks.length}</div>
        </div>
      </div>

      <div className="viva-layout">
        <div className="card viva-search-card">
          <div className="card-header">
            <div className="eyebrow">Viva Preparation</div>
            <h3>Search Terms And Topics</h3>
          </div>
          <div className="search-wrapper viva-search-wrapper">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              className="feed-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search CTI, architecture, diagrams, testing, compliance..."
            />
          </div>
          <div className="viva-chip-row">
            <span className="hero-pill">CTI</span>
            <span className="hero-pill">MITRE ATT&CK</span>
            <span className="hero-pill">Functional Requirements</span>
            <span className="hero-pill">Layered Architecture</span>
            <span className="hero-pill">Threat Hunting</span>
            <span className="hero-pill">Testing Strategy</span>
          </div>
        </div>

        <div className="viva-grid">
          <div className="viva-main">
            {filteredSections.map((section) => (
              <section key={section.id} className="card viva-section-card">
                <div className="card-header">
                  <div className="eyebrow">{section.title}</div>
                  <h3>{section.description}</h3>
                </div>
                <div className="viva-term-list">
                  {section.items.map((item) => (
                    <article key={`${section.id}-${item.term}`} className="viva-term-card">
                      <div className="viva-term-top">
                        <h4>{item.term}</h4>
                        <span className="viva-section-pill">Report: {item.reportSection}</span>
                      </div>
                      <p className="viva-definition">{item.definition}</p>
                      <p className="viva-tip">
                        <strong>Viva Tip:</strong> {item.vivaTip}
                      </p>
                    </article>
                  ))}
                </div>
              </section>
            ))}

            <section className="card viva-section-card">
              <div className="card-header">
                <div className="eyebrow">Likely Viva Questions</div>
                <h3>Short Answers You Can Reuse During Presentation</h3>
              </div>
              <div className="viva-question-list">
                {filteredQuestions.map((item) => (
                  <article key={item.question} className="viva-question-card">
                    <h4>{item.question}</h4>
                    <p>{item.answer}</p>
                  </article>
                ))}
              </div>
            </section>
          </div>

          <aside className="viva-side">
            <section className="card viva-link-card">
              <div className="card-header">
                <div className="eyebrow">Official Links</div>
                <h3>Useful Sources For The Viva</h3>
              </div>
              <div className="resource-list">
                {filteredLinks.map((item) => (
                  <a
                    key={item.url}
                    className="resource-link"
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="resource-title">{item.label}</span>
                    <span className="resource-note">{item.note}</span>
                  </a>
                ))}
              </div>
            </section>

            <section className="card viva-link-card">
              <div className="card-header">
                <div className="eyebrow">Project Defense Checklist</div>
                <h3>Points To Mention Clearly</h3>
              </div>
              <div className="prep-list">
                <div className="prep-item">Explain the problem: fragmented threat information needs centralization.</div>
                <div className="prep-item">Describe the stack: FastAPI, React, SQLAlchemy, SQLite, Pydantic, Vite.</div>
                <div className="prep-item">Show the pipeline: ingest, enrich, score, alert, hunt, report.</div>
                <div className="prep-item">Show how the diagrams match the implemented architecture.</div>
                <div className="prep-item">Mention limitations honestly: MVP uses seeded/manual data and rule-based enrichment.</div>
                <div className="prep-item">Finish with future work: live feeds, stronger security, async jobs, advanced NLP.</div>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
