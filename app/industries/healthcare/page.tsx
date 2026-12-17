import type { Metadata } from "next";

import HealthcareBody from "./healthcare-body";
import { getIndustry } from "@/components/industry/industry-data";

const industry = getIndustry("healthcare")!;

export const metadata: Metadata = {
  title: "Healthcare — Industries — Shuroq",
  description: industry.heroLead,
};

export default function HealthcarePage() {
  return <HealthcareBody />;
}
