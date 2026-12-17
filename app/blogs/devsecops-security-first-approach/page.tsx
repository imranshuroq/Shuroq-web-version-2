import type { Metadata } from "next";

import DevsecopsSecurityFirstApproachBody from "./devsecops-security-first-approach-body";

export const metadata: Metadata = {
  title: "DevSecOps: Security First Approach · Shuroq",
  description: "Integrating security into CI/CD pipelines effectively for robust application security.",
};

export default function ArticleRoute() {
  return <DevsecopsSecurityFirstApproachBody />;
}
