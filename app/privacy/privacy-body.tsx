"use client";

import { useState } from "react";
import { ArrowRight, Database, Share2, ShieldCheck, Trash2 } from "lucide-react";

import { useText } from "@/components/i18n/language-provider";
import { legalSharedCopy } from "@/components/i18n/pages/legal-shared";
import { privacyCopy as privacyPageCopy } from "@/components/i18n/pages/privacy";
import { withBasePath } from "@/lib/base-path";

import ClauseExplorer from "@/components/legal/clause-explorer";
import LegalShell from "@/components/legal/legal-shell";
import {
  legalNavItems,
  legalShared,
  privacyCopy as privacyContent,
  privacyMatrix,
  privacySections,
  type PrivacyGroup,
} from "@/components/legal/legal-content";
import styles from "@/components/legal/legal-page.module.css";

const overviewIcons: Record<string, typeof Database> = {
  database: Database,
  share: Share2,
  shield: ShieldCheck,
};

const pad = (value: number) => String(value).padStart(2, "0");
const cleanTitle = (title: string) => title.replace(/^\d+\.\s*/, "");

export default function PrivacyBody() {
  const tr = useText(privacyPageCopy, legalSharedCopy);
  const [matrixGroup, setMatrixGroup] = useState<PrivacyGroup>("all");

  const matrix = privacyMatrix;
  const rows = matrix.rows;
  const filteredRows =
    matrixGroup === "all" ? rows : rows.filter((row) => row.group === matrixGroup);

  const clauses = privacySections.map((section) => ({
    id: section.id,
    code: section.code,
    title: tr(section.title),
    body: tr(section.body),
  }));

  const toc = [
    {
      id: "privacy-overview",
      code: "00",
      label: tr(privacyContent.overviewLabel),
    },
    {
      id: "data-summary",
      code: "DATA",
      label: tr(matrix.tocLabel),
    },
    ...privacySections.map((section) => ({
      id: section.id,
      code: section.code,
      label: cleanTitle(tr(section.title)),
    })),
  ];

  const meta = [
    { label: tr(privacyContent.metaLabels.entity), value: tr(privacyContent.entity) },
    { label: tr(privacyContent.metaLabels.effective), value: tr(privacyContent.effectiveDate) },
    { label: tr(privacyContent.metaLabels.updated), value: tr(privacyContent.lastUpdated) },
    {
      label: tr(privacyContent.metaLabels.contact),
      value: legalShared.emailAddress,
      href: `mailto:${legalShared.emailAddress}`,
    },
  ];

  const navItems = legalNavItems.map((item) => ({ ...item, label: tr(item.label) }));

  return (
    <LegalShell
      current="privacy"
      eyebrow={tr(privacyContent.eyebrow)}
      title={tr(privacyContent.title)}
      subtitle={tr(privacyContent.subtitle)}
      meta={meta}
      toc={toc}
      tocTitle={tr(legalShared.tocTitle)}
      legalLabel={tr(legalShared.legalLabel)}
      backToTopLabel={tr(legalShared.backToTopLabel)}
      navItems={navItems}
      cta={{
        title: tr(privacyContent.cta.title),
        body: tr(privacyContent.cta.body),
        primaryLabel: tr(privacyContent.cta.primaryLabel),
        primaryHref: `mailto:${legalShared.emailAddress}`,
        secondaryLabel: tr(privacyContent.cta.secondaryLabel),
        secondaryHref: "/contact/",
      }}
      footerTagline={tr(legalShared.footerTagline)}
    >
      {/* At-a-glance promise cards — the three questions readers bring. */}
      <section
        id="privacy-overview"
        className={styles.stack}
        aria-labelledby="privacy-overview-title"
      >
        <div className={styles.sectionHead}>
          <h2
            id="privacy-overview-title"
            className={`section-title ${styles.sectionTitle}`}
          >
            {tr(privacyContent.overviewLabel)}
          </h2>
        </div>
        <div className={styles.overviewGrid}>
          {privacyContent.overview.map((card) => {
            const Icon = overviewIcons[card.icon] ?? ShieldCheck;
            const isAnchor = card.href.startsWith("#");
            return (
              <a
                key={card.title}
                href={isAnchor ? card.href : withBasePath(card.href)}
                className={styles.overviewCard}
                onClick={(event) => {
                  if (!isAnchor) return;
                  event.preventDefault();
                  window.dispatchEvent(
                    new CustomEvent("legal:jump", {
                      detail: card.href.slice(1),
                    }),
                  );
                }}
              >
                <span className={styles.overviewIcon} aria-hidden="true">
                  <Icon size={17} strokeWidth={1.7} />
                </span>
                <div className={styles.overviewCopy}>
                  <h3 className={styles.overviewTitle}>{tr(card.title)}</h3>
                  <p className={styles.overviewBody}>{tr(card.body)}</p>
                </div>
                <span className={styles.overviewLink}>
                  {tr(card.linkLabel)}
                  <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" />
                </span>
              </a>
            );
          })}
        </div>
      </section>

      {/* Data collection matrix — filterable table. */}
      <section
        id="data-summary"
        className={styles.matrixSection}
        aria-labelledby="data-summary-title"
      >
        <header className={styles.matrixHead}>
          <div className={styles.sectionHead}>
            <h2 id="data-summary-title" className={`section-title ${styles.sectionTitle}`}>
              {tr(matrix.title)}
            </h2>
            <p className={`body-lg ${styles.sectionSubtitle}`}>{tr(matrix.subtitle)}</p>
          </div>
          <span className={styles.clauseCount} aria-hidden="true">
            {pad(filteredRows.length)} / {pad(rows.length)}
          </span>
        </header>

        <div className={styles.matrixControls}>
          <div
            className={styles.chipRow}
            role="group"
            aria-label={tr("Filter by category")}
          >
            {matrix.filters.map((filter) => (
              <button
                key={filter.key}
                type="button"
                className={styles.chip}
                aria-pressed={matrixGroup === filter.key}
                onClick={() => setMatrixGroup(filter.key)}
              >
                {tr(filter.label)}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.tableWrap}>
          <table className={styles.matrixTable} aria-label={tr(matrix.title)}>
            <thead>
              <tr>
                <th scope="col">{tr(matrix.headers.category)}</th>
                <th scope="col">{tr(matrix.headers.purpose)}</th>
                <th scope="col">{tr(matrix.headers.processor)}</th>
                <th scope="col">{tr(matrix.headers.retention)}</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((row) => (
                <tr key={row.id}>
                  <td data-label={tr(matrix.headers.category)}>
                    <span className={styles.tableCategory}>{tr(row.category)}</span>
                    <span className={styles.tableDetail}>{tr(row.detail)}</span>
                  </td>
                  <td data-label={tr(matrix.headers.purpose)}>{tr(row.purpose)}</td>
                  <td data-label={tr(matrix.headers.processor)}>{tr(row.processor)}</td>
                  <td data-label={tr(matrix.headers.retention)}>
                    <span className={styles.tableRetention}>{tr(row.retention)}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* The ten policy clauses — filterable and searchable. */}
      <section
        id="full-policy"
        className={styles.stack}
        aria-labelledby="policy-clauses-title"
      >
        <div className={styles.sectionHead}>
          <h2 id="policy-clauses-title" className={`section-title ${styles.sectionTitle}`}>
            {tr(privacyContent.clausesLabel)}
          </h2>
        </div>
        <ClauseExplorer
          clauses={clauses}
          searchPlaceholder={tr(privacyContent.actions.searchPlaceholder)}
          noMatchesLabel={tr(privacyContent.actions.noMatches)}
          expandAllLabel={tr(privacyContent.actions.expandAll)}
          collapseAllLabel={tr(privacyContent.actions.collapseAll)}
          searchLabel={tr("Search clauses")}
        />
      </section>

      {/* Account deletion callout. */}
      <aside className={styles.deletionCallout}>
        <div className={styles.calloutCopy}>
          <span className={styles.calloutIcon} aria-hidden="true">
            <Trash2 size={17} strokeWidth={1.7} />
          </span>
          <div>
            <h2 className={styles.calloutTitle}>{tr(privacyContent.deletionCallout.title)}</h2>
            <p className={styles.calloutBody}>{tr(privacyContent.deletionCallout.body)}</p>
          </div>
        </div>
        <a href={withBasePath("/delete-account/")} className="btn btn-pill btn-black">
          {tr(privacyContent.deletionCallout.cta)}
          <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
        </a>
      </aside>
    </LegalShell>
  );
}
