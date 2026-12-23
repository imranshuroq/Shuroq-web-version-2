"use client";

import { Check } from "lucide-react";

import styles from "./status-tracker.module.css";

/**
 * Status tracker adapted from the Spectrum UI `status-tracker` block (via
 * design-master). Stages fill along a hairline rail, finished stages get a
 * drawn tick, and the active stage pulses with its inside-stage progress.
 */

export type StatusTrackerStage = {
  id: string;
  label: string;
};

export type StatusTrackerProps = {
  stages: StatusTrackerStage[];
  /** Index of the stage in progress. Pass stages.length when everything is done. */
  activeIndex: number;
  /** Progress within the active stage, from 0 to 1. */
  progress?: number;
  detail?: string;
  completedLabel?: string;
  currentLabel?: string;
  upcomingLabel?: string;
  /** Makes each stage selectable (e.g. to jump to it or drive a live demo). */
  onStageSelect?: (index: number) => void;
  className?: string;
};

export function StatusTracker({
  stages,
  activeIndex,
  progress = 0,
  detail,
  completedLabel = "Completed",
  currentLabel = "In progress",
  upcomingLabel = "Not started",
  onStageSelect,
  className,
}: StatusTrackerProps) {
  const done = activeIndex >= stages.length;
  const clampedProgress = Math.min(1, Math.max(0, progress));

  return (
    <div className={`${styles.root} ${className ?? ""}`}>
      <ol className={styles.rail}>
        {stages.map((stage, index) => {
          const complete = index < activeIndex || done;
          const active = index === activeIndex && !done;
          const state = complete ? "complete" : active ? "current" : "upcoming";
          const stateLabel = complete
            ? completedLabel
            : active
              ? currentLabel
              : upcomingLabel;

          return (
            <li
              key={stage.id}
              className={`${styles.stage} ${index === 0 ? styles.stageFirst : ""}`}
              data-state={state}
              aria-current={active ? "step" : undefined}
            >
              {index > 0 ? (
                <span className={styles.connector} aria-hidden="true">
                  <span
                    className={styles.connectorFill}
                    style={{
                      width: complete
                        ? "100%"
                        : active
                          ? `${Math.round(clampedProgress * 100)}%`
                          : "0%",
                    }}
                  />
                </span>
              ) : null}

              {onStageSelect ? (
                <button
                  type="button"
                  className={`${styles.stageBody} ${styles.stageButton}`}
                  onClick={() => onStageSelect(index)}
                  aria-label={`${stage.label} — ${stateLabel}`}
                >
                  <span className={styles.marker} aria-hidden="true">
                    {complete ? (
                      <Check size={13} strokeWidth={3} className={styles.tick} />
                    ) : (
                      <span className={styles.dot} />
                    )}
                  </span>
                  <span className={styles.label}>{stage.label}</span>
                </button>
              ) : (
                <span className={styles.stageBody}>
                  <span className={styles.marker} aria-hidden="true">
                    {complete ? (
                      <Check size={13} strokeWidth={3} className={styles.tick} />
                    ) : (
                      <span className={styles.dot} />
                    )}
                  </span>
                  <span className={styles.label}>{stage.label}</span>
                  <span className={styles.srOnly}>{stateLabel}</span>
                </span>
              )}
            </li>
          );
        })}
      </ol>

      {detail ? (
        <p className={styles.detail} role="status">
          <span className={styles.detailDot} aria-hidden="true" />
          {detail}
        </p>
      ) : null}
    </div>
  );
}

export default StatusTracker;
