import type { Metadata } from "next";

import ServicesBody from "./services-body";

export const metadata: Metadata = {
  title: "Technology Services — Shuroq",
  description:
    "Explore Shuroq's technology services: product engineering, assurance, intelligent automation, data analytics, DevSecOps, CI/CD, and site reliability engineering.",
};

export default function Page() {
  return <ServicesBody />;
}
