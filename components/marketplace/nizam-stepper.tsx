"use client";

import { Stepper, type StepperStep } from "@/components/arc/stepper/stepper";
import { useMediaQuery } from "@/components/showcase/use-media-query";

/**
 * The Arc Stepper for the Nizam page. Its horizontal layout folds to
 * markers-only below 30rem (hiding every description) and gets cramped on
 * tablets, so under 900px the steps stack vertically and keep all of their
 * copy readable.
 */
export function NizamStepper({
  label,
  steps,
}: {
  label: string;
  steps: StepperStep[];
}) {
  const stacked = useMediaQuery("(max-width: 899px)");

  return (
    <Stepper
      label={label}
      current={0}
      details="all"
      orientation={stacked ? "vertical" : "horizontal"}
      steps={steps}
    />
  );
}
