import SreConsultancyBody from "./sre-consultancy-body";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SRE Consultancy — Shuroq",
  description:
    "SLO and error budget design, incident management, runbooks and reliability roadmaps that move operations from reactive firefighting to proactive reliability engineering.",
};

export default function SreConsultancyPage() {
  return <SreConsultancyBody />;
}
