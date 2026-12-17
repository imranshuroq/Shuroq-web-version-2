import ObservabilityConsultBody from "./observability-consult-body";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Observability — Shuroq",
  description:
    "Telemetry strategy, SLO and alerting models, and an adoption playbook that turn metrics, logs and traces into a measurable engineering capability.",
};

export default function ObservabilityPage() {
  return <ObservabilityConsultBody />;
}
