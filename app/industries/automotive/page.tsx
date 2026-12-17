import type { Metadata } from "next";

import { getIndustry } from "@/components/industry/industry-data";
import AutomotiveBody from "./automotive-body";

const industry = getIndustry("automotive")!;

export const metadata: Metadata = {
  title: "Automotive — Industries — Shuroq",
  description: industry.heroLead,
};

export default function AutomotivePage() {
  return <AutomotiveBody />;
}
