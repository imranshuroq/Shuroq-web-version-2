import type { Metadata } from "next";

import FinanceBody from "./finance-body";
import { getIndustry } from "@/components/industry/industry-data";

const industry = getIndustry("finance")!;

export const metadata: Metadata = {
  title: "Finance — Industries — Shuroq",
  description: industry.heroLead,
};

export default function FinancePage() {
  return <FinanceBody />;
}
