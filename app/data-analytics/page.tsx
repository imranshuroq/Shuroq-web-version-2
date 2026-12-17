import type { Metadata } from "next";

import DataAnalyticsBody from "./data-analytics-body";

export const metadata: Metadata = {
  title: "Data Engineering & Analytics — Shuroq",
  description:
    "Build trusted data pipelines, warehouses, integrations, analytics, and business intelligence with Shuroq.",
};

export default function Page() {
  return <DataAnalyticsBody />;
}
