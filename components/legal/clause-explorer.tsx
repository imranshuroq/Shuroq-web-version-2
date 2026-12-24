"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import styles from "./legal-page.module.css";

export interface LegalClause {
  id: string;
  code: string;
  title: string;
  body: string;
  group?: string;
}

export interface ClauseFilter {
  key: string;
  label: string;
}

export interface ClauseJump {
  id: string;
  nonce?: number;
}

interface ClauseExplorerProps {
  clauses: LegalClause[];
  filters?: ClauseFilter[];
  activeGroup?: string;
  onGroupChange?: (key: string) => void;
  searchPlaceholder: string;
  noMatchesLabel: string;
  expandAllLabel: string;
  collapseAllLabel: string;
  searchLabel: string;
  filterLabel?: string;
  jumpTo?: ClauseJump | null;
}

/**
 * The filterable, searchable clause list shared by the Privacy Policy and
 * Terms pages. Built on the vendored accordion (filled, plus indicator) so it
 * reads as part of the same system as the rest of the site. Clauses start
 * open on arrival so the policy reads like a full legal document; the toolbar
 * still lets people filter, collapse, or expand the list.
 */
export default function ClauseExplorer({
  clauses,
  filters = [],
  activeGroup = "all",
  onGroupChange,
  searchPlaceholder,
  noMatchesLabel,
  expandAllLabel,
  collapseAllLabel,
  searchLabel,
  filterLabel = "",
  jumpTo,
}: ClauseExplorerProps) {
  const [query, setQuery] = useState("");
  const [openIds, setOpenIds] = useState<string[]>(() =>
    clauses.map((clause) => clause.id),
  );

  const needle = query.trim().toLocaleLowerCase();
  const visible = clauses.filter((clause) => {
    if (activeGroup !== "all" && clause.group !== activeGroup) return false;
    if (!needle) return true;
    return `${clause.title} ${clause.body} ${clause.code}`
      .toLocaleLowerCase()
      .includes(needle);
  });

  const allVisibleOpen =
    visible.length > 0 && visible.every((clause) => openIds.includes(clause.id));
  const total = String(clauses.length).padStart(2, "0");
  const shown = String(visible.length).padStart(2, "0");

  const jumpId = jumpTo?.id;
  const jumpNonce = jumpTo?.nonce;
  useEffect(() => {
    if (!jumpId) return;
    const frame = window.requestAnimationFrame(() => {
      setQuery("");
      setOpenIds((previous) =>
        previous.includes(jumpId) ? previous : [...previous, jumpId],
      );
      const target = document.getElementById(jumpId);
      if (!target) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "start",
      });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [jumpId, jumpNonce]);

  /* The page contents rail dispatches this event for every anchor; when the
     target is one of the clauses, clear any active filter and make sure the
     clause is open before LegalShell scrolls to it. */
  useEffect(() => {
    const onJump = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      if (!clauses.some((clause) => clause.id === id)) return;
      setQuery("");
      onGroupChange?.("all");
      setOpenIds((previous) =>
        previous.includes(id) ? previous : [...previous, id],
      );
    };
    window.addEventListener("legal:jump", onJump);
    return () => window.removeEventListener("legal:jump", onJump);
  }, [clauses, onGroupChange]);

  return (
    <div className={styles.clauseExplorer}>
      <div className={styles.toolbar}>
        <div className={styles.toolbarRow}>
          <div className={styles.searchWrap}>
            <Search className={styles.searchIcon} aria-hidden="true" />
            <input
              type="search"
              className={styles.searchInput}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={searchPlaceholder}
              aria-label={searchLabel}
            />
          </div>
          <div className={styles.toolbarActions}>
            <span className={styles.clauseCount} aria-hidden="true">
              {shown} / {total}
            </span>
            <button
              type="button"
              className={styles.toolbarBtn}
              onClick={() => setOpenIds(visible.map((clause) => clause.id))}
              disabled={!visible.length || allVisibleOpen}
            >
              {expandAllLabel}
            </button>
            <button
              type="button"
              className={styles.toolbarBtn}
              onClick={() => setOpenIds([])}
              disabled={!openIds.length}
            >
              {collapseAllLabel}
            </button>
          </div>
        </div>

        {filters.length > 0 && (
          <div className={styles.chipRow} role="group" aria-label={filterLabel}>
            {filters.map((filter) => (
              <button
                key={filter.key}
                type="button"
                className={styles.chip}
                aria-pressed={activeGroup === filter.key}
                onClick={() => onGroupChange?.(filter.key)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {visible.length > 0 ? (
        <Accordion
          type="multiple"
          variant="filled"
          indicator="plus"
          value={openIds}
          onValueChange={setOpenIds}
        >
          {visible.map((clause) => (
            <AccordionItem key={clause.id} id={clause.id} value={clause.id}>
              <AccordionTrigger>
                <span className={styles.clauseTriggerInner}>
                  <span className={styles.clauseCode}>{clause.code}</span>
                  <span className={styles.clauseTitle}>{clause.title}</span>
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <p className={styles.clauseBody}>{clause.body}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      ) : (
        <p className={styles.noMatches} role="status">
          {noMatchesLabel}
        </p>
      )}
    </div>
  );
}
