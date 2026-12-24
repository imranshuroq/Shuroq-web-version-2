"use client";

import { useState } from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";

import { useText } from "@/components/i18n/language-provider";
import { legalSharedCopy } from "@/components/i18n/pages/legal-shared";
import { termsCopy as termsPageCopy } from "@/components/i18n/pages/terms";

import ClauseExplorer from "@/components/legal/clause-explorer";
import LegalShell from "@/components/legal/legal-shell";
import {
  legalNavItems,
  legalShared,
  termsCopy as termsContent,
  termsSections,
  type TermsGroup,
} from "@/components/legal/legal-content";
import styles from "@/components/legal/legal-page.module.css";

const cleanTitle = (title: string) => title.replace(/^\d+\.\s*/, "");

export default function TermsBody() {
  const tr = useText(termsPageCopy, legalSharedCopy);
  const [activeGroup, setActiveGroup] = useState<TermsGroup>("all");
  const [jumpTo, setJumpTo] = useState<{ id: string; nonce: number } | null>(null);

  const clauses = termsSections.map((section) => ({
    id: section.id,
    code: section.code,
    title: tr(section.title),
    body: tr(section.body),
    group: section.group,
  }));

  const highlights = termsSections.filter((section) =>
    ["04", "05", "10"].includes(section.code),
  );

  const toc = [
    { id: "terms-highlights", code: "00", label: tr(termsContent.highlightsLabel) },
    ...termsSections.map((section) => ({
      id: section.id,
      code: section.code,
      label: cleanTitle(tr(section.title)),
    })),
  ];

  const meta = [
    { label: tr(termsContent.metaLabels.entity), value: tr(termsContent.entity) },
    { label: tr(termsContent.metaLabels.updated), value: tr(termsContent.updatedDate) },
    {
      label: tr(termsContent.metaLabels.contact),
      value: legalShared.emailAddress,
      href: `mailto:${legalShared.emailAddress}`,
    },
  ];

  const navItems = legalNavItems.map((item) => ({ ...item, label: tr(item.label) }));

  const filters = termsContent.filters.map((filter) => ({
    key: filter.key,
    label: tr(filter.label),
  }));

  const jumpToClause = (id: string) => {
    setActiveGroup("all");
    setJumpTo((previous) => ({ id, nonce: (previous?.nonce ?? 0) + 1 }));
  };

  return (
    <LegalShell
      current="terms"
      eyebrow={tr(termsContent.eyebrow)}
      title={tr(termsContent.title)}
      subtitle={tr(termsContent.subtitle)}
      meta={meta}
      toc={toc}
      tocTitle={tr(legalShared.tocTitle)}
      legalLabel={tr(legalShared.legalLabel)}
      backToTopLabel={tr(legalShared.backToTopLabel)}
      navItems={navItems}
      cta={{
        title: tr(termsContent.cta.title),
        body: tr(termsContent.cta.body),
        primaryLabel: tr(termsContent.cta.primaryLabel),
        primaryHref: `mailto:${legalShared.emailAddress}`,
        secondaryLabel: tr(termsContent.cta.secondaryLabel),
        secondaryHref: "/contact/",
      }}
      footerTagline={tr(legalShared.footerTagline)}
    >
      {/* Opening acceptance notice — the first thing a reader should see. */}
      <aside className={styles.notice} aria-label={tr(termsContent.noticeLabel)}>
        <span className={styles.noticeIcon} aria-hidden="true">
          <ShieldCheck size={18} strokeWidth={1.7} />
        </span>
        <div className={styles.noticeCopy}>
          <p className={styles.noticeLabel}>{tr(termsContent.noticeLabel)}</p>
          <p className={styles.noticeBody}>{tr(termsContent.noticeBody)}</p>
        </div>
      </aside>

      {/* Three-column highlight strip — jumps into the clause accordion. */}
      <section
        id="terms-highlights"
        className={styles.stack}
        aria-labelledby="terms-highlights-title"
      >
        <div className={styles.sectionHead}>
          <h2 id="terms-highlights-title" className={`section-title ${styles.sectionTitle}`}>
            {tr(termsContent.highlightsLabel)}
          </h2>
        </div>
        <div className={styles.highlights}>
          {highlights.map((card) => (
            <a
              key={card.code}
              href={`#${card.id}`}
              className={styles.highlightCard}
              onClick={(event) => {
                event.preventDefault();
                jumpToClause(card.id);
              }}
            >
              <div>
                <span className={styles.highlightCode}>&sect; {card.code}</span>
                <h3 className={styles.highlightTitle}>{cleanTitle(tr(card.title))}</h3>
                <p className={styles.highlightDesc}>{tr(card.body)}</p>
              </div>
              <span className={styles.highlightLink}>
                {tr(termsContent.actions.readClause)}
                <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Searchable, filterable clauses. */}
      <section
        id="terms-clauses"
        className={styles.stack}
        aria-labelledby="terms-clauses-title"
      >
        <div className={styles.sectionHead}>
          <h2 id="terms-clauses-title" className={`section-title ${styles.sectionTitle}`}>
            {tr(termsContent.clausesLabel)}
          </h2>
        </div>
        <ClauseExplorer
          clauses={clauses}
          filters={filters}
          activeGroup={activeGroup}
          onGroupChange={(key) => setActiveGroup(key as TermsGroup)}
          searchPlaceholder={tr(termsContent.actions.searchPlaceholder)}
          noMatchesLabel={tr(termsContent.actions.noMatches)}
          expandAllLabel={tr(termsContent.actions.expandAll)}
          collapseAllLabel={tr(termsContent.actions.collapseAll)}
          searchLabel={tr("Search clauses")}
          filterLabel={tr("Filter by category")}
          jumpTo={jumpTo}
        />
        <p className={styles.footerNote}>
          {tr(termsContent.footerNote)}{" "}
          <a
            href={`mailto:${legalShared.emailAddress}`}
            className={styles.inlineLink}
          >
            {legalShared.emailAddress}
          </a>
          .
        </p>
      </section>
    </LegalShell>
  );
}
