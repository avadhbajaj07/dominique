'use client';

import { useEffect, useRef, useState } from 'react';
import { insightsContent, type InsightArticle } from '../data/homepageContent';
import { verifiedLinks } from '../lib/links';
import { RevealBlock } from './RevealSection';
import { ScrapbookButton } from './ScrapbookButton';
import { TornPaperEdge } from './ScrapbookDecor';

export function InsightsSection() {
  const [selectedArticle, setSelectedArticle] = useState<InsightArticle | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedArticle) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedArticle]);

  return (
    <section
      id="insights"
      className="paper-section paper-cream"
      aria-labelledby="insights-heading"
    >
      <TornPaperEdge variant="02" />

      <div className="container">
        <RevealBlock>
          <div className="insights-header">
            <div>
              <h2 id="insights-heading">
                {insightsContent.headingPrefix}{' '}
                <span className="handwritten-accent">
                  {insightsContent.headingAccent}
                </span>
              </h2>
              <p className="insights-subtitle">{insightsContent.subheading}</p>
            </div>

            {verifiedLinks.linkedin ? (
              <a
                href={verifiedLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="linkedin-badge"
              >
                <span aria-hidden="true">in</span>
                <span>Follow on LinkedIn</span>
              </a>
            ) : (
              <span className="linkedin-badge" aria-label="LinkedIn insights archive">
                <span aria-hidden="true">in</span>
                <span>LinkedIn Archive</span>
              </span>
            )}
          </div>

          <div className="insights-grid">
            {insightsContent.articles.map((article) => (
              <article key={article.id} className="insight-card">
                <div>
                  <time className="insight-date" dateTime={article.date}>
                    {article.date}
                  </time>
                  <h3>{article.title}</h3>
                  <p>{article.excerpt}</p>
                </div>

                <ScrapbookButton
                  variant="tape"
                  icon="book"
                  size="secondary"
                  rotation={-1.2}
                  onClick={() => setSelectedArticle(article)}
                >
                  Read full essay
                </ScrapbookButton>
              </article>
            ))}
          </div>

          {verifiedLinks.linkedin && (
            <div className="insights-footer">
              <ScrapbookButton
                variant="handwritten"
                icon="linkedin"
                rotation={-0.8}
                href={verifiedLinks.linkedin}
              >
                Connect on LinkedIn
              </ScrapbookButton>
            </div>
          )}
        </RevealBlock>
      </div>

      <dialog
        ref={dialogRef}
        className="article-dialog"
        aria-labelledby="dialog-article-title"
        onClose={() => setSelectedArticle(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            setSelectedArticle(null);
          }
        }}
      >
        {selectedArticle && (
          <div className="article-dialog__inner">
            <div className="article-dialog__top">
              <div>
                <time className="insight-date" dateTime={selectedArticle.date}>
                  {selectedArticle.date}
                </time>
                <h3 id="dialog-article-title">{selectedArticle.title}</h3>
              </div>
              <button
                type="button"
                className="article-dialog__close"
                aria-label="Close article"
                onClick={() => setSelectedArticle(null)}
              >
                ✕
              </button>
            </div>

            <div className="article-dialog__body">
              {selectedArticle.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
