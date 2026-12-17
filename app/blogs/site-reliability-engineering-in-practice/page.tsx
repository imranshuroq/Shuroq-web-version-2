import type { Metadata } from "next";

import SiteReliabilityEngineeringInPracticeBody from "./site-reliability-engineering-in-practice-body";

export const metadata: Metadata = {
  title: "Site Reliability Engineering in Practice · Shuroq",
  description: "Ensuring reliability, scalability, and performance at scale with proven SRE principles.",
};

export default function ArticleRoute() {
  return <SiteReliabilityEngineeringInPracticeBody />;
}
