"use client";

import * as React from "react";

import styles from "./steps.module.css";

/**
 * Steps adapted from the 0nlytype `steps` registry item (via design-master).
 * The "rise" variant sets each step's numeral as a large thin figure standing
 * on one hairline across the page: upcoming numerals stay sunk into the line
 * and rise out as they are reached. The sequence is fully navigable.
 */

type StepsVariant = "margin" | "rise" | "cascade";

type StepsContextValue = {
  at?: number;
  go?: (step: number) => void;
  goLabel: string;
};

const SequenceContext = React.createContext<StepsContextValue>({
  goLabel: "go to this step",
});
const StepNumberContext = React.createContext(1);
const ReachedContext = React.createContext({ n: 0, done: false });

export type StepsProps = Omit<React.ComponentProps<"ol">, "defaultValue"> & {
  /** Layout of the sequence. Our page uses "rise". */
  variant?: StepsVariant;
  /** The step you are on, counted from 1. Steps before it are done. */
  value?: number;
  defaultValue?: number;
  /** When provided, step titles become buttons that move the sequence. */
  onValueChange?: (value: number) => void;
  /** Screen-reader suffix on each clickable step title. */
  goToStepLabel?: string;
};

export function Steps({
  className,
  variant = "rise",
  value,
  defaultValue,
  onValueChange,
  goToStepLabel = "go to this step",
  children,
  ...props
}: StepsProps) {
  const [own, setOwn] = React.useState(defaultValue);
  const kids = React.Children.toArray(children).filter(
    React.isValidElement<StepProps>,
  );
  const at = value ?? own;
  const go = onValueChange
    ? (n: number) => {
        if (value === undefined) setOwn(n);
        onValueChange(n);
      }
    : undefined;

  return (
    <ol
      data-slot="steps"
      data-variant={variant}
      className={`${styles.steps} ${className ?? ""}`}
      {...props}
    >
      <SequenceContext.Provider value={{ at, go, goLabel: goToStepLabel }}>
        {kids.map((kid, index) => (
          <StepNumberContext.Provider key={kid.key ?? index} value={index + 1}>
            {kid}
          </StepNumberContext.Provider>
        ))}
      </SequenceContext.Provider>
    </ol>
  );
}

export type StepProps = React.ComponentProps<"li"> & {
  /** The step the person is on. Left out, Steps' `value` decides. */
  current?: boolean;
  done?: boolean;
};

export function Step({ className, current, done, ...props }: StepProps) {
  const { at } = React.useContext(SequenceContext);
  const n = React.useContext(StepNumberContext);
  const here = current ?? (at !== undefined && n === at);
  const behind = done ?? (at !== undefined && n < at);

  return (
    <ReachedContext.Provider value={{ n, done: behind }}>
      <li
        data-slot="step"
        data-current={here || undefined}
        data-done={behind || undefined}
        aria-current={here ? "step" : undefined}
        className={`${styles.step} ${className ?? ""}`}
        {...props}
      />
    </ReachedContext.Provider>
  );
}

export type StepTitleProps = React.ComponentProps<"h3">;

export function StepTitle({ className, children, ...props }: StepTitleProps) {
  const { go, goLabel } = React.useContext(SequenceContext);
  const { n } = React.useContext(ReachedContext);

  return (
    <h3
      data-slot="step-title"
      className={`${styles.stepTitle} ${className ?? ""}`}
      {...props}
    >
      {go ? (
        <button
          type="button"
          className={styles.stepButton}
          onClick={() => go(n)}
        >
          {children}
          <span className={styles.srOnly}>, {goLabel}</span>
        </button>
      ) : (
        children
      )}
    </h3>
  );
}

export function StepDescription({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="step-description"
      className={`${styles.stepDescription} ${className ?? ""}`}
      {...props}
    />
  );
}

export default Steps;
