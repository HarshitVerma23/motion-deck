import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import './LegalPages.css';

export default function LegalPageLayout({
  title,
  eyebrow = 'MOTION DECK / INFORMATION',
  summary,
  lastUpdated = 'November 30, 2026',
  sections = [],
  children,
}) {
  return (
    <main className="legal-page">
      <div className="legal-page__shell">
        <div className="legal-page__topbar">
          <a className="legal-page__wordmark" href="/#home" aria-label="Motion Deck home">
            MOTION DECK<span>.</span>
          </a>

          <a className="legal-page__back" href="/#home">
            <ArrowLeft aria-hidden="true" size={15} strokeWidth={1.6} />
            <span>BACK TO GALLERY</span>
          </a>
        </div>

        <header className="legal-page__header">
          <p className="legal-page__eyebrow">
            <span className="legal-page__eyebrow-rule" aria-hidden="true" />
            {eyebrow}
          </p>

          <h1>{title}</h1>
          <p className="legal-page__summary">{summary}</p>

          <div className="legal-page__metadata">
            <span>LAST UPDATED</span>
            <time dateTime="2026-11-30">{lastUpdated}</time>
          </div>
        </header>

        {sections.length > 0 && (
          <nav className="legal-page__contents" aria-label="On this page">
            <p className="legal-page__contents-label">ON THIS PAGE</p>
            <ol>
              {sections.map((section, index) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>
                    <span className="legal-page__contents-number">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span>{section.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <article className="legal-page__article">{children}</article>

        <footer className="legal-page__footer">
          <a className="legal-page__footer-brand" href="/#home">
            MOTION DECK.
          </a>
          <div className="legal-page__footer-contact">
            <span>QUESTIONS OR ENQUIRIES</span>
            <a href="mailto:motiondeck.contact@gmail.com">
              motiondeck.contact@gmail.com
              <ArrowUpRight aria-hidden="true" size={14} strokeWidth={1.6} />
            </a>
          </div>
          <span className="legal-page__footer-note">MADE WITH CURIOSITY.</span>
        </footer>
      </div>
    </main>
  );
}
