import type { Metadata } from "next";

import ObservabilityWithPrometheusAndGrafanaBody from "./observability-with-prometheus-and-grafana-body";

export const metadata: Metadata = {
  title: "Observability with Prometheus & Grafana · Shuroq",
  description: "Gain full visibility into your systems with modern monitoring and observability tools.",
};

export default function ArticleRoute() {
  return <ObservabilityWithPrometheusAndGrafanaBody />;
}
