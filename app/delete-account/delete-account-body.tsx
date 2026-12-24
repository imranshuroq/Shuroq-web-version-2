"use client";

import { useEffect, useRef, useState } from "react";
import {
  Check,
  Copy,
  Mail,
  Send,
  Smartphone,
} from "lucide-react";

import { useText } from "@/components/i18n/language-provider";
import { legalSharedCopy } from "@/components/i18n/pages/legal-shared";
import { deleteAccountCopy as deletePageCopy } from "@/components/i18n/pages/delete-account";

import LegalShell from "@/components/legal/legal-shell";
import {
  deleteContent,
  deleteCopy as deleteOverview,
  legalNavItems,
  legalShared,
  type StageGroup,
} from "@/components/legal/legal-content";
import styles from "@/components/legal/legal-page.module.css";

const pad = (value: number) => String(value).padStart(2, "0");

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

export default function DeleteAccountBody() {
  const tr = useText(deletePageCopy, legalSharedCopy);
  const [copied, setCopied] = useState(false);
  const [stageGroup, setStageGroup] = useState<StageGroup>("all");
  const copyTimer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (copyTimer.current !== null) {
        window.clearTimeout(copyTimer.current);
      }
    },
    [],
  );

  const lifecycle = deleteContent.lifecycle;
  const lifecycleRows = lifecycle.rows;
  const filteredRows =
    stageGroup === "all"
      ? lifecycleRows
      : lifecycleRows.filter((row) => row.group === stageGroup);

  const mailtoHref = `mailto:${legalShared.emailAddress}?subject=${encodeURIComponent(
    tr(deleteContent.uninstalled.mailtoSubject),
  )}&body=${encodeURIComponent(tr(deleteContent.uninstalled.mailtoBody))}`;

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(legalShared.emailAddress);
    if (!ok) return;
    setCopied(true);
    if (copyTimer.current !== null) {
      window.clearTimeout(copyTimer.current);
    }
    copyTimer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  const toc = [
    { id: "before-you-delete", code: "00", label: tr(deleteOverview.before.label) },
    { id: "in-app-deletion", code: "01", label: tr(deleteContent.inApp.tocLabel) },
    { id: "uninstalled-deletion", code: "02", label: tr(deleteContent.uninstalled.tocLabel) },
    { id: "data-lifecycle", code: "03", label: tr(lifecycle.tocLabel) },
  ];

  const meta = [
    { label: tr(deleteOverview.metaLabels.entity), value: tr(deleteOverview.entity) },
    { label: tr(deleteOverview.metaLabels.grace), value: tr(deleteOverview.graceDays) },
    { label: tr(deleteOverview.metaLabels.updated), value: tr(deleteOverview.lastUpdated) },
    {
      label: tr(deleteOverview.metaLabels.contact),
      value: legalShared.emailAddress,
      href: `mailto:${legalShared.emailAddress}`,
    },
  ];

  const navItems = legalNavItems.map((item) => ({ ...item, label: tr(item.label) }));

  return (
    <LegalShell
      current="delete"
      eyebrow={tr(deleteOverview.eyebrow)}
      title={tr(deleteOverview.title)}
      subtitle={tr(deleteOverview.subtitle)}
      meta={meta}
      toc={toc}
      tocTitle={tr(legalShared.tocTitle)}
      legalLabel={tr(legalShared.legalLabel)}
      backToTopLabel={tr(legalShared.backToTopLabel)}
      navItems={navItems}
      cta={{
        title: tr(deleteOverview.cta.title),
        body: tr(deleteOverview.cta.body),
        primaryLabel: tr(deleteOverview.cta.primaryLabel),
        primaryHref: `mailto:${legalShared.emailAddress}`,
        secondaryLabel: tr(deleteOverview.cta.secondaryLabel),
        secondaryHref: "/privacy/",
      }}
      footerTagline={tr(legalShared.footerTagline)}
    >
      {/* What happens first — summary ahead of the two deletion routes. */}
      <section
        id="before-you-delete"
        className={styles.beforeCard}
        aria-labelledby="before-you-delete-title"
      >
        <div className={styles.beforeHead}>
          <div className={styles.beforeHeadCopy}>
            <span className={styles.sectionKicker}>
              {tr(deleteOverview.before.label)}
            </span>
            <h2 id="before-you-delete-title" className={styles.beforeTitle}>
              {tr(deleteOverview.before.title)}
            </h2>
          </div>
        </div>
        <p className={styles.beforeIntro}>{tr(deleteOverview.before.intro)}</p>
        <div className={styles.beforeGrid}>
          {lifecycleRows.slice(0, 3).map((row) => (
            <div key={row.id} className={styles.beforeItem}>
              <span className={styles.beforeTimeline}>{tr(row.timeline)}</span>
              <span className={styles.beforeStage}>{tr(row.stage)}</span>
              <p className={styles.beforeBody}>{tr(row.behavior)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Option 1 — in-app deletion steps. */}
      <section
        id="in-app-deletion"
        className={styles.panel}
        aria-labelledby="in-app-deletion-title"
      >
        <div className={styles.panelHead}>
          <span className={styles.panelIcon} aria-hidden="true">
            <Smartphone size={18} strokeWidth={1.7} />
          </span>
          <div>
            <h2 id="in-app-deletion-title" className={styles.panelTitle}>
              {tr(deleteContent.inApp.title)}
            </h2>
            <p className={styles.panelDesc}>{tr(deleteContent.inApp.description)}</p>
          </div>
        </div>
        <ol className={styles.steps}>
          {deleteContent.inApp.steps.map((step, index) => (
            <li key={step} className={styles.step}>
              <span className={styles.stepIndex} aria-hidden="true">
                {pad(index + 1)}
              </span>
              <span className={styles.stepText}>{tr(step)}</span>
            </li>
          ))}
        </ol>
        <div className={styles.panelFoot}>
          <a href="#uninstalled-deletion" className="btn btn-pill btn-black">
            <Mail size={16} strokeWidth={1.8} aria-hidden="true" />
            {tr(deleteContent.inApp.ctaFallback)}
          </a>
        </div>
      </section>

      {/* Option 2 — email request when the app is already uninstalled. */}
      <section
        id="uninstalled-deletion"
        className={`${styles.panel} ${styles.panelSky}`}
        aria-labelledby="uninstalled-deletion-title"
      >
        <div className={styles.panelHead}>
          <span className={styles.panelIcon} aria-hidden="true">
            <Mail size={18} strokeWidth={1.7} />
          </span>
          <div>
            <h2 id="uninstalled-deletion-title" className={styles.panelTitle}>
              {tr(deleteContent.uninstalled.title)}
            </h2>
            <p className={styles.panelDesc}>{tr(deleteContent.uninstalled.description)}</p>
          </div>
        </div>
        <div className={styles.instructionBox}>
          <h3 className={styles.instructionTitle}>
            {tr(deleteContent.uninstalled.instructionsTitle)}
          </h3>
          <p className={styles.instructionBody}>
            {tr(deleteContent.uninstalled.instructionsBody)}
          </p>
        </div>
        <div className={styles.panelActions}>
          <a href={mailtoHref} className="btn btn-pill btn-black">
            <Send size={16} strokeWidth={1.8} aria-hidden="true" />
            {tr(deleteContent.uninstalled.ctaEmail)}
          </a>
          <button
            type="button"
            className={`btn btn-pill ${styles.btnGhost}`}
            onClick={handleCopyEmail}
          >
            {copied ? (
              <Check size={16} strokeWidth={2} aria-hidden="true" />
            ) : (
              <Copy size={15} strokeWidth={1.8} aria-hidden="true" />
            )}
            <span aria-live="polite">
              {copied ? tr(legalShared.copiedLabel) : tr(legalShared.copyLabel)}
            </span>
          </button>
        </div>
      </section>

      {/* What happens after deletion — 10-day timeline and stage cards. */}
      <section
        id="data-lifecycle"
        className={styles.stack}
        aria-labelledby="data-lifecycle-title"
      >
        <div className={styles.sectionHead}>
          <h2 id="data-lifecycle-title" className={`section-title ${styles.sectionTitle}`}>
            {tr(lifecycle.title)}
          </h2>
          <p className={`body-lg ${styles.sectionSubtitle}`}>{tr(lifecycle.subtitle)}</p>
        </div>

        <ol className={styles.timelineRail} aria-label={tr(lifecycle.title)}>
          {lifecycleRows.map((row, index) => (
            <li
              key={row.id}
              className={styles.timelineNode}
              data-step={String(index + 1)}
            >
              <span className={styles.timelineDot} aria-hidden="true" />
              <span className={styles.timelineLabel}>{tr(row.timeline)}</span>
            </li>
          ))}
        </ol>

        <div className={styles.toolbarRow}>
          <div className={styles.chipRow} role="group" aria-label={tr("Filter by stage")}>
            {lifecycle.filters.map((filter) => (
              <button
                key={filter.key}
                type="button"
                className={styles.chip}
                aria-pressed={stageGroup === filter.key}
                onClick={() => setStageGroup(filter.key)}
              >
                {tr(filter.label)}
              </button>
            ))}
          </div>
          <span className={styles.clauseCount} aria-hidden="true">
            {pad(filteredRows.length)} / {pad(lifecycleRows.length)}
          </span>
        </div>

        <div className={styles.lifecycleGrid}>
          {filteredRows.map((row) => {
            const rowNumber = lifecycleRows.findIndex((item) => item.id === row.id) + 1;
            return (
              <article key={row.id} className={styles.lifecycleCard}>
                <div className={styles.lifecycleMeta}>
                  <span aria-hidden="true">{pad(rowNumber)}</span>
                  <span className={styles.lifecycleTimeline}>{tr(row.timeline)}</span>
                </div>
                <h3 className={styles.lifecycleTitle}>{tr(row.stage)}</h3>
                <p className={styles.lifecycleBody}>{tr(row.behavior)}</p>
              </article>
            );
          })}
        </div>
      </section>
    </LegalShell>
  );
}
