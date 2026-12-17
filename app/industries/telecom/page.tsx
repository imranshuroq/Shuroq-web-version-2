import type { Metadata } from "next";

import { getIndustry } from "@/components/industry/industry-data";
import TelecomBody from "./telecom-body";

const industry = getIndustry("telecom")!;

export const metadata: Metadata = {
  title: "Telecom — Industries — Shuroq",
  description: industry.heroLead,
};

export default function TelecomPage() {
  return <TelecomBody />;
}
